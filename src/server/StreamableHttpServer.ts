import type { Server as HttpServer } from 'node:http';
import type { Server as HttpsServer } from 'node:https';
import type { Logger } from '@mcp-abap-adt/logger';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import express, { type Request, type Response } from 'express';
import type { AuthBrokerFactory } from '../lib/auth/index.js';
import type { TlsConfig } from '../lib/config/IServerConfig.js';
import type { LocalDestination } from '../lib/config/localDestinations.js';
import { noopLogger } from '../lib/handlerLogger.js';
import type { IHandlersRegistry } from '../lib/handlers/interfaces.js';
import { getRequestScope, runWithRequestScope } from '../lib/requestScope.js';
import {
  buildPoolKey,
  extractSapConnectionFromHeaders,
} from '../lib/sapConfigEx.js';
import { BaseMcpServer } from './BaseMcpServer.js';
import type {
  IHttpApplication,
  RouteRegistrationOptions,
} from './IHttpApplication.js';
import { createServerListener, getProtocol } from './tlsUtils.js';

const DEFAULT_VERSION = process.env.npm_package_version ?? '1.0.0';

export interface StreamableHttpServerOptions {
  /**
   * Host to bind to (only used when no external app is provided)
   * @default "127.0.0.1"
   */
  host?: string;
  /**
   * Port to listen on (only used when no external app is provided)
   * @default 3000
   */
  port?: number;
  /**
   * Whether to return JSON responses (vs SSE streams)
   * @default true
   */
  enableJsonResponse?: boolean;
  /**
   * Default SAP destination to use if not specified in headers
   */
  defaultDestination?: string;
  /**
   * Path for the MCP endpoint
   * @default "/mcp/stream/http"
   */
  path?: string;
  /**
   * Logger instance
   */
  logger?: Logger;
  /**
   * Server version
   */
  version?: string;
  /**
   * External HTTP application to register routes on
   * When provided, start() will only register routes without creating a server
   * This enables integration with existing Express/CDS/CAP servers
   */
  app?: IHttpApplication;
  /**
   * TLS configuration for HTTPS support
   */
  tls?: TlsConfig;
  /**
   * Allow x-mcp-destination header to override default destination
   * @default false
   */
  allowDestinationHeader?: boolean;
  localDestinations?: ReadonlyMap<string, LocalDestination>;
}

/**
 * Minimal Streamable HTTP server implementation.
 * Creates new transport for each HTTP POST and forwards request to the MCP server.
 * Destination is taken from x-mcp-destination header or defaultDestination.
 *
 * Supports two modes:
 * 1. Standalone mode: Creates its own Express server (when no app option provided)
 * 2. Embedded mode: Registers routes on external app (when app option provided)
 */
export class StreamableHttpServer extends BaseMcpServer {
  private readonly host: string;
  private readonly port: number;
  private readonly enableJsonResponse: boolean;
  private readonly defaultDestination?: string;
  private readonly path: string;
  private readonly externalApp?: IHttpApplication;
  private readonly version: string;
  private standaloneServer?: HttpServer | HttpsServer;
  private readonly tls?: TlsConfig;
  private readonly allowDestinationHeader: boolean;
  private readonly localDestinations?: ReadonlyMap<string, LocalDestination>;
  private readonly configuredAliases?: string[];
  /** Per-destination lock to serialize token acquisition (prevents concurrent OAuth flows) */
  private readonly authLocks = new Map<string, Promise<void>>();

  constructor(
    private readonly handlersRegistry: IHandlersRegistry,
    private readonly authBrokerFactory: AuthBrokerFactory,
    opts?: StreamableHttpServerOptions,
  ) {
    super({
      name: 'mcp-abap-adt',
      version: opts?.version ?? DEFAULT_VERSION,
      logger: opts?.logger ?? noopLogger,
    });
    this.version = opts?.version ?? DEFAULT_VERSION;
    this.host = opts?.host ?? '127.0.0.1';
    this.port = opts?.port ?? 3090;
    this.enableJsonResponse = opts?.enableJsonResponse ?? true;
    this.defaultDestination = opts?.defaultDestination;
    this.path = opts?.path ?? '/mcp/stream/http';
    this.externalApp = opts?.app;
    this.tls = opts?.tls;
    this.allowDestinationHeader = opts?.allowDestinationHeader ?? false;
    this.localDestinations = opts?.localDestinations;
    this.configuredAliases = opts?.localDestinations
      ? [...opts.localDestinations.keys()].sort()
      : undefined;
    // Register handlers once for shared MCP server
    this.registerHandlers(this.handlersRegistry);
  }

