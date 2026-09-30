import {
  buildPoolKey,
  describeRfcMode,
  extractSapConnectionFromHeaders,
  readRfcEnvOverrides,
} from '../../lib/sapConfigEx';

const BASIC_HEADERS = {
  'x-sap-url': 'http://saphost:8000',
  'x-sap-login': 'user1',
  'x-sap-password': 'pass1',
  'x-sap-client': '300',
};

const ENV_KEYS = [
  'SAP_SAPROUTER',
  'SAP_SYSNR',
  'SAP_MSHOST',
  'SAP_R3NAME',
  'SAP_GROUP',
  'SAP_CONNECTION_TYPE',
];

describe('extractSapConnectionFromHeaders', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    for (const key of ENV_KEYS) delete process.env[key];
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('parses basic auth headers (http mode)', () => {
    const { params, metadata } = extractSapConnectionFromHeaders(BASIC_HEADERS);
    expect(params.authType).toBe('basic');
    expect(params.url).toBe('http://saphost:8000');
    expect(params.username).toBe('user1');
    expect(params.password).toBe('pass1');
    expect(params.client).toBe('300');
    expect(params.connectionType).toBeUndefined();
    expect(metadata).toEqual({});
  });

  it('parses jwt auth headers', () => {
    const { params } = extractSapConnectionFromHeaders({
      'x-sap-url': 'https://cloud.example',
      'x-sap-jwt-token': 'tok123',
      'x-sap-client': '100',
    });
    expect(params.authType).toBe('jwt');
    expect(params.jwtToken).toBe('tok123');
  });

  it('extracts masterSystem/responsible metadata', () => {
    const { metadata } = extractSapConnectionFromHeaders({
      ...BASIC_HEADERS,
      'x-sap-master-system': 'DEV',
      'x-sap-responsible': 'user2',
    });
    expect(metadata).toEqual({ masterSystem: 'DEV', responsible: 'user2' });
  });

  it('requires x-sap-url', () => {
    expect(() =>
      extractSapConnectionFromHeaders({
        'x-sap-login': 'a',
        'x-sap-password': 'b',
      }),
    ).toThrow(/x-sap-url/);
  });

  it('requires credentials', () => {
    expect(() =>
      extractSapConnectionFromHeaders({ 'x-sap-url': 'http://h:8000' }),
    ).toThrow(/x-sap-login\+x-sap-password|x-sap-jwt-token/);
  });

  describe('rfc headers', () => {
    it('enables rfc with router string (direct mode)', () => {
      const { params } = extractSapConnectionFromHeaders({
        ...BASIC_HEADERS,
        'x-sap-connection-type': 'rfc',
        'x-sap-saprouter': '/H/router/S/3299/H/target/S/3200',
      });
      expect(params.connectionType).toBe('rfc');
      expect(params.saprouter).toBe('/H/router/S/3299/H/target/S/3200');
      expect(params.mshost).toBeUndefined();
    });

    it('accepts explicit http connection type', () => {
      const { params } = extractSapConnectionFromHeaders({
        ...BASIC_HEADERS,
        'x-sap-connection-type': 'http',
      });
      expect(params.connectionType).toBeUndefined();
    });

    it('rejects invalid connection type values', () => {
      expect(() =>
        extractSapConnectionFromHeaders({
          ...BASIC_HEADERS,
          'x-sap-connection-type': 'smtp',
        }),
      ).toThrow(/x-sap-connection-type/);
    });

    it('rejects router headers without x-sap-connection-type: rfc', () => {
      expect(() =>
        extractSapConnectionFromHeaders({
          ...BASIC_HEADERS,
          'x-sap-saprouter': '/H/router/H/target',
        }),
      ).toThrow(/x-sap-connection-type: rfc/);
    });

    it('rejects jwt with rfc', () => {
      expect(() =>
        extractSapConnectionFromHeaders({
          'x-sap-url': 'http://h:8000',
          'x-sap-jwt-token': 'tok',
          'x-sap-connection-type': 'rfc',
        }),
      ).toThrow(/basic authentication only/);
    });

    it('rejects incomplete load-balancing config (mshost without r3name)', () => {
      expect(() =>
        extractSapConnectionFromHeaders({
          ...BASIC_HEADERS,
          'x-sap-connection-type': 'rfc',
          'x-sap-mshost': 'ms-host',
        }),
      ).toThrow(/both x-sap-mshost and x-sap-r3name/);
    });

    it('rejects group without mshost', () => {
      expect(() =>
        extractSapConnectionFromHeaders({
          ...BASIC_HEADERS,
          'x-sap-connection-type': 'rfc',
          'x-sap-group': 'SPACE',
        }),
      ).toThrow(/x-sap-group .* requires/);
    });

    it('accepts full load-balancing config', () => {
      const { params } = extractSapConnectionFromHeaders({
        ...BASIC_HEADERS,
        'x-sap-connection-type': 'rfc',
        'x-sap-mshost': 'ms-host',
        'x-sap-r3name': 'PRD',
        'x-sap-group': 'SPACE',
      });
      expect(params.connectionType).toBe('rfc');
      expect(params.mshost).toBe('ms-host');
      expect(params.r3name).toBe('PRD');
      expect(params.group).toBe('SPACE');
      expect(describeRfcMode(params)).toBe('loadbalanced');
    });
  });

  describe('env fallback and header precedence', () => {
    it('falls back to SAP_CONNECTION_TYPE env when header absent', () => {
      process.env.SAP_CONNECTION_TYPE = 'rfc';
      process.env.SAP_SYSNR = '01';
      const { params } = extractSapConnectionFromHeaders(BASIC_HEADERS);
      expect(params.connectionType).toBe('rfc');
      expect(params.sysnr).toBe('01');
    });

    it('header value wins over env fallback', () => {
      process.env.SAP_CONNECTION_TYPE = 'rfc';
      process.env.SAP_SYSNR = '01';
      const { params } = extractSapConnectionFromHeaders({
        ...BASIC_HEADERS,
        'x-sap-sysnr': '00',
      });
      expect(params.connectionType).toBe('rfc');
      expect(params.sysnr).toBe('00');
    });

    it('http header overrides rfc env', () => {
      process.env.SAP_CONNECTION_TYPE = 'rfc';
      process.env.SAP_SAPROUTER = '/H/router/H/target';
      const { params } = extractSapConnectionFromHeaders({
        ...BASIC_HEADERS,
        'x-sap-connection-type': 'http',
      });
      expect(params.connectionType).toBeUndefined();
    });
  });
});

