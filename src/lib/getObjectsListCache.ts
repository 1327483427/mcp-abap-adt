// In-memory cache for GetObjectsList
//
// Partitioned per request scope system key (see requestScope.ts): each
// HTTP/SSE request targets exactly one SAP system, so cache entries are
// keyed by system+credentials to prevent cross-system contamination when
// one server instance serves multiple projects. Outside a scope (stdio,
// tests) everything shares the '_default' partition, preserving the old
// single-slot behavior.

import { currentSystemKey } from './requestScope.js';

const MAX_PARTITIONS = 16;

class ObjectsListCache {
  private caches = new Map<string, any>();

  setCache(data: any) {
    const key = currentSystemKey();
    // Bound memory across many systems: evict oldest insertion order
    if (!this.caches.has(key) && this.caches.size >= MAX_PARTITIONS) {
      const oldestKey = this.caches.keys().next().value;
      if (oldestKey !== undefined) {
        this.caches.delete(oldestKey);
      }
    }
    // Re-insert to move to the end of eviction order
    this.caches.delete(key);
    this.caches.set(key, data);
  }

  getCache(): any | null {
    return this.caches.get(currentSystemKey()) ?? null;
  }

  clearCache() {
    this.caches.delete(currentSystemKey());
  }
}

export const objectsListCache = new ObjectsListCache();