  /**
   * Creates the request handler function
   * Can be used to register on external app or internal Express
   */
  private createRequestHandler(): (
    req: Request,
    res: Response,
  ) => Promise<void> {
    return async (req: Request, res: Response) => {
      const clientId = `${req.socket.remoteAddress}:${req.socket.remotePort}`;
      const mcpMethod = req.body?.method as string | undefined;
      const mcpId = req.body?.id;
      const toolName =
        mcpMethod === 'tools/call'
          ? (req.body?.params?.name as string | undefined)
          : undefined;
      const methodInfo = toolName
        ? `${mcpMethod} -> ${toolName}`
        : (mcpMethod ?? 'unknown');
      const isPing = mcpMethod === 'ping';
      if (!isPing) {
        console.error(
          `[StreamableHttpServer] ${req.method} ${req.path} from ${clientId} | ${methodInfo} (id=${mcpId ?? '-'})`,
        );
      }

      try {
        const selection = this.selectLocalDestination(req);
        if (selection?.error) {
          res.status(400).json({
            jsonrpc: '2.0',
            id: mcpId ?? null,
            error: { code: -32602, message: selection.error },
          });
          return;
        }
        const localDestination = selection?.destination;
        // Every request runs inside its own AsyncLocalStorage scope keyed by
        // the target SAP system, so systemContext and object-list caches are
        // isolated per system even under concurrent multi-project use.
        // Throws from invalid x-sap-* header combinations surface here → 500
        // with the parser's actionable message.
        const scopeKey = this.localDestinations
          ? localDestination
            ? `conn:${buildPoolKey(extractSapConnectionFromHeaders(localDestination.headers, false).params)}`
            : 'catalog'
          : this.resolveRequestSystemKey(req.headers);
        await runWithRequestScope(scopeKey, async () => {
          const scope = getRequestScope();
          if (scope) scope.environment = selection?.environment;
          const allowedDestinations = selection?.aliases?.map(
            (alias) => this.localDestinations!.get(alias)!,
          );
          const server = this.createPerRequestServer(
            allowedDestinations,
            localDestination,
          );
          let destination: string | undefined;
          let broker: Awaited<
            ReturnType<AuthBrokerFactory['getOrCreateAuthBroker']>
          >;

          // Priority 1: Check x-mcp-destination header (only when --allow-destination-header)
          const destinationHeader = this.allowDestinationHeader
            ? ((req.headers['x-mcp-destination'] as string | undefined) ??
              (req.headers['X-MCP-Destination'] as string | undefined))
            : undefined;

          if (this.localDestinations) {
            if (localDestination && mcpMethod === 'tools/call') {
              server.setConnectionContextFromHeadersPublic(
                localDestination.headers,
              );
            }
          } else if (destinationHeader) {
            destination = destinationHeader;
            broker =
              await this.authBrokerFactory.getOrCreateAuthBroker(destination);
          }
          // Priority 2: Check SAP connection headers (x-sap-url + auth params)
          // Headers will be passed directly to handlers, no broker needed
          else if (this.hasSapConnectionHeaders(req.headers)) {
            // No destination, no broker - create connection directly from headers
            destination = undefined;
            broker = undefined;
            if (!isPing) {
              server.setConnectionContextFromHeadersPublic(req.headers);
            }
          }
          // Priority 3: Use default destination
          else if (this.defaultDestination) {
            destination = this.defaultDestination;
            // Initialize broker for the selected default destination
            broker =
              await this.authBrokerFactory.getOrCreateAuthBroker(destination);
          }
          // Priority 4: No auth params at all -> reject request
          else {
            res
              .status(400)
              .send(
                'Missing SAP connection context. Provide x-mcp-destination header, configure default destination (--mcp/--env-path), or pass x-sap-* headers.',
              );
            return;
          }

          if (destination && !broker) {
            throw new Error(
              `Auth broker not initialized for destination: ${destination}`,
            );
          }

          // Skip SAP connection setup for ping — it's a protocol-level check,
          // no need to acquire JWT tokens or contact the SAP system
          if (!isPing && destination && broker) {
            // Serialize token acquisition per destination to prevent concurrent
            // OAuth flows from racing for the same callback port
            const existingLock = this.authLocks.get(destination);
            if (existingLock) {
              await existingLock;
            }
            const authPromise = server
              .setConnectionContextPublic(destination, broker)
              .finally(() => {
                if (this.authLocks.get(destination) === authPromise) {
                  this.authLocks.delete(destination);
                }
              });
            this.authLocks.set(destination, authPromise);
            await authPromise;
          }

          const authSource = destination
            ? `destination=${destination}`
            : this.hasSapConnectionHeaders(req.headers)
              ? 'x-sap-* headers'
              : 'none';
          if (!isPing) {
            console.error(
              `[StreamableHttpServer] ${methodInfo} | auth: ${authSource}`,
            );
          }

          const transport = new StreamableHTTPServerTransport({
            sessionIdGenerator: undefined, // stateless mode to avoid ID collisions
            enableJsonResponse: this.enableJsonResponse,
          });

          res.on('close', () => {
            void transport.close();
          });

          await server.connect(transport);
          await transport.handleRequest(req, res, req.body);
          if (!isPing) {
            console.error(
              `[StreamableHttpServer] ${methodInfo} (id=${mcpId ?? '-'}) completed`,
            );
          }
        });
      } catch (err) {
        console.error(
          `[StreamableHttpServer] ${methodInfo} (id=${mcpId ?? '-'}) FAILED:`,
          err,
        );
        if (!res.headersSent) {
          const message =
            err instanceof Error ? err.message : 'Internal Server Error';
          res.status(500).send(message);
        }
      }
    };
  }