describe('readRfcEnvOverrides', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    for (const key of ENV_KEYS) delete process.env[key];
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('returns empty object when no vars set', () => {
    expect(readRfcEnvOverrides()).toEqual({});
  });

  it('reads and trims all supported vars', () => {
    process.env.SAP_SAPROUTER = ' /H/r/H/t ';
    process.env.SAP_SYSNR = ' 42 ';
    process.env.SAP_MSHOST = 'ms';
    process.env.SAP_R3NAME = 'PRD';
    process.env.SAP_GROUP = 'SPACE';
    expect(readRfcEnvOverrides()).toEqual({
      saprouter: '/H/r/H/t',
      sysnr: '42',
      mshost: 'ms',
      r3name: 'PRD',
      group: 'SPACE',
    });
  });
});

describe('buildPoolKey', () => {
  const base = {
    url: 'http://h:8000',
    authType: 'basic' as const,
    username: 'u',
    password: 'p',
    client: '100',
  };

  it('distinguishes url, client, connectionType and router fields', () => {
    const plain = buildPoolKey(base);
    expect(buildPoolKey({ ...base, url: 'http://other:8000' })).not.toBe(plain);
    expect(buildPoolKey({ ...base, client: '200' })).not.toBe(plain);
    expect(buildPoolKey({ ...base, connectionType: 'rfc' as const })).not.toBe(
      plain,
    );
    expect(
      buildPoolKey({
        ...base,
        connectionType: 'rfc' as const,
        saprouter: '/H/r/H/t',
      }),
    ).not.toBe(
      buildPoolKey({
        ...base,
        connectionType: 'rfc' as const,
        saprouter: '/H/x/H/y',
      }),
    );
    expect(
      buildPoolKey({
        ...base,
        connectionType: 'rfc' as const,
        mshost: 'ms',
        r3name: 'PRD',
      }),
    ).not.toBe(
      buildPoolKey({
        ...base,
        connectionType: 'rfc' as const,
        mshost: 'ms',
        r3name: 'QAS',
      }),
    );
  });

  it('is stable for identical configs and changes with password', () => {
    expect(buildPoolKey(base)).toBe(buildPoolKey({ ...base }));
    expect(buildPoolKey({ ...base, password: 'other' })).not.toBe(
      buildPoolKey(base),
    );
  });

  it('does not leak the password into the key string', () => {
    const key = buildPoolKey(base);
    expect(key).not.toContain('p');
    expect(key).toMatch(/^[0-9a-f]{64}$/);
  });
});
