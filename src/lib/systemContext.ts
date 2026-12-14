import { getSystemInformation } from '@mcp-abap-adt/adt-clients';
import type { IAbapConnection } from '@mcp-abap-adt/interfaces';
import { registerConnectionResetHook } from './connectionEvents';
import { getRequestScope } from './requestScope.js';

export interface IAdtSystemContext {
  masterSystem?: string;
  responsible?: string;
  client?: string;
  isLegacy?: boolean;
}

// Global fallback cache for callers outside a request scope (stdio, tests,
// embedders). HTTP/SSE requests run inside a requestScope (see
// requestScope.ts) and keep their system context there, so concurrent
// requests targeting different SAP systems cannot contaminate each other.
let cached: IAdtSystemContext | undefined;

/**
 * Detect whether the connected system is legacy (BASIS < 7.50).
 *
 * Uses SAP_SYSTEM_TYPE env var (default: onprem).
 * Auto-detection via /sap/bc/adt/core/discovery was removed because it is
 * unreliable — the result depends on shell environment, proxy config, and
 * whether the ICM port requires a pre-established session.
 *
 *   SAP_SYSTEM_TYPE=legacy  → legacy (BASIS < 7.50)
 *   SAP_SYSTEM_TYPE=cloud   → modern cloud
 *   SAP_SYSTEM_TYPE=onprem  → modern on-premise (default)
 */
function detectLegacy(): boolean {
  return (
    (getRequestScope()?.environment ??
      process.env.SAP_SYSTEM_TYPE?.toLowerCase()) === 'legacy'
  );
}

/**
 * Resolve system context, honoring the current request scope when active.
 *
 * Priority: explicit overrides (from HTTP headers) → cached (request scope
 * when active, else the global fallback) → env vars → getSystemInformation
 * API on the connected system.
 */
export async function resolveSystemContext(
  connection: IAbapConnection,
  overrides?: Partial<IAdtSystemContext>,
): Promise<IAdtSystemContext> {
  const store = getRequestScope();

  // Priority 1: explicit overrides (from HTTP headers)
  if (overrides && (overrides.masterSystem || overrides.responsible)) {
    const resolved: IAdtSystemContext = {
      masterSystem: overrides.masterSystem,
      responsible: overrides.responsible,
      isLegacy:
        (store ? store.systemContext?.isLegacy : cached?.isLegacy) ??
        detectLegacy(),
    };
    if (store) {
      store.systemContext = resolved;
    } else {
      cached = resolved;
    }
    return resolved;
  }

  const existing = store ? store.systemContext : cached;
  if (existing) return existing;

  // Detect legacy from SAP_SYSTEM_TYPE (default: onprem → not legacy)
  const isLegacy = detectLegacy();

  // Priority 2: env vars (on-prem or explicitly configured)
  const masterSystem = process.env.SAP_MASTER_SYSTEM;
  const responsible = process.env.SAP_RESPONSIBLE || process.env.SAP_USERNAME;

  let resolved: IAdtSystemContext;
  if (masterSystem || responsible) {
    resolved = { masterSystem, responsible, isLegacy };
  } else {
    // Try getSystemInformation API on the connected system
    try {
      const info = await getSystemInformation(connection);
      resolved = {
        masterSystem: info?.systemID,
        responsible: info?.userName,
        client: info?.client,
        isLegacy,
      };
    } catch {
      resolved = { isLegacy };
    }
  }

  if (store) {
    store.systemContext = resolved;
  } else {
    cached = resolved;
  }
  return resolved;
}

export function getSystemContext(): IAdtSystemContext {
  return getRequestScope()?.systemContext ?? cached ?? {};
}

export function resetSystemContextCache() {
  cached = undefined;
  const store = getRequestScope();
  if (store) {
    store.systemContext = undefined;
  }
}

registerConnectionResetHook(resetSystemContextCache);
