import { objectsListCache } from '../../lib/getObjectsListCache';
import {
  currentSystemKey,
  getRequestScope,
  type RequestScope,
  runWithExistingScope,
  runWithRequestScope,
} from '../../lib/requestScope';
import {
  getSystemContext,
  resetSystemContextCache,
  resolveSystemContext,
} from '../../lib/systemContext';

// Mock @mcp-abap-adt/adt-clients — resolveSystemContext must not touch network
const mockGetSystemInformation = jest.fn().mockResolvedValue(undefined);
jest.mock('@mcp-abap-adt/adt-clients', () => ({
  get getSystemInformation() {
    return mockGetSystemInformation;
  },
}));

const mockConnection = { makeAdtRequest: jest.fn() } as any;

describe('requestScope', () => {
  it('returns no scope and _default key outside run()', () => {
    expect(getRequestScope()).toBeUndefined();
    expect(currentSystemKey()).toBe('_default');
  });

  it('propagates through async continuations inside run()', async () => {
    await runWithRequestScope('conn:abc', async () => {
      expect(currentSystemKey()).toBe('conn:abc');
      await new Promise((resolve) => setTimeout(resolve, 5));
      expect(currentSystemKey()).toBe('conn:abc');
      await Promise.all([
        (async () => expect(currentSystemKey()).toBe('conn:abc'))(),
        (async () => {
          await new Promise((resolve) => setTimeout(resolve, 1));
          expect(currentSystemKey()).toBe('conn:abc');
        })(),
      ]);
    });
    expect(currentSystemKey()).toBe('_default');
  });

  it('isolates concurrent scopes', async () => {
    const saw: string[] = [];
    await Promise.all([
      runWithRequestScope('A', async () => {
        await new Promise((resolve) => setTimeout(resolve, 10));
        saw.push(currentSystemKey());
      }),
      runWithRequestScope('B', async () => {
        await new Promise((resolve) => setTimeout(resolve, 1));
        saw.push(currentSystemKey());
      }),
    ]);
    expect(saw.sort()).toEqual(['A', 'B']);
  });

  it('re-enters an existing store (SSE session pattern)', async () => {
    const scope: RequestScope = { systemKey: 'sse-session' };
    await runWithExistingScope(scope, async () => {
      expect(currentSystemKey()).toBe('sse-session');
    });
    scope.systemContext = { masterSystem: 'DEV' };
    await runWithExistingScope(scope, async () => {
      expect(getRequestScope()?.systemContext?.masterSystem).toBe('DEV');
    });
  });
});

describe('systemContext request isolation', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    resetSystemContextCache();
    process.env = { ...originalEnv };
    delete process.env.SAP_MASTER_SYSTEM;
    delete process.env.SAP_RESPONSIBLE;
    delete process.env.SAP_USERNAME;
    delete process.env.SAP_SYSTEM_TYPE;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('keeps systemContext per scope (concurrent systems do not contaminate)', async () => {
    // HTTP pattern: each request resolves and reads within its own scope
    const ctxA = await runWithRequestScope('A', async () => {
      const ctx = await resolveSystemContext(mockConnection, {
        masterSystem: 'SYS_A',
        responsible: 'USER_A',
      });
      expect(getSystemContext().masterSystem).toBe('SYS_A');
      return ctx;
    });
    const ctxB = await runWithRequestScope('B', async () => {
      const ctx = await resolveSystemContext(mockConnection, {
        masterSystem: 'SYS_B',
        responsible: 'USER_B',
      });
      expect(getSystemContext().masterSystem).toBe('SYS_B');
      return ctx;
    });
    expect(ctxA.masterSystem).toBe('SYS_A');
    expect(ctxB.masterSystem).toBe('SYS_B');
    // Outside any scope the global fallback stays untouched
    expect(getSystemContext().masterSystem).toBeUndefined();
  });

  it('falls back to global behavior outside scopes (legacy path)', async () => {
    const ctx = await resolveSystemContext(mockConnection, {
      masterSystem: 'GLOBAL_SYS',
    });
    expect(ctx.masterSystem).toBe('GLOBAL_SYS');
    expect(getSystemContext().masterSystem).toBe('GLOBAL_SYS');
    resetSystemContextCache();
    expect(getSystemContext().masterSystem).toBeUndefined();
  });
});

describe('objectsListCache partitioning', () => {
  it('partitions entries per system key', async () => {
    await runWithRequestScope('A', () => {
      objectsListCache.setCache({ objects: ['a1'] });
      expect(objectsListCache.getCache()).toEqual({ objects: ['a1'] });
    });
    await runWithRequestScope('B', () => {
      expect(objectsListCache.getCache()).toBeNull();
      objectsListCache.setCache({ objects: ['b1'] });
      expect(objectsListCache.getCache()).toEqual({ objects: ['b1'] });
    });
    await runWithRequestScope('A', () => {
      // A's entry survives while B was used — no cross-system leakage
      expect(objectsListCache.getCache()).toEqual({ objects: ['a1'] });
      objectsListCache.clearCache();
      expect(objectsListCache.getCache()).toBeNull();
    });
  });

  it('shares the _default partition outside scopes (stdio behavior)', () => {
    objectsListCache.setCache({ x: 1 });
    expect(objectsListCache.getCache()).toEqual({ x: 1 });
    objectsListCache.clearCache();
    expect(objectsListCache.getCache()).toBeNull();
  });
});
