import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import express from 'express';
import type { AuthBrokerFactory } from '../../lib/auth';
import { loadLocalDestinations } from '../../lib/config/localDestinations';
import { getOrCreatePooledConnection } from '../../lib/connectionPool';
import { BaseHandlerGroup } from '../../lib/handlers/base/BaseHandlerGroup';
import type { HandlerEntry } from '../../lib/handlers/interfaces';
import { CompositeHandlersRegistry } from '../../lib/handlers/registry/CompositeHandlersRegistry';
import { getRequestScope } from '../../lib/requestScope';
import { buildRfcParamsEx } from '../../lib/rfcConnection';
import type { SapConfigEx } from '../../lib/sapConfigEx';
import { getSystemContext } from '../../lib/systemContext';
import { StreamableHttpServer } from '../../server/StreamableHttpServer';

jest.mock('../../lib/connectionPool', () => ({
  getOrCreatePooledConnection: jest.fn(async (config) => ({ config })),
}));

class ProbeHandlers extends BaseHandlerGroup {
  protected groupName = 'HighLevelHandlers';

  getHandlers(): HandlerEntry[] {
    return ['ReadProbe', 'UpdateProbe', 'ExecuteReport'].map((name) => ({
      toolDefinition: {
        name,
        description: name,
        inputSchema: { type: 'object', properties: {} },
      },
      handler: async (_args: unknown) => {
        await new Promise((resolve) => setTimeout(resolve, 10));
        const { config } = this.context.connection as unknown as {
          config: SapConfigEx;
        };
        return {
          content: [
            {
              type: 'json',
              json: {
                params: buildRfcParamsEx(config),
                system: getSystemContext(),
                key: getRequestScope()?.systemKey,
              },
            },
          ],
        };
      },
    }));
  }
}

