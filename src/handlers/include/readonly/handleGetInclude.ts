import * as z from 'zod';
import type { HandlerContext } from '../../../lib/handlers/interfaces';
import {
  ErrorCode,
  encodeSapObjectName,
  extractAdtErrorMessage,
  McpError,
  makeAdtRequestWithTimeout,
} from '../../../lib/utils';
import { writeResultToFile } from '../../../lib/writeResultToFile';

// TODO: Migrate to infrastructure module
// This handler uses direct ADT endpoint: /sap/bc/adt/programs/includes/{name}/source/main
// AdtClient doesn't have readInclude() method
// Need infrastructure.readInclude() that returns source code

export const TOOL_DEFINITION = {
  name: 'GetInclude',
  available_in: ['onprem', 'cloud', 'legacy'] as const,
  description: '【只读】获取 ABAP Include 的源代码。',
  inputSchema: {
    include_name: z.string().describe('Name of the ABAP Include'),
  },
} as const;

export async function handleGetInclude(
  context: HandlerContext,
  args: { include_name?: string; filePath?: string },
) {
  const { connection, logger } = context;
  try {
    if (!args?.include_name) {
      throw new McpError(ErrorCode.InvalidParams, 'Include name is required');
    }
    const url = `/sap/bc/adt/programs/includes/${encodeSapObjectName(args.include_name)}/source/main`;
    logger?.info(`Fetching include: ${args.include_name}`);
    const response = await makeAdtRequestWithTimeout(
      connection,
      url,
      'GET',
      'default',
      undefined,
      undefined,
      { Accept: 'text/plain' },
    );
    const plainText = response.data;
    if (args.filePath) {
      writeResultToFile(plainText, args.filePath);
    }
    logger?.info(`✅ GetInclude completed: ${args.include_name}`);
    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: plainText,
        },
      ],
    };
  } catch (error) {
    const message = extractAdtErrorMessage(error, 'Failed to read Include');
    logger?.error(
      `Error getting include ${args?.include_name ?? ''}: ${message}`,
    );
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: message,
        },
      ],
    };
  }
}
