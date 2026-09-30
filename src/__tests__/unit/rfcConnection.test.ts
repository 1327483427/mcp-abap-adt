import {
  buildRfcParamsEx,
  RfcConnection,
  resetRfcDriverResolution,
  setRfcDriverForTesting,
} from '../../lib/rfcConnection';
import type { SapConfigEx } from '../../lib/sapConfigEx';

const DIRECT_CONFIG: SapConfigEx = {
  url: 'http://saphost:8042',
  authType: 'basic',
  connectionType: 'rfc',
  username: 'user1',
  password: 'pass1',
  client: '300',
};

describe('buildRfcParamsEx', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.SAP_LANGUAGE;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('derives ashost and sysnr from the URL (direct mode)', () => {
    const params = buildRfcParamsEx(DIRECT_CONFIG);
    expect(params.ashost).toBe('saphost');
    expect(params.sysnr).toBe('42');
    expect(params.client).toBe('300');
    expect(params.user).toBe('user1');
    expect(params.passwd).toBe('pass1');
    expect(params.lang).toBe('EN');
    expect(params.mshost).toBeUndefined();
  });

  it('defaults port 8000 to sysnr 00', () => {
    const params = buildRfcParamsEx({ ...DIRECT_CONFIG, url: 'http://h:8000' });
    expect(params.sysnr).toBe('00');
  });

  it('supports explicit sysnr override', () => {
    const params = buildRfcParamsEx({ ...DIRECT_CONFIG, sysnr: '7' });
    expect(params.sysnr).toBe('07');
  });

  it('passes saprouter through in direct mode', () => {
    const params = buildRfcParamsEx({
      ...DIRECT_CONFIG,
      saprouter: '/H/router/S/3299/H/target/S/3200',
    });
    expect(params.saprouter).toBe('/H/router/S/3299/H/target/S/3200');
    expect(params.ashost).toBe('saphost');
    expect(params.sysnr).toBe('42');
  });

  it('uses mshost/r3name/group in load-balancing mode and omits ashost/sysnr', () => {
    const params = buildRfcParamsEx({
      ...DIRECT_CONFIG,
      mshost: 'ms-host',
      r3name: 'PRD',
    });
    expect(params.mshost).toBe('ms-host');
    expect(params.r3name).toBe('PRD');
    expect(params.group).toBe('PUBLIC');
    expect(params.ashost).toBeUndefined();
    expect(params.sysnr).toBeUndefined();
  });

  it('honors explicit group and SAP_LANGUAGE', () => {
    process.env.SAP_LANGUAGE = 'DE';
    const params = buildRfcParamsEx({
      ...DIRECT_CONFIG,
      mshost: 'ms-host',
      r3name: 'PRD',
      group: 'SPACE',
    });
    expect(params.group).toBe('SPACE');
    expect(params.lang).toBe('DE');
  });
});

