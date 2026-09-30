import {
  getOrCreatePooledConnection,
  pooledConnectionCount,
  resetConnectionPool,
} from '../../lib/connectionPool';
import { setRfcDriverForTesting } from '../../lib/rfcConnection';
import type { SapConfigEx } from '../../lib/sapConfigEx';

function installFakeDriver(opts?: {
  openImpl?: (clientIndex: number) => Promise<void>;
}) {
  let clientIndex = 0;
  class FakeClient {
    alive = true;
    async open() {
      const idx = clientIndex++;
      await (opts?.openImpl?.(idx) ?? Promise.resolve());
    }
    async close() {
      this.alive = false;
    }
    async call() {
      return {
        RESPONSE: {
          STATUS_LINE: { STATUS_CODE: 200, REASON_PHRASE: 'OK' },
          HEADER_FIELDS: [],
          MESSAGE_BODY: Buffer.alloc(0),
        },
      };
    }
  }
  setRfcDriverForTesting(FakeClient as any);
}

const CONFIG_A: SapConfigEx = {
  url: 'http://host-a:8000',
  authType: 'basic',
  connectionType: 'rfc',
  username: 'user',
  password: 'pass',
  client: '100',
};

const CONFIG_B: SapConfigEx = { ...CONFIG_A, url: 'http://host-b:8000' };

describe('connectionPool', () => {
  beforeEach(() => {
    resetConnectionPool();
    installFakeDriver();
  });

  afterAll(() => {
    resetConnectionPool();
    setRfcDriverForTesting(undefined);
  });

  it('creates a connected connection on first acquire', async () => {
    const conn = await getOrCreatePooledConnection(CONFIG_A);
    expect(conn).toBeDefined();
    expect((conn as any).isAlive()).toBe(true);
    expect(pooledConnectionCount()).toBe(1);
  });

  it('reuses the same entry for identical config (same session id)', async () => {
    const first = await getOrCreatePooledConnection(CONFIG_A);
    const second = await getOrCreatePooledConnection({ ...CONFIG_A });
    expect(second).toBe(first);
    expect(pooledConnectionCount()).toBe(1);
  });

  it('keeps separate entries for different systems', async () => {
    const a = await getOrCreatePooledConnection(CONFIG_A);
    const b = await getOrCreatePooledConnection(CONFIG_B);
    expect(b).not.toBe(a);
    expect(pooledConnectionCount()).toBe(2);
  });

  it('evicts the entry when connect() fails', async () => {
    installFakeDriver({
      openImpl: () => Promise.reject(new Error('login failed')),
    });
    await expect(getOrCreatePooledConnection(CONFIG_A)).rejects.toThrow(
      /login failed/,
    );
    expect(pooledConnectionCount()).toBe(0);

    // Next acquire with a working driver must create a fresh entry
    installFakeDriver();
    const conn = await getOrCreatePooledConnection(CONFIG_A);
    expect((conn as any).isAlive()).toBe(true);
  });

  it('deduplicates concurrent creation for the same key', async () => {
    let releases = 0;
    installFakeDriver({
      openImpl: () =>
        new Promise<void>((resolve) => {
          setTimeout(() => {
            releases += 1;
            resolve();
          }, 50);
        }),
    });
    const [a, b] = await Promise.all([
      getOrCreatePooledConnection(CONFIG_A),
      getOrCreatePooledConnection(CONFIG_A),
    ]);
    expect(b).toBe(a);
    expect(releases).toBe(1);
    expect(pooledConnectionCount()).toBe(1);
  });

  it('recreates dead RFC entries on acquire (health check)', async () => {
    const first = await getOrCreatePooledConnection(CONFIG_A);
    // Kill the underlying RFC client out-of-band
    await (first as any).close();
    expect((first as any).isAlive()).toBe(false);

    const second = await getOrCreatePooledConnection(CONFIG_A);
    expect(second).not.toBe(first);
    expect((second as any).isAlive()).toBe(true);
    expect(pooledConnectionCount()).toBe(1);
  });

  it('resetConnectionPool drops all entries', async () => {
    await getOrCreatePooledConnection(CONFIG_A);
    await getOrCreatePooledConnection(CONFIG_B);
    expect(pooledConnectionCount()).toBe(2);
    resetConnectionPool();
    expect(pooledConnectionCount()).toBe(0);
  });
});
