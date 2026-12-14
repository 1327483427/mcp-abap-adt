/**
 * Extended SAP connection configuration with RFC routing support.
 *
 * The published @mcp-abap-adt/connection package does not model RFC router
 * or message-server load-balancing parameters. This local extension carries
 * them alongside the standard SapConfig so the local RFC connection
 * implementation (rfcConnection.ts) and the connection pool can use them.
 * Values arrive either from x-sap-* request headers (per project) or from
 * SAP_* environment variables (.env); headers take priority.
 */

import { createHash } from 'node:crypto';
import type { SapConfig } from '@mcp-abap-adt/connection';

export interface SapConfigEx extends SapConfig {
  language?: string;
  /** Saprouter string, e.g. /H/router-host/S/3299/H/target-host/S/3200 (applies to both modes) */
  saprouter?: string;
  /** Direct-mode system number; overrides the URL port 80XX → XX derivation */
  sysnr?: string;
  /** Message server host (load-balancing mode) */
  mshost?: string;
  /** System ID (load-balancing mode) */
  r3name?: string;
  /** Logon group (load-balancing mode, default PUBLIC) */
  group?: string;
}

export interface SapConnectionMetadata {
  masterSystem?: string;
  responsible?: string;
}

const RFC_ENV_KEYS = {
  saprouter: 'SAP_SAPROUTER',
  sysnr: 'SAP_SYSNR',
  mshost: 'SAP_MSHOST',
  r3name: 'SAP_R3NAME',
  group: 'SAP_GROUP',
} as const;

type RfcEnvKey = keyof typeof RFC_ENV_KEYS;

/**
 * Read RFC routing overrides from environment variables (SAP_SAPROUTER,
 * SAP_SYSNR, SAP_MSHOST, SAP_R3NAME, SAP_GROUP). Trimmed; unset keys omitted.
 */
export function readRfcEnvOverrides(): Partial<SapConfigEx> {
  const overrides: Partial<SapConfigEx> = {};
  for (const key of Object.keys(RFC_ENV_KEYS) as RfcEnvKey[]) {
    const value = process.env[RFC_ENV_KEYS[key]]?.trim();
    if (value) {
      overrides[key] = value;
    }
  }
  return overrides;
}

function getHeader(
  headers: Record<string, string | string[] | undefined>,
  name: string,
): string | undefined {
  const value = headers[name] ?? headers[name.toUpperCase()];
  const first = Array.isArray(value) ? value[0] : value;
  return first?.trim() || undefined;
}

/**
 * Merge header and env RFC routing fields. Header value wins; a missing
 * header falls back to the matching environment variable.
 */
function mergeRfcFields(
  headerValues: Partial<Record<RfcEnvKey, string>>,
  useEnvironment = true,
): Partial<SapConfigEx> {
  const envValues = useEnvironment ? readRfcEnvOverrides() : {};
  const merged: Partial<SapConfigEx> = {};
  for (const key of Object.keys(RFC_ENV_KEYS) as RfcEnvKey[]) {
    const value = headerValues[key] ?? envValues[key];
    if (value) {
      merged[key] = value;
    }
  }
  return merged;
}

/**
 * Validate RFC routing fields once they are known to be active.
 * Throws user-facing errors for incomplete load-balancing configuration.
 */
function validateRfcFields(fields: Partial<SapConfigEx>): void {
  if ((fields.mshost || fields.r3name) && !(fields.mshost && fields.r3name)) {
    throw new Error(
      'RFC load-balancing requires both x-sap-mshost and x-sap-r3name (or SAP_MSHOST and SAP_R3NAME). Provide both, or neither for direct mode.',
    );
  }
  if (fields.group && !fields.mshost) {
    throw new Error(
      'RFC logon group (x-sap-group / SAP_GROUP) requires x-sap-mshost and x-sap-r3name for load-balancing mode.',
    );
  }
}

/**
 * Parse SAP connection parameters from x-sap-* request headers.
 *
 * Single source of truth for direct (header-based) connections — used by
 * BaseMcpServer.setConnectionContextFromHeaders and by StreamableHttpServer
 * to compute the per-request system key.
 *
 * Supported headers:
 *   x-sap-url, x-sap-jwt-token, x-sap-login, x-sap-password, x-sap-client,
 *   x-sap-master-system, x-sap-responsible,
 *   x-sap-connection-type (http|rfc), x-sap-saprouter, x-sap-sysnr,
 *   x-sap-mshost, x-sap-r3name, x-sap-group
 *
 * Throws with actionable messages on invalid combinations.
 */