describe('RfcConnection', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.SAP_LANGUAGE;
  });

  afterAll(() => {
    process.env = originalEnv;
    setRfcDriverForTesting(undefined);
    resetRfcDriverResolution();
  });

  it('validates config in constructor', () => {
    expect(
      () => new RfcConnection({ ...DIRECT_CONFIG, connectionType: 'http' }),
    ).toThrow(/connectionType/);
    expect(() => new RfcConnection({ ...DIRECT_CONFIG, client: '' })).toThrow(
      /client/,
    );
    expect(() => new RfcConnection({ ...DIRECT_CONFIG, username: '' })).toThrow(
      /username and password/,
    );
  });

  it('refuses requests before connect()', async () => {
    const conn = new RfcConnection(DIRECT_CONFIG);
    await expect(
      conn.makeAdtRequest({ url: '/sap/bc/adt/x', method: 'GET', timeout: 0 }),
    ).rejects.toThrow(/not open/);
    expect(conn.isAlive()).toBe(false);
  });

  describe('with fake driver', () => {
    let openedClients: any[];

    function installFakeDriver(opts?: { openImpl?: () => Promise<void> }) {
      openedClients = [];
      const calls: any[] = [];
      class FakeClient {
        alive = true;
        params: Record<string, string>;
        constructor(params: Record<string, string>) {
          this.params = params;
          openedClients.push(this);
        }
        async open() {
          await (opts?.openImpl?.() ?? Promise.resolve());
        }
        async close() {
          this.alive = false;
        }
        async call(fm: string, payload: any) {
          calls.push({ fm, payload });
          return {
            RESPONSE: {
              STATUS_LINE: { STATUS_CODE: 200, REASON_PHRASE: 'OK' },
              HEADER_FIELDS: [
                { NAME: 'Content-Type', VALUE: 'application/xml' },
              ],
              MESSAGE_BODY: Buffer.from('<root/>', 'utf-8'),
            },
          };
        }
      }
      setRfcDriverForTesting(FakeClient as any);
      return calls;
    }

    it('connects with derived params and serves makeAdtRequest', async () => {
      const calls = installFakeDriver();
      const conn = new RfcConnection(DIRECT_CONFIG);
      await conn.connect();
      expect(conn.isAlive()).toBe(true);
      expect(openedClients[0].params.ashost).toBe('saphost');
      expect(openedClients[0].params.sysnr).toBe('42');

      const resp = await conn.makeAdtRequest({
        url: '/sap/bc/adt/oo/classes/zcl_test',
        method: 'GET',
        timeout: 0,
        params: { name: 'ZCL_TEST' },
      });
      expect(resp.status).toBe(200);
      expect(resp.data).toBe('<root/>');
      expect(resp.headers['content-type']).toBe('application/xml');

      const request = calls[0].payload.REQUEST;
      expect(calls[0].fm).toBe('SADT_REST_RFC_ENDPOINT');
      expect(request.REQUEST_LINE.METHOD).toBe('GET');
      expect(request.REQUEST_LINE.URI).toContain('name=ZCL_TEST');
      // sap-client must NOT be appended to the URI
      expect(request.REQUEST_LINE.URI).not.toContain('sap-client');
    });

    it('captures and replays the session cookie in stateful mode', async () => {
      const calls: any[] = [];
      class CookieClient {
        alive = true;
        async open() {}
        async close() {
          this.alive = false;
        }
        async call(_fm: string, payload: any) {
          calls.push(payload);
          const isLock = payload.REQUEST.REQUEST_LINE.METHOD === 'LOCK';
          return {
            RESPONSE: {
              STATUS_LINE: { STATUS_CODE: 200, REASON_PHRASE: 'OK' },
              HEADER_FIELDS: isLock
                ? [
                    {
                      NAME: 'set-cookie',
                      VALUE: 'sap-usercontext=sid-123; Path=/',
                    },
                  ]
                : [],
              MESSAGE_BODY: Buffer.alloc(0),
            },
          };
        }
      }
      setRfcDriverForTesting(CookieClient as any);

      const conn = new RfcConnection(DIRECT_CONFIG);
      await conn.connect();
      conn.setSessionType('stateful');
      await conn.makeAdtRequest({ url: '/obj', method: 'LOCK', timeout: 0 });

      await conn.makeAdtRequest({
        url: '/obj',
        method: 'UPDATE',
        timeout: 0,
        data: '<x/>',
      });
      const updateHeaders = calls[1].REQUEST.HEADER_FIELDS as Array<{
        NAME: string;
        VALUE: string;
      }>;
      const cookieHeader = updateHeaders.find(
        (h) => h.NAME.toLowerCase() === 'cookie',
      );
      expect(cookieHeader?.VALUE).toBe('sap-usercontext=sid-123');
      expect(
        updateHeaders.find((h) => h.NAME === 'x-sap-adt-sessiontype')?.VALUE,
      ).toBe('stateful');

      // switching back to stateless clears the cookie
      conn.setSessionType('stateless');
      await conn.makeAdtRequest({
        url: '/obj',
        method: 'UPDATE',
        timeout: 0,
        data: '<y/>',
      });
      const headers3 = calls[2].REQUEST.HEADER_FIELDS as Array<{
        NAME: string;
        VALUE: string;
      }>;
      expect(
        headers3.find((h) => h.NAME.toLowerCase() === 'cookie'),
      ).toBeUndefined();
    });

    it('maps ADT exception XML to HTTP status on legacy systems', async () => {
      class ExceptionClient {
        alive = true;
        async open() {}
        async close() {
          this.alive = false;
        }
        async call() {
          return {
            RESPONSE: {
              STATUS_LINE: {},
              HEADER_FIELDS: [],
              MESSAGE_BODY: Buffer.from(
                '<exc:exception><exc:type>ExceptionResourceLocked</exc:type></exc:exception>',
                'utf-8',
              ),
            },
          };
        }
      }
      setRfcDriverForTesting(ExceptionClient as any);
      const conn = new RfcConnection(DIRECT_CONFIG);
      await conn.connect();
      await expect(
        conn.makeAdtRequest({ url: '/obj', method: 'GET', timeout: 0 }),
      ).rejects.toMatchObject({
        message: expect.stringContaining('423'),
        response: { status: 423, statusText: 'Locked' },
      });
    });

    it('propagates connect failures', async () => {
      installFakeDriver({
        openImpl: () => Promise.reject(new Error('RFC_INVALID_PASSWORD')),
      });
      const conn = new RfcConnection(DIRECT_CONFIG);
      await expect(conn.connect()).rejects.toThrow(/RFC_INVALID_PASSWORD/);
    });

    it('close() releases the client', async () => {
      installFakeDriver();
      const conn = new RfcConnection(DIRECT_CONFIG);
      await conn.connect();
      await conn.close();
      expect(conn.isAlive()).toBe(false);
    });
  });

  describe('driver resolution error', () => {
    const maybeDriverAvailable = (() => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const req = require('node:module').createRequire(__filename);
        return !!(
          req('@mcp-abap-adt/sap-rfc-lite')?.Client ?? req('node-rfc')?.Client
        );
      } catch {
        return false;
      }
    })();

    (maybeDriverAvailable ? it.skip : it)(
      'throws actionable error when no RFC driver is installed',
      async () => {
        resetRfcDriverResolution();
        const conn = new RfcConnection(DIRECT_CONFIG);
        await expect(conn.connect()).rejects.toThrow(
          /npm install @mcp-abap-adt\/sap-rfc-lite/,
        );
      },
    );
  });
});
