/**
 * Local connection factory.
 *
 * Intercepts RFC connections BEFORE the published @mcp-abap-adt/connection
 * factory: that package's RfcAbapConnection hard-codes direct-mode params
 * (ashost/sysnr from URL) with no saprouter or message-server
 * load-balancing support. Our local RfcConnection handles those.
 *
 * All connection creation in src/ must go through createConnection() —
 * never call createAbapConnection() directly, or router fields would be
 * silently ignored for RFC configs.
 */

import {
  type AbapConnection,
  createAbapConnection,
} from '@mcp-abap-adt/connection';
import type { ITokenRefresher } from '@mcp-abap-adt/interfaces';
import { RfcConnection, type RfcLogger } from './rfcConnection.js';
import type { SapConfigEx } from './sapConfigEx.js';

export function createConnection(
  config: SapConfigEx,
  logger?: RfcLogger | null,
  sessionId?: string,
  tokenRefresher?: ITokenRefresher,
): AbapConnection | RfcConnection {
  if (config.connectionType === 'rfc') {
    return new RfcConnection(config, logger ?? null);
  }
  return createAbapConnection(
    config,
    (logger as any) ?? undefined,
    sessionId,
    tokenRefresher,
  );
}

export { RfcConnection };
