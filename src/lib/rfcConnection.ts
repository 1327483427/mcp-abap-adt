/**
 * RFC-based connection for on-premise SAP systems, with saprouter and
 * message-server load-balancing support.
 *
 * This is a local TypeScript port of RfcAbapConnection from
 * @mcp-abap-adt/connection (the published package hard-codes direct-mode
 * RFC params only). It calls SADT_REST_RFC_ENDPOINT — the same standard SAP
 * FM that Eclipse ADT uses for all on-premise ADT operations via JCo.
 *
 * RFC connections are inherently stateful: one ABAP session persists for
 * the entire connection lifetime. This solves the HTTP 423 "invalid lock
 * handle" problem on legacy systems (BASIS < 7.50) where HTTP stateful
 * sessions are not supported.
 *
 * Connection modes:
 *   Direct (default):  ashost from SAP_URL hostname, sysnr derived from the
 *                      URL port (80XX → XX) or overridden explicitly.
 *                      Optional saprouter string routes through a router.
 *   Load-balancing:    mshost + r3name (+ group, default PUBLIC) via the
 *                      message server; ashost/sysnr are omitted. The URL is
 *                      still required as the logical ADT base URL.
 *
 * Prerequisites:
 *   - SAP NW RFC SDK installed on the machine
 *   - RFC driver package installed (tried in order):
 *       npm install @mcp-abap-adt/sap-rfc-lite   (preferred)
 *       npm install node-rfc                     (alternative)
 */

import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import type {
  IAbapConnection,
  IAbapRequestOptions,
  IAdtResponse,
} from '@mcp-abap-adt/interfaces';
import { describeRfcMode, type SapConfigEx } from './sapConfigEx.js';

/** Minimal structural logger (matches how the connection package logs). */
export interface RfcLogger {
  debug?: (msg: string) => void;
  info?: (msg: string) => void;
  warn?: (msg: string) => void;
  error?: (msg: string) => void;
}

/** Common shape shared by @mcp-abap-adt/sap-rfc-lite and node-rfc clients. */
interface RfcClientLike {
  open(): Promise<unknown>;
  close(): Promise<unknown>;
  call(fmName: string, params: unknown): Promise<unknown>;
  readonly alive?: boolean;
}

type RfcClientCtor = new (params: Record<string, string>) => RfcClientLike;

const nodeRequire = createRequire(__filename);

let resolvedDriver: RfcClientCtor | undefined;
let driverResolutionError: string | undefined;

/**
 * Resolve the native RFC driver. Tries @mcp-abap-adt/sap-rfc-lite first
 * (the project's declared optional dependency), then node-rfc. Cached at
 * module level. Only called from connect() so a missing driver surfaces as
 * a per-request tool error with install instructions, never a boot failure.
 */
