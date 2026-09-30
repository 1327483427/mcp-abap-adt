/**
 * Connection pool for repeated connections to the same SAP system.
 *
 * In HTTP header mode the server used to create a brand-new connection for
 * every tool call — a full login (CSRF fetch + cookies) per call. The pool
 * keys entries by every connection-relevant field (URL, client, credentials,
 * connection type, RFC routing) and reuses live connections instead.
 *
 * Behavior:
 *   - In-flight creation dedup: concurrent acquires for the same key await
 *     one creation (no double-login storms).
 *   - Health check on acquire for connections exposing isAlive() (RFC):
 *     dead entries are closed and recreated.
 *   - Idle TTL (default 30 min, MCP_CONNECTION_POOL_TTL_MS, 0 disables):
 *     swept lazily on acquire — no background timer, nothing keeps the
 *     event loop alive.
 *   - LRU cap (default 32, MCP_CONNECTION_POOL_MAX): least-recently-used
 *     entries are evicted on insert.
 */

import type { AbapConnection } from '@mcp-abap-adt/connection';
import type { ITokenRefresher } from '@mcp-abap-adt/interfaces';
import { registerConnectionResetHook } from './connectionEvents';
import { createConnection, type RfcConnection } from './connectionFactory';
import type { RfcLogger } from './rfcConnection';
import { buildPoolKey, type SapConfigEx } from './sapConfigEx';

export type PooledConnection = AbapConnection | RfcConnection;

interface PoolEntry {
  connection: PooledConnection;
  key: string;
  createdAt: number;
  lastUsedAt: number;
  hits: number;
  /** Pending creation promise for in-flight dedup; resolved when usable. */
  creation?: Promise<void>;
}

const pool = new Map<string, PoolEntry>();

function ttlMs(): number {
  const raw = Number.parseInt(process.env.MCP_CONNECTION_POOL_TTL_MS || '', 10);
  if (Number.isNaN(raw)) {
    return 30 * 60 * 1000;
  }
  return Math.max(0, raw) * 60 * 1000;
}

function maxEntries(): number {
  const raw = Number.parseInt(process.env.MCP_CONNECTION_POOL_MAX || '', 10);
  if (Number.isNaN(raw) || raw <= 0) {
    return 32;
  }
  return raw;
}

function logPool(message: string): void {
  console.error(`[ConnectionPool] ${message}`);
}

async function closeQuietly(entry: PoolEntry): Promise<void> {
  try {
    await (entry.connection as any).close?.();
  } catch {
    // Best effort — the entry is being discarded anyway.
  }
}

/** Drop entries idle longer than the TTL (lazy sweep, called on acquire). */
function sweepIdleEntries(now: number): void {
  const ttl = ttlMs();
  if (ttl === 0) {
    return;
  }
  for (const [key, entry] of pool) {
    if (entry.creation) {
      continue; // never evict an entry still being created
    }
    if (now - entry.lastUsedAt > ttl) {
      logPool(
        `key=${key.slice(0, 12)} evicted=idle age=${Math.round((now - entry.lastUsedAt) / 1000)}s`,
      );
      pool.delete(key);
      void closeQuietly(entry);
    }
  }
}

function evictLeastRecentlyUsedIfNeeded(): void {
  const max = maxEntries();
  while (pool.size >= max) {
    // Map preserves insertion order; on every touch we re-insert, so the
    // first entry is the least recently used.
    const oldestKey = pool.keys().next().value;
    if (oldestKey === undefined) {
      break;
    }
    const oldest = pool.get(oldestKey);
    pool.delete(oldestKey);
    if (oldest) {
      logPool(`key=${oldestKey.slice(0, 12)} evicted=lru`);
      void closeQuietly(oldest);
    }
  }
}

/**
 * Get a live pooled connection for the config, creating (and connecting)
 * one if needed. Concurrent acquires with the same key share a single
 * creation.
 */
export async function getOrCreatePooledConnection(
  config: SapConfigEx,
  opts?: {
    logger?: RfcLogger | null;
    tokenRefresher?: ITokenRefresher;
  },
): Promise<PooledConnection> {
  const key = buildPoolKey(config);
  const now = Date.now();
  sweepIdleEntries(now);

  const existing = pool.get(key);
  if (existing?.creation) {
    // Another acquire is creating this entry — wait for it
    await existing.creation;
  }

  const entry = pool.get(key);
  if (entry && !entry.creation) {
    const connection = entry.connection as any;
    if (typeof connection.isAlive === 'function' && !connection.isAlive()) {
      logPool(`key=${key.slice(0, 12)} mode=healthcheck-failed`);
      pool.delete(key);
      void closeQuietly(entry);
    } else {
      // LRU touch: delete + set puts this key at the end of iteration order
      pool.delete(key);
      entry.lastUsedAt = Date.now();
      entry.hits += 1;
      pool.set(key, entry);
      logPool(
        `key=${key.slice(0, 12)} mode=reused hits=${entry.hits} age=${Math.round((Date.now() - entry.createdAt) / 1000)}s`,
      );
      return entry.connection;
    }
  }

  evictLeastRecentlyUsedIfNeeded();

  const newEntry: PoolEntry = {
    key,
    createdAt: now,
    lastUsedAt: now,
    hits: 0,
    connection: undefined as unknown as PooledConnection,
  };
  const creation = (async () => {
    const connection = createConnection(
      config,
      opts?.logger ?? null,
      undefined,
      opts?.tokenRefresher,
    );
    // Establish session (CSRF token + cookies for HTTP; RFC opens the ABAP
    // session) before first use. Duck-typed: not every connection class
    // exposes connect().
    if (typeof (connection as any).connect === 'function') {
      await (connection as any).connect();
    }
    newEntry.connection = connection;
  })();
  newEntry.creation = creation;
  pool.set(key, newEntry);
  try {
    await creation;
  } catch (error) {
    pool.delete(key);
    throw error;
  } finally {
    newEntry.creation = undefined;
  }
  logPool(`key=${key.slice(0, 12)} mode=created`);
  return newEntry.connection;
}

/** Test/introspection helper. */
export function pooledConnectionCount(): number {
  return pool.size;
}

/** Close and drop all pooled connections. */
export function resetConnectionPool(): void {
  for (const entry of pool.values()) {
    void closeQuietly(entry);
  }
  pool.clear();
}

registerConnectionResetHook(() => {
  resetConnectionPool();
});
