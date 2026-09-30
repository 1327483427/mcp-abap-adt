import type { SapConfigEx } from '../lib/sapConfigEx.js';

/**
 * Connection context for MCP server
 * Contains connection parameters and session information
 */
export interface ConnectionContext {
  /**
   * Connection parameters (SAP URL, auth, client, optional RFC routing)
   */
  connectionParams: SapConfigEx;

  /**
   * Session ID for this connection context
   */
  sessionId: string;

  /**
   * Optional metadata for additional context information
   */
  metadata?: Record<string, any>;
}
