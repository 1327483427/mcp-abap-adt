/**
 * GetInactiveObjects Handler - Retrieve list of inactive ABAP objects
 */

import { createAdtClient } from '../../../lib/clients';
import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { return_error, return_response } from '../../../lib/utils';

export const TOOL_DEFINITION = {
  name: 'GetInactiveObjects',
  available_in: ['onprem', 'cloud'] as const,
  description: '【只读】获取 SAP 系统中的非激活（未激活）对象列表。',
  inputSchema: {
    type: 'object',
    properties: {},
    required: [],
  },
} as const;

export async function handleGetInactiveObjects(
  context: HandlerContext,
  _params: any,
) {
  const { connection, logger } = context;
  try {
    const client = createAdtClient(connection, logger);
    const utils = client.getUtils();

    logger?.info('Retrieving inactive objects...');
    const result = await utils.getInactiveObjects();

    return return_response({
      data: JSON.stringify(
        {
          success: true,
          count: result.objects.length,
          objects: result.objects,
        },
        null,
        2,
      ),
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {} as any,
    });
  } catch (error: any) {
    logger?.error('Error retrieving inactive objects:', error);
    return return_error(error);
  }
}