  private selectLocalDestination(req: Request):
    | {
        destination?: LocalDestination;
        aliases?: string[];
        environment?: LocalDestination['environment'];
        error?: string;
      }
    | undefined {
    const allowlist = req.headers['x-mcp-allowed-destinations'];
    const destinations = this.localDestinations;
    if (!destinations) {
      return allowlist === undefined
        ? undefined
        : {
            error:
              'x-mcp-allowed-destinations requires a local destinations directory.',
          };
    }

    const requestedAliases =
      typeof allowlist === 'string'
        ? allowlist.split(/[|,]/).map((alias) => alias.trim())
        : [];
    if (
      allowlist !== undefined &&
      (requestedAliases.length === 0 ||
        requestedAliases.some((alias) => !destinations.has(alias)))
    ) {
      return {
        error:
          'x-mcp-allowed-destinations must contain only configured SAP aliases.',
      };
    }
    const aliases =
      allowlist === undefined
        ? (this.configuredAliases ?? [])
        : [...new Set(requestedAliases)];
    const header = req.headers['x-mcp-destination'];
    const allowed = aliases.join(' | ');
    const requests = Array.isArray(req.body) ? req.body : [req.body];
    const selections: unknown[] = header === undefined ? [] : [header];
    for (const request of requests) {
      if (request?.method !== 'tools/call') continue;
      const argument = request.params?.arguments?.['x-mcp-destination'];
      if (argument === undefined && header === undefined) {
        return {
          error: `Select a SAP destination with x-mcp-destination (${allowed}).`,
        };
      }
      if (argument !== undefined) selections.push(argument);
      if (
        request.params &&
        typeof request.params === 'object' &&
        request.params.arguments === undefined
      ) {
        request.params.arguments = {};
      }
    }

    let destination: LocalDestination | undefined;
    for (const selection of selections) {
      const selected =
        typeof selection === 'string' && aliases.includes(selection)
          ? destinations.get(selection)
          : undefined;
      if (!selected) {
        return {
          error: `x-mcp-destination must be one allowed alias (${allowed}).`,
        };
      }
      if (destination && destination !== selected) {
        return {
          error:
            'Conflicting x-mcp-destination values. Use one SAP destination per HTTP request.',
        };
      }
      destination = selected;
    }
    const environments = new Set(
      aliases.map((alias) => destinations.get(alias)?.environment),
    );
    const environment =
      destination?.environment ??
      (environments.size === 1 ? [...environments][0] : 'onprem');
    return { destination, aliases, environment };
  }

  /**
   * Register routes on an external HTTP application
   * Use this when integrating with existing Express/CDS/CAP server
   *
   * @param app - External HTTP application (Express, CDS, etc.)
   * @param options - Route registration options
   */
  registerRoutes(
    app: IHttpApplication,
    _options?: RouteRegistrationOptions,
  ): void {
    const handler = this.createRequestHandler();

    // Health check endpoint — lightweight, no MCP protocol logic
    app.get('/mcp/health', (_req: Request, res: Response) => {
      res.json({
        status: 'ok',
        uptime: Math.floor(process.uptime()),
        version: this.version,
        transport: 'http',
      });
    });

    // Only handle POST requests - GET SSE streams cause abort errors on disconnect
    app.post(this.path, handler);

    // Return 405 for other methods to avoid SSE stream issues
    app.all(this.path, (_req: Request, res: Response) => {
      res.status(405).send('Method Not Allowed');
    });

    console.error(
      `[StreamableHttpServer] Routes registered on external app at ${this.path}`,
    );
    console.error(
      `[StreamableHttpServer] JSON response mode: ${this.enableJsonResponse}`,
    );
    if (this.defaultDestination) {
      console.error(
        `[StreamableHttpServer] Default destination: ${this.defaultDestination}`,
      );
    }
  }