describe('Local RFC destination routing', () => {
  let directory: string;
  let server: Server;
  let endpoint: string;
  const broker = { getOrCreateAuthBroker: jest.fn() };

  beforeAll(async () => {
    directory = mkdtempSync(path.join(tmpdir(), 'mcp-rfc-destinations-'));
    for (const [alias, access, client, type] of [
      ['DEV', 'readwrite', '100', 'onprem'],
      ['QAS', 'readonly', '200', 'legacy'],
      ['OTHER', 'readonly', '300', 'onprem'],
    ]) {
      writeFileSync(
        path.join(directory, `${alias}.env`),
        [
          `SAP_DESCRIPTION=Description ${alias}`,
          `SAP_ACCESS=${access}`,
          `SAP_SYSTEM_TYPE=${type}`,
          `SAP_URL=http://${alias.toLowerCase()}.invalid:8001`,
          `SAP_USERNAME=${alias}_USER`,
          'SAP_PASSWORD=fixture',
          `SAP_CLIENT=${client}`,
          'SAP_LANGUAGE=ZH',
          'SAP_SYSNR=02',
          ...(alias === 'QAS'
            ? [
                'SAP_MSHOST=message.invalid',
                'SAP_R3NAME=QAS',
                'SAP_GROUP=TEST',
                'SAP_SAPROUTER=/H/router.invalid',
              ]
            : []),
        ].join('\n'),
      );
    }
    const app = express();
    app.use(express.json());
    new StreamableHttpServer(
      new CompositeHandlersRegistry([
        new ProbeHandlers({ connection: undefined as never }),
      ]),
      broker as unknown as AuthBrokerFactory,
      { localDestinations: loadLocalDestinations(directory) },
    ).registerRoutes(app);
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', resolve);
    });
    endpoint = `http://127.0.0.1:${(server.address() as AddressInfo).port}/mcp/stream/http`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    rmSync(directory, { recursive: true, force: true });
  });

  beforeEach(() => jest.clearAllMocks());

  function request(
    method: string,
    params = {},
    headers: Record<string, string> = {},
  ) {
    return fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        'x-mcp-allowed-destinations': 'DEV | QAS',
        ...headers,
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    });
  }

  it('publishes descriptions and one catalog with the allowed destination enum without an RFC login', async () => {
    const initialized = await request('initialize', {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'test', version: '1' },
    });
    const { result: metadata } = await initialized.json();
    expect(metadata.instructions).toContain('Description DEV');
    expect(metadata.instructions).toContain('Description QAS');
    expect(metadata.instructions).not.toContain('Description OTHER');
    const catalog = await request('tools/list');
    const { result } = await catalog.json();
    expect(result.tools).toHaveLength(3);
    expect(
      result.tools[0].inputSchema.properties['x-mcp-destination'].enum,
    ).toEqual(['DEV', 'QAS']);
    expect(getOrCreatePooledConnection).not.toHaveBeenCalled();
    expect(broker.getOrCreateAuthBroker).not.toHaveBeenCalled();
  });

  it('isolates concurrent direct and load-balanced RFC connections and handler contexts', async () => {
    const responses = await Promise.all([
      request(
        'tools/call',
        { name: 'ReadProbe' },
        { 'x-mcp-destination': 'DEV', 'x-sap-sysnr': '99' },
      ),
      request('tools/call', {
        name: 'ReadProbe',
        arguments: { 'x-mcp-destination': 'QAS' },
      }),
    ]);
    const [dev, qas] = await Promise.all(
      responses.map(async (res) => {
        const { result } = await res.json();
        expect(result.isError).toBeUndefined();
        return JSON.parse(result.content[0].text);
      }),
    );
    expect(dev.params).toMatchObject({
      ashost: 'dev.invalid',
      sysnr: '02',
      client: '100',
      user: 'DEV_USER',
      lang: 'ZH',
    });
    expect(qas.params).toMatchObject({
      mshost: 'message.invalid',
      r3name: 'QAS',
      group: 'TEST',
      saprouter: '/H/router.invalid',
      client: '200',
      user: 'QAS_USER',
    });
    expect(qas.params.ashost).toBeUndefined();
    expect(dev.system).toMatchObject({
      responsible: 'DEV_USER',
      isLegacy: false,
    });
    expect(qas.system).toMatchObject({
      responsible: 'QAS_USER',
      isLegacy: true,
    });
    expect(dev.key).not.toBe(qas.key);
  });

  it.each([
    'UpdateProbe',
    'ExecuteReport',
  ])('rejects %s on read-only targets before acquiring an RFC connection', async (name) => {
    const response = await request('tools/call', {
      name,
      arguments: { 'x-mcp-destination': 'QAS' },
    });
    const { result } = await response.json();
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain('read-only SAP destination');
    expect(getOrCreatePooledConnection).not.toHaveBeenCalled();
  });

  it('allows writes on the configured development system', async () => {
    const response = await request('tools/call', {
      name: 'UpdateProbe',
      arguments: { 'x-mcp-destination': 'DEV' },
    });
    const { result } = await response.json();
    expect(result.isError).toBeUndefined();
  });

  it('loads RFC routing independently of process-wide SAP variables', () => {
    const savedHost = process.env.SAP_MSHOST;
    const savedName = process.env.SAP_R3NAME;
    process.env.SAP_MSHOST = 'unrelated-message.invalid';
    process.env.SAP_R3NAME = 'UNRELATED';
    try {
      const destinations = loadLocalDestinations(directory);
      expect(destinations.get('DEV')?.headers['x-sap-mshost']).toBeUndefined();
      expect(destinations.get('DEV')?.headers['x-sap-connection-type']).toBe(
        'rfc',
      );
    } finally {
      if (savedHost === undefined) delete process.env.SAP_MSHOST;
      else process.env.SAP_MSHOST = savedHost;
      if (savedName === undefined) delete process.env.SAP_R3NAME;
      else process.env.SAP_R3NAME = savedName;
    }
  });

  it.each([
    [{}, {}],
    [{ 'x-mcp-destination': 'OTHER' }, {}],
    [{ 'x-mcp-destination': 'DEV' }, { 'x-mcp-destination': 'QAS' }],
    [{}, { 'x-mcp-allowed-destinations': 'UNKNOWN' }],
    [{ 'x-mcp-destination': 'DEV|QAS' }, {}],
  ])('rejects invalid, missing, conflicting and excluded selections before acquiring an RFC connection', async (args, headers) => {
    const response = await request(
      'tools/call',
      { name: 'ReadProbe', arguments: args },
      headers as Record<string, string>,
    );
    expect(response.status).toBe(400);
    expect(getOrCreatePooledConnection).not.toHaveBeenCalled();
  });
});
