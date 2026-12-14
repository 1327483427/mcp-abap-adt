/**
 * handleGetProgFullCode: returns full code for program (report) or function group with all includes.
 *
 * Description for MCP server:
 * Name: Get full code for program or function group
 * Description: Returns the full code for a given ABAP program (report) or function group, including all includes. The main object (report or function group) always comes first in the response, followed by all child includes in tree traversal order.
 *
 * Parameters:
 * - name: technical name of the program or function group (string, e.g., "/CBY/MM_INVENTORY") — required
 * - type: "PROG/P" for program or "FUGR" for function group (string, required)
 *
 * Returns: JSON:
 *   {
 *     name: string, // technical name of the main object
 *     type: string, // "PROG/P" or "FUGR"
 *     total_code_objects: number, // total number of code objects (main + all includes)
 *     code_objects: [
 *       {
 *         OBJECT_TYPE: string, // "PROG/P" (main program), "FUGR" (function group), or "PROG/I" (include)
 *         OBJECT_NAME: string, // technical name of the object
 *         code: string         // full ABAP source code of the object (entire code, not a fragment)
 *       }
 *     ]
 *   }
 *
 * Notes:
 * - The "code" field always contains the full source code for each object (not truncated).
 * - All includes are resolved recursively and added after the main object.
 * - The order is: main object first, then all includes in tree traversal order.
 * - Failed Include reads have a null code field and an error message.
 *
 * Purpose: mass code export, audit, dependency analysis, migration, backup.
 */

export const TOOL_DEFINITION = {
  name: 'GetProgFullCode',
  available_in: ['onprem', 'legacy'] as const,
  description:
    '【只读】获取 ABAP 程序或函数组的完整代码，包括所有包含的程序（Include），按树遍历顺序返回。',
  inputSchema: {
    type: 'object',
    properties: {
      name: {
        type: 'string',
        description:
          "[read-only] Technical name of the program or function group (e.g., '/CBY/MM_INVENTORY')",
      },
      type: {
        type: 'string',
        enum: ['PROG/P', 'FUGR'],
        description:
          "[read-only] 'PROG/P' for program or 'FUGR' for function group",
      },
    },
    required: ['name', 'type'],
  },
} as const;

import { createAdtClient } from '../../../lib/clients';
import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleGetInclude } from '../../include/readonly/handleGetInclude';

/**
 * handleGetProgFullCode: returns full code for program (report) or function group with all includes.
 * @param args { name: string, type: "PROG/P" | "FUGR" }
 */
export async function handleGetProgFullCode(
  context: HandlerContext,
  args: { name: string; type: string },
) {
  const { connection, logger } = context;
  const { name, type } = args;
  const typeUpper = type.toUpperCase();

  const codeObjects: Array<{
    OBJECT_TYPE: 'PROG/P' | 'FUGR' | 'PROG/I';
    OBJECT_NAME: string;
    code: string | null;
    error?: string;
  }> = [];
  const collected = new Set<string>();

  async function collectIncludes(source: string): Promise<void> {
    const declarations =
      /^\s*INCLUDE\s*:\s*([A-Z0-9_/,\s]+)\.|^\s*INCLUDE\s+([A-Z0-9_/]+)(?:\s+IF\s+FOUND)?\s*\./gim;
    for (const match of source.matchAll(declarations)) {
      const names = match[1] ? match[1].split(',') : [match[2]];
      for (const candidate of names) {
        const includeName = candidate.trim();
        const key = includeName.toUpperCase();
        if (!key || collected.has(key)) continue;
        collected.add(key);

        const result = await handleGetInclude(context, {
          include_name: includeName,
        });
        const item = result.content[0];
        if (result.isError) {
          codeObjects.push({
            OBJECT_TYPE: 'PROG/I',
            OBJECT_NAME: includeName,
            code: null,
            error: item.text,
          });
          continue;
        }

        codeObjects.push({
          OBJECT_TYPE: 'PROG/I',
          OBJECT_NAME: includeName,
          code: item.text,
        });
        await collectIncludes(item.text);
      }
    }
  }

  try {
    if (typeUpper === 'PROG/P') {
      // Get main program code
      const client = createAdtClient(connection, logger);
      const progState = await client.getProgram().read({
        programName: name,
      });
      const progResult = progState?.readResult;
      let progCode: string | null = null;

      if (progResult?.data) {
        if (typeof progResult.data === 'string') {
          progCode = progResult.data;
        } else {
          progCode = JSON.stringify(progResult.data);
        }
      }

      if (typeof progCode !== 'string' || progCode === '') {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `No program code found for ${name}. Result: ${progResult ? 'exists but no sourceCode' : 'undefined'}`,
            },
          ],
        };
      }
      codeObjects.push({
        OBJECT_TYPE: 'PROG/P',
        OBJECT_NAME: name,
        code: progCode,
      });

      await collectIncludes(progCode);
    } else if (typeUpper === 'FUGR') {
      // Get function group main code
      const client = createAdtClient(connection, logger);
      const fgState = await client.getFunctionGroup().read({
        functionGroupName: name,
      });
      let fgCode: string | null = null;

      const rawResult = fgState?.readResult;
      if (rawResult?.data) {
        if (typeof rawResult.data === 'string') {
          fgCode = rawResult.data;
        } else {
          fgCode = JSON.stringify(rawResult.data);
        }
      }

      if (typeof fgCode !== 'string') {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `No function group code found for ${name}. Result: ${rawResult ? 'exists but no data' : 'undefined'}`,
            },
          ],
        };
      }
      codeObjects.push({
        OBJECT_TYPE: 'FUGR',
        OBJECT_NAME: name,
        code: fgCode,
      });

      await collectIncludes(fgCode);
    } else {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: 'Unsupported type',
          },
        ],
      };
    }

    const fullResult = {
      name,
      type,
      total_code_objects: codeObjects.length,
      code_objects: codeObjects,
    };

    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: JSON.stringify(fullResult, null, 2),
        },
      ],
    };
  } catch (e) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: e instanceof Error ? e.message : String(e),
        },
      ],
    };
  }
}