function resolveRfcDriver(): RfcClientCtor {
  if (resolvedDriver) {
    return resolvedDriver;
  }
  if (driverResolutionError) {
    throw new Error(driverResolutionError);
  }
  const candidates: Array<{ module: string; install: string }> = [
    {
      module: '@mcp-abap-adt/sap-rfc-lite',
      install: 'npm install @mcp-abap-adt/sap-rfc-lite',
    },
    { module: 'node-rfc', install: 'npm install node-rfc' },
  ];
  const failures: string[] = [];
  for (const candidate of candidates) {
    try {
      const mod = nodeRequire(candidate.module);
      const Client = mod?.Client;
      if (typeof Client === 'function') {
        resolvedDriver = Client as RfcClientCtor;
        return resolvedDriver;
      }
      failures.push(`${candidate.module}: no Client export`);
    } catch (e) {
      failures.push(
        `${candidate.module}: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
  }
  const message =
    'No RFC driver available. To use RFC connections, install the SAP NW RFC SDK ' +
    '(SAPNWRFC_HOME + library on PATH) and run one of: ' +
    candidates.map((c) => c.install).join(' ; ') +
    `. Details: ${failures.join(' | ')}`;
  driverResolutionError = message;
  throw new Error(message);
}

/** Test hook: reset cached driver resolution (unit tests inject fakes). */
export function resetRfcDriverResolution(): void {
  resolvedDriver = undefined;
  driverResolutionError = undefined;
}

/** Test hook: inject a fake driver constructor. */
export function setRfcDriverForTesting(ctor: RfcClientCtor | undefined): void {
  resolvedDriver = ctor;
  driverResolutionError = undefined;
}

export type RfcConnectionParameters = Record<string, string>;

/**
 * Build RFC connection parameters from the extended config.
 *
 * Direct mode:  ashost from URL hostname, sysnr = explicit override or
 *              derived from the 80XX port convention.
 * LB mode:     mshost + r3name + group (ashost/sysnr omitted).
 * saprouter:   passed through in both modes.
 */
export function buildRfcParamsEx(config: SapConfigEx): RfcConnectionParameters {
  const params: RfcConnectionParameters = {
    client: config.client || '000',
    user: config.username || '',
    passwd: config.password || '',
    lang: config.language?.trim() || process.env.SAP_LANGUAGE?.trim() || 'EN',
  };
  if (config.saprouter) {
    params.saprouter = config.saprouter;
  }
  if (config.mshost && config.r3name) {
    // Load-balancing via message server — no ashost/sysnr
    params.mshost = config.mshost;
    params.r3name = config.r3name;
    params.group = config.group || 'PUBLIC';
    return params;
  }
  // Direct mode: hostname from URL, sysnr from port (80XX → XX) unless overridden
  const parsed = new URL(config.url);
  params.ashost = parsed.hostname;
  const explicitSysnr = config.sysnr?.trim();
  if (explicitSysnr) {
    params.sysnr = explicitSysnr.padStart(2, '0');
  } else {
    const port = Number.parseInt(parsed.port || '8000', 10);
    // SAP HTTP port convention: 80XX where XX = system number
    params.sysnr = String(port - 8000).padStart(2, '0');
  }
  return params;
}

/**
 * Map ADT exception type names to HTTP status codes.
 * These are standard ADT exception types returned in `<exc:exception>` XML.
 */
const EXCEPTION_STATUS_MAP: Record<string, { code: number; text: string }> = {
  ExceptionResourceNotFound: { code: 404, text: 'Not Found' },
  ExceptionResourceNoAuthorization: { code: 403, text: 'Forbidden' },
  ExceptionResourceAlreadyExists: { code: 409, text: 'Conflict' },
  ExceptionResourceLocked: { code: 423, text: 'Locked' },
  ExceptionBadRequest: { code: 400, text: 'Bad Request' },
  ExceptionNotSupported: { code: 501, text: 'Not Implemented' },
  ExceptionConflict: { code: 409, text: 'Conflict' },
};

interface DetectedStatus {
  statusCode: number;
  statusText: string;
}

/**
 * Detect HTTP status from ADT exception XML in response body.
 * On some legacy systems, SADT_REST_RFC_ENDPOINT returns errors as XML
 * exceptions without setting proper HTTP status codes in STATUS_LINE.
 */
function detectExceptionStatus(body: string): DetectedStatus {
  // Extract exception type: <exc:exception ... xmlns:exc="..."><exc:type>ExceptionName</exc:type>
  const typeMatch = body.match(/<exc:type[^>]*>([^<]+)<\/exc:type>/);
  if (typeMatch) {
    const exType = typeMatch[1].trim();
    const mapped = EXCEPTION_STATUS_MAP[exType];
    if (mapped) {
      return { statusCode: mapped.code, statusText: mapped.text };
    }
  }
  // Unknown exception type — return 500 as generic server error
  return { statusCode: 500, statusText: 'Internal Server Error' };
}

/** Raw structure returned by SADT_REST_RFC_ENDPOINT. */
interface RfcHttpResponse {
  STATUS_LINE?: {
    STATUS_CODE?: number | string;
    CODE?: number | string;
    REASON_PHRASE?: string;
    REASON?: string;
  };
  HEADER_FIELDS?: Array<{ NAME?: string; VALUE?: string }>;
  MESSAGE_BODY?: Buffer | string;
}

/**
 * RFC connection with router/load-balancing support (local replacement for
 * the connection package's RfcAbapConnection).
 */
export class RfcConnection implements IAbapConnection {
  private readonly config: SapConfigEx;
  private readonly logger: RfcLogger | null;
  private rfcClient: RfcClientLike | null = null;
  private readonly sessionId: string;
  private readonly baseUrl: string;
  readonly rfcParams: RfcConnectionParameters;
  private sessionType: 'stateful' | 'stateless' = 'stateless';
  private sessionCookie: string | null = null;

  constructor(config: SapConfigEx, logger: RfcLogger | null = null) {
    this.config = config;
    this.logger = logger;
    RfcConnection.validateConfig(config);
    this.sessionId = randomUUID();
    this.baseUrl = config.url;
    this.rfcParams = buildRfcParamsEx(config);
    const target = this.rfcParams.mshost
      ? `${this.rfcParams.mshost} (r3name=${this.rfcParams.r3name}, group=${this.rfcParams.group}, load-balanced)`
      : `${this.rfcParams.ashost}:${this.rfcParams.sysnr}`;
    this.logger?.debug?.(
      `RfcConnection created for ${target}, client ${this.rfcParams.client}` +
        (this.rfcParams.saprouter
          ? `, via saprouter ${this.rfcParams.saprouter}`
          : '') +
        ` (mode=${describeRfcMode(config)})`,
    );
  }

  /** RFC connections must be connected explicitly before first request. */
  async connect(): Promise<void> {
    const Client = resolveRfcDriver();
    this.rfcClient = new Client(this.rfcParams);
    try {
      await this.rfcClient.open();
      this.logger?.debug?.('RFC connection opened (stateful session)');
    } catch (e) {
      this.rfcClient = null;
      const msg = e instanceof Error ? e.message : String(e);
      this.logger?.error?.(`RFC connection failed: ${msg}`);
      throw new Error(`Failed to open RFC connection: ${msg}`);
    }
  }

  /** Liveness check for pooling (false when driver is missing or closed). */
  isAlive(): boolean {
    return !!this.rfcClient?.alive;
  }

  async getBaseUrl(): Promise<string> {
    return this.baseUrl;
  }

  getSessionId(): string {
    return this.sessionId;
  }

  setSessionType(type: 'stateful' | 'stateless'): void {
    this.sessionType = type;
    if (type === 'stateless') {
      this.sessionCookie = null;
      this.logger?.debug?.('RFC session type: stateless (cookie cleared)');
    } else {
      this.logger?.debug?.('RFC session type: stateful (will capture cookies)');
    }
  }

  async makeAdtRequest<T = any, D = any>(
    options: IAbapRequestOptions,
  ): Promise<IAdtResponse<T, D>> {
    if (!this.rfcClient?.alive) {
      throw new Error('RFC connection is not open. Call connect() first.');
    }
    const method = options.method.toUpperCase();
    // Encode query params into URI (axios does this automatically for HTTP,
    // but RFC needs it done manually)
    let uri = options.url;
    if (options.params && typeof options.params === 'object') {
      const entries = Object.entries(
        options.params as Record<string, unknown>,
      ).filter(([, v]) => v !== undefined && v !== null);
      if (entries.length > 0) {
        const qs = new URLSearchParams(entries.map(([k, v]) => [k, String(v)]));
        uri += (uri.includes('?') ? '&' : '?') + qs.toString();
      }
    }
    // Note: sap-client is NOT added to URI for RFC connections.
    // The RFC session is already logged into the correct client
    // (via the 'client' param in RFC connection). Adding sap-client
    // to the URI can cause "object not found" on some systems.
    // Build header fields
    const headerFields: Array<{ NAME: string; VALUE: string }> = [];
    if (options.headers) {
      for (const [name, value] of Object.entries(options.headers)) {
        headerFields.push({ NAME: name, VALUE: value });
      }
    }
    // Inject session type header so SAP creates/maintains an ICM session
    if (this.sessionType === 'stateful') {
      headerFields.push({
        NAME: 'x-sap-adt-sessiontype',
        VALUE: 'stateful',
      });
    }
    // Replay session cookie for stateful operations (cookie captured from LOCK response)
    if (this.sessionCookie) {
      const existingCookie = headerFields.find(
        (h) => h.NAME.toLowerCase() === 'cookie',
      );
      if (!existingCookie) {
        headerFields.push({ NAME: 'Cookie', VALUE: this.sessionCookie });
      }
    }
    // Ensure Content-Type for body
    const body =
      options.data !== undefined && options.data !== null
        ? String(options.data)
        : '';
    if (
      body &&
      !headerFields.some((h) => h.NAME.toLowerCase() === 'content-type')
    ) {
      headerFields.push({
        NAME: 'Content-Type',
        VALUE: 'text/plain; charset=utf-8',
      });
    }
    this.logger?.debug?.(`RFC → ${method} ${uri}`);
    this.logger?.debug?.(`RFC → headers: ${JSON.stringify(headerFields)}`);
    if (body) this.logger?.debug?.(`RFC → body: ${body}`);
    try {
      const result = (await this.rfcClient.call('SADT_REST_RFC_ENDPOINT', {
        REQUEST: {
          REQUEST_LINE: {
            METHOD: method,
            URI: uri,
            VERSION: 'HTTP/1.1',
          },
          HEADER_FIELDS: headerFields,
          MESSAGE_BODY: body ? Buffer.from(body, 'utf-8') : Buffer.alloc(0),
        },
      })) as RfcHttpResponse;
      const resp = (result as any).RESPONSE || result;
      // Log raw RFC response structure for debugging
      this.logger?.debug?.(
        `RFC raw response keys: ${Object.keys(resp).join(', ')}`,
      );
      if (resp.STATUS_LINE) {
        this.logger?.debug?.(
          `RFC STATUS_LINE: ${JSON.stringify(resp.STATUS_LINE)}`,
        );
      }
      // Parse status — RFC returns status in STATUS_LINE structure
      // Field names: STATUS_CODE (not CODE), REASON_PHRASE (not REASON)
      const rawCode =
        resp.STATUS_LINE?.STATUS_CODE || resp.STATUS_LINE?.CODE || 0;
      let statusCode: number =
        typeof rawCode === 'string' ? Number.parseInt(rawCode, 10) : rawCode;
      let statusText: string =
        resp.STATUS_LINE?.REASON_PHRASE || resp.STATUS_LINE?.REASON || '';
      // Parse response body
      const respBody: string = resp.MESSAGE_BODY
        ? Buffer.isBuffer(resp.MESSAGE_BODY)
          ? resp.MESSAGE_BODY.toString('utf-8')
          : String(resp.MESSAGE_BODY)
        : '';
      // Parse response headers
      const respHeaders: Record<string, any> = {};
      const respHeaderFields = resp.HEADER_FIELDS || [];
      for (const field of respHeaderFields) {
        if (field.NAME && field.VALUE !== undefined) {
          respHeaders[field.NAME.toLowerCase()] = field.VALUE;
        }
      }
      // Capture session cookie from LOCK/stateful responses for cookie replay
      if (this.sessionType === 'stateful' && respHeaders['set-cookie']) {
        const setCookieHeader = respHeaders['set-cookie'];
        // Extract cookie name=value pairs (strip attributes like Path, Secure, etc.)
        const cookies = Array.isArray(setCookieHeader)
          ? setCookieHeader
          : [setCookieHeader];
        const cookieValues = cookies
          .map((c) => c.split(';')[0].trim())
          .filter(Boolean);
        if (cookieValues.length > 0) {
          this.sessionCookie = cookieValues.join('; ');
          this.logger?.debug?.(
            `RFC: captured session cookie: ${this.sessionCookie}`,
          );
        }
      }
      // On some systems (e.g. BASIS < 7.50), SADT_REST_RFC_ENDPOINT does not
      // populate STATUS_LINE, returning status 0. Detect errors from the
      // response body: ADT exception XML indicates a failed request.
      if (!statusCode && respBody.includes('<exc:exception')) {
        const detected = detectExceptionStatus(respBody);
        statusCode = detected.statusCode;
        statusText = detected.statusText;
        this.logger?.debug?.(
          `RFC: STATUS_LINE empty, detected ${statusCode} from exception XML`,
        );
      }
      // Default to 200 OK only when no error was detected
      if (!statusCode) {
        statusCode = 200;
        statusText = statusText || 'OK';
      }
      this.logger?.debug?.(
        `RFC ← ${statusCode} ${statusText} (${respBody.length} bytes)`,
      );
      this.logger?.debug?.(`RFC ← headers: ${JSON.stringify(respHeaders)}`);
      if (respBody) this.logger?.debug?.(`RFC ← body: ${respBody}`);
      const response = {
        data: respBody,
        status: statusCode,
        statusText,
        headers: respHeaders,
      } as IAdtResponse<T, D>;
      // Throw for error status codes (matching HTTP/axios behavior)
      if (statusCode >= 400) {
        const error = new Error(
          `Request failed with status ${statusCode}: ${method} ${uri}`,
        ) as Error & { response: IAdtResponse<T, D> };
        error.response = response;
        throw error;
      }
      return response;
    } catch (e) {
      // Re-throw our own errors (status >= 400)
      if (e && typeof e === 'object' && 'response' in e) {
        throw e;
      }
      // RFC-level error
      const msg = e instanceof Error ? e.message : String(e);
      this.logger?.error?.(`RFC call failed: ${msg}`);
      throw new Error(`RFC call to SADT_REST_RFC_ENDPOINT failed: ${msg}`);
    }
  }

  /**
   * Reset the connection — for RFC this closes the session.
   * Provides interface compatibility with HTTP connections.
   */
  reset(): Promise<void> {
    return this.close();
  }

  /**
   * Close the RFC connection and release the ABAP session.
   */
  async close(): Promise<void> {
    if (this.rfcClient) {
      try {
        await this.rfcClient.close();
        this.logger?.debug?.('RFC connection closed');
      } catch (e) {
        this.logger?.debug?.(
          `RFC close error: ${e instanceof Error ? e.message : String(e)}`,
        );
      }
      this.rfcClient = null;
    }
  }

  static validateConfig(config: SapConfigEx): void {
    if (config.connectionType !== 'rfc') {
      throw new Error(
        `RFC connection expects connectionType "rfc", got "${config.connectionType}"`,
      );
    }
    if (!config.url) {
      throw new Error(
        'RFC connection requires url (hostname is parsed from it in direct mode; in load-balancing mode it is the logical ADT base URL)',
      );
    }
    if (!config.username || !config.password) {
      throw new Error('RFC connection requires both username and password');
    }
    if (!config.client) {
      throw new Error('RFC connection requires SAP client');
    }
  }
}
