/**
 * Request-scoped isolation context (AsyncLocalStorage).
 *
 * One HTTP/SSE request maps to exactly one SAP system (chosen by its
 * x-sap-* headers or destination). The scope carries:
 *   - systemKey: stable key identifying the target system+credentials,
 *     used to partition previously-global caches (systemContext,
 *     objectsListCache) so concurrent multi-system requests cannot
 *     contaminate each other.
 *   - systemContext: resolved ADT system context for this request.
 *
 * Callers outside a scope (stdio, tests, embedders) fall back to the
 * legacy global behavior via '_default'.
 */

import { AsyncLocalStorage } from 'node:async_hooks';

/** Structural copy of IAdtSystemContext (avoids import cycle with systemContext.ts). */
export interface ScopedSystemContext {
  masterSystem?: string;
  responsible?: string;
  client?: string;
  isLegacy?: boolean;
}

export interface RequestScope {
  systemKey: string;
  environment?: 'onprem' | 'cloud' | 'legacy';
  systemContext?: ScopedSystemContext;
}

export const requestScope = new AsyncLocalStorage<RequestScope>();

export function getRequestScope(): RequestScope | undefined {
  return requestScope.getStore();
}

/** Cache partition key for the current request; '_default' when unscoped. */
export function currentSystemKey(): string {
  return requestScope.getStore()?.systemKey ?? '_default';
}

export async function runWithRequestScope<T>(
  systemKey: string,
  fn: () => Promise<T>,
): Promise<T> {
  return requestScope.run({ systemKey }, fn);
}

/**
 * Re-activate an existing scope object (SSE: the store created on the GET
 * that established the session is re-entered for every POST message, so
 * the resolved systemContext persists across the session's messages).
 */
export async function runWithExistingScope<T>(
  store: RequestScope,
  fn: () => Promise<T>,
): Promise<T> {
  return requestScope.run(store, fn);
}