  /**
   * Get the configured endpoint path
   */
  getPath(): string {
    return this.path;
  }

  /**
   * Start the server
   *
   * In standalone mode (no external app): Creates Express server and starts listening
   * In embedded mode (external app provided): Only registers routes on external app
   */
  async start(): Promise<void> {
    // If external app was provided in constructor, register routes on it
    if (this.externalApp) {
      this.registerRoutes(this.externalApp);
      return;
    }

    // Standalone mode: create own Express server
    const app = express();
    app.use(express.json());

    this.registerRoutes(app as unknown as IHttpApplication);

    await new Promise<void>((resolve, reject) => {
      const protocol = getProtocol(this.tls);
      const server = createServerListener(app as any, this.tls);
      this.standaloneServer = server;

      server.listen(this.port, this.host);
      server.once('listening', () => {
        console.error(
          `[StreamableHttpServer] Server started on ${this.host}:${this.port}`,
        );
        console.error(
          `[StreamableHttpServer] Endpoint: ${protocol}://${this.host}:${this.port}${this.path}`,
        );
        resolve();
      });
      server.once('error', reject);
    });
  }

  /**
   * Check if request has SAP connection headers
   */
  private hasSapConnectionHeaders(
    headers: Record<string, string | string[] | undefined>,
  ): boolean {
    const hasUrl = headers['x-sap-url'] || headers['X-SAP-URL'];
    const hasJwtAuth = headers['x-sap-jwt-token'] || headers['X-SAP-JWT-Token'];
    const hasBasicAuth =
      (headers['x-sap-login'] || headers['X-SAP-Login']) &&
      (headers['x-sap-password'] || headers['X-SAP-Password']);

    return !!(hasUrl && (hasJwtAuth || hasBasicAuth));
  }

  /**
   * Compute the per-request system scope key following the same auth
   * priority chain as the request handler (destination header → x-sap-*
   * headers → default destination). Used to partition request-scoped
   * caches (systemContext, objectsListCache) per SAP system.
   */
  private resolveRequestSystemKey(
    headers: Record<string, string | string[] | undefined>,
  ): string {
    const destinationHeader = this.allowDestinationHeader
      ? ((headers['x-mcp-destination'] as string | undefined) ??
        (headers['X-MCP-Destination'] as string | undefined))
      : undefined;
    if (destinationHeader) {
      return `dest:${destinationHeader}`;
    }
    if (this.hasSapConnectionHeaders(headers)) {
      const { params } = extractSapConnectionFromHeaders(headers);
      return `conn:${buildPoolKey(params)}`;
    }
    if (this.defaultDestination) {
      return `dest:${this.defaultDestination}`;
    }
    return 'anonymous';
  }

  private createPerRequestServer(
    localDestinations?: LocalDestination[],
    selectedDestination?: LocalDestination,
  ): {
    connect: BaseMcpServer['connect'];
    setConnectionContextPublic: (
      destination: string,
      broker: Awaited<ReturnType<AuthBrokerFactory['getOrCreateAuthBroker']>>,
    ) => Promise<void>;
    setConnectionContextFromHeadersPublic: (
      headers: Record<string, string | string[] | undefined>,
    ) => void;
  } {
    class PerRequestServer extends BaseMcpServer {
      constructor(
        private readonly registry: IHandlersRegistry,
        version: string,
        logger: Logger,
      ) {
        super({
          name: 'mcp-abap-adt',
          version,
          logger,
          localDestinations,
          selectedDestination,
        });
        this.registerHandlers(this.registry);
      }

      public setConnectionContextPublic(
        destination: string,
        broker: Awaited<ReturnType<AuthBrokerFactory['getOrCreateAuthBroker']>>,
      ): Promise<void> {
        if (!broker) {
          return Promise.resolve();
        }
        return this.setConnectionContext(destination, broker);
      }

      public setConnectionContextFromHeadersPublic(
        headers: Record<string, string | string[] | undefined>,
      ): void {
        this.setConnectionContextFromHeaders(headers);
      }
    }
    return new PerRequestServer(
      this.handlersRegistry,
      this.version,
      this.logger,
    );
  }
}