export function extractSapConnectionFromHeaders(
  headers: Record<string, string | string[] | undefined>,
  useEnvironment = true,
): { params: SapConfigEx; metadata: SapConnectionMetadata } {
  const url = getHeader(headers, 'x-sap-url');
  const jwtToken = getHeader(headers, 'x-sap-jwt-token');
  const username = getHeader(headers, 'x-sap-login');
  const password = getHeader(headers, 'x-sap-password');
  const client = getHeader(headers, 'x-sap-client') || '';
  const masterSystem = getHeader(headers, 'x-sap-master-system');
  const responsible = getHeader(headers, 'x-sap-responsible');
  const language = getHeader(headers, 'x-sap-language');

  if (!url) {
    throw new Error('x-sap-url header is required for direct SAP connection');
  }

  const metadata: SapConnectionMetadata = {};
  if (masterSystem) metadata.masterSystem = masterSystem;
  if (responsible) metadata.responsible = responsible;

  // Connection type: header wins, env fallback
  const connectionTypeHeader = getHeader(
    headers,
    'x-sap-connection-type',
  )?.toLowerCase();
  const isRfc =
    connectionTypeHeader === 'rfc' ||
    (useEnvironment &&
      !connectionTypeHeader &&
      process.env.SAP_CONNECTION_TYPE?.trim().toLowerCase() === 'rfc');

  if (
    connectionTypeHeader &&
    connectionTypeHeader !== 'rfc' &&
    connectionTypeHeader !== 'http'
  ) {
    throw new Error(
      `Invalid x-sap-connection-type header value: "${connectionTypeHeader}". Use "http" or "rfc".`,
    );
  }

  const routerHeaders: Partial<Record<RfcEnvKey, string>> = {
    saprouter: getHeader(headers, 'x-sap-saprouter'),
    sysnr: getHeader(headers, 'x-sap-sysnr'),
    mshost: getHeader(headers, 'x-sap-mshost'),
    r3name: getHeader(headers, 'x-sap-r3name'),
    group: getHeader(headers, 'x-sap-group'),
  };

  const routerHeaderNames = Object.entries(routerHeaders)
    .filter(([, v]) => v !== undefined)
    .map(([k]) => `x-sap-${k}`);

  if (!isRfc && routerHeaderNames.length > 0) {
    throw new Error(
      `RFC routing headers (${routerHeaderNames.join(', ')}) require x-sap-connection-type: rfc.`,
    );
  }

  const rfcFields = mergeRfcFields(routerHeaders, useEnvironment);
  if (isRfc) {
    validateRfcFields(rfcFields);
  }

  if (jwtToken) {
    if (isRfc) {
      throw new Error(
        'RFC connections support basic authentication only. Remove x-sap-jwt-token or use x-sap-connection-type: http.',
      );
    }
    const params: SapConfigEx = {
      url,
      authType: 'jwt',
      jwtToken,
      client,
      ...(language && { language }),
    };
    return { params, metadata };
  }

  if (username && password) {
    const params: SapConfigEx = {
      url,
      authType: 'basic',
      username,
      password,
      client,
      ...(language && { language }),
      ...(isRfc && { connectionType: 'rfc' as const, ...rfcFields }),
    };
    return { params, metadata };
  }

  throw new Error(
    'Either x-sap-jwt-token or x-sap-login+x-sap-password headers are required',
  );
}

function secretFingerprint(token: string | undefined): string | null {
  if (!token) return null;
  return createHash('sha256').update(token).digest('hex');
}

/**
 * Build a stable cache/pool key from all connection-relevant fields.
 *
 * Cannot reuse sapConfigSignature from the connection package: it omits
 * connectionType and the RFC routing fields, which must distinguish pool
 * entries. Password and tokens are hashed before inclusion — the key is safe
 * to log.
 */
export function buildPoolKey(config: SapConfigEx): string {
  const fingerprint = {
    url: config.url,
    client: config.client || '',
    language: config.language,
    authType: config.authType,
    username: config.username || '',
    password: secretFingerprint(config.password),
    jwtToken: secretFingerprint(config.jwtToken),
    refreshToken: secretFingerprint(config.refreshToken),
    connectionType: config.connectionType,
    saprouter: config.saprouter,
    sysnr: config.sysnr,
    mshost: config.mshost,
    r3name: config.r3name,
    group: config.group,
  };
  return createHash('sha256').update(JSON.stringify(fingerprint)).digest('hex');
}

/** Classify RFC connection mode: load-balancing when mshost+r3name are set. */
export function describeRfcMode(
  config: Pick<SapConfigEx, 'mshost' | 'r3name'>,
): 'direct' | 'loadbalanced' {
  return config.mshost && config.r3name ? 'loadbalanced' : 'direct';
}
