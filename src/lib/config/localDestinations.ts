import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'dotenv';
import type { SapEnvironment } from '../handlers/interfaces.js';
import { extractSapConnectionFromHeaders } from '../sapConfigEx.js';

export interface LocalDestination {
  alias: string;
  description?: string;
  environment: SapEnvironment;
  readOnly: boolean;
  headers: Record<string, string | undefined>;
}

export function loadLocalDestinations(
  directory: string,
): Map<string, LocalDestination> {
  const destinations = new Map<string, LocalDestination>();
  const entries = readdirSync(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.env')) continue;
    const alias = entry.name.slice(0, -4);
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(alias)) {
      throw new Error(`Invalid SAP destination filename: ${entry.name}`);
    }
    const config = parse(readFileSync(path.join(directory, entry.name)));
    const environment = config.SAP_SYSTEM_TYPE ?? 'onprem';
    if (
      environment !== 'onprem' &&
      environment !== 'cloud' &&
      environment !== 'legacy'
    ) {
      throw new Error(
        `${entry.name}: SAP_SYSTEM_TYPE must be onprem, cloud, or legacy`,
      );
    }
    const connectionType = config.SAP_CONNECTION_TYPE ?? 'rfc';
    if (connectionType !== 'http' && connectionType !== 'rfc') {
      throw new Error(`${entry.name}: SAP_CONNECTION_TYPE must be http or rfc`);
    }
    const access = config.SAP_ACCESS ?? 'readonly';
    if (access !== 'readonly' && access !== 'readwrite') {
      throw new Error(
        `${entry.name}: SAP_ACCESS must be readonly or readwrite`,
      );
    }
    if (
      !config.SAP_URL ||
      !(config.SAP_JWT_TOKEN || (config.SAP_USERNAME && config.SAP_PASSWORD))
    ) {
      throw new Error(
        `${entry.name}: set SAP_URL and either SAP_JWT_TOKEN or SAP_USERNAME and SAP_PASSWORD`,
      );
    }
    const destination: LocalDestination = {
      alias,
      description: config.SAP_DESCRIPTION?.trim() || undefined,
      environment,
      readOnly: access === 'readonly',
      headers: {
        'x-sap-url': config.SAP_URL,
        'x-sap-client': config.SAP_CLIENT,
        'x-sap-language': config.SAP_LANGUAGE || 'EN',
        'x-sap-login': config.SAP_USERNAME,
        'x-sap-password': config.SAP_PASSWORD,
        'x-sap-jwt-token': config.SAP_JWT_TOKEN,
        'x-sap-system-type': environment,
        'x-sap-connection-type': connectionType,
        'x-sap-master-system': config.SAP_MASTER_SYSTEM,
        'x-sap-responsible': config.SAP_RESPONSIBLE || config.SAP_USERNAME,
        'x-sap-saprouter': config.SAP_SAPROUTER,
        'x-sap-sysnr': config.SAP_SYSNR,
        'x-sap-mshost': config.SAP_MSHOST,
        'x-sap-r3name': config.SAP_R3NAME,
        'x-sap-group': config.SAP_GROUP,
      },
    };
    try {
      extractSapConnectionFromHeaders(destination.headers, false);
    } catch {
      throw new Error(
        `${entry.name}: invalid SAP authentication or RFC routing configuration`,
      );
    }
    destinations.set(alias, destination);
  }
  if (destinations.size === 0)
    throw new Error(`No SAP destination .env files found in ${directory}`);
  return destinations;
}
