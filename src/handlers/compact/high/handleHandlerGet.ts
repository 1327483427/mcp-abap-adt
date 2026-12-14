import type { HandlerContext } from '../../../lib/handlers/interfaces';
import type { CompactObjectType } from './compactObjectTypes';
import { routeCompactOperation } from './compactRouter';
import { compactGetSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerGet',
  available_in: ['onprem', 'cloud'] as const,
  description:
    '读取操作。支持多种对象类型：PACKAGE、DOMAIN、DATA_ELEMENT、TABLE、STRUCTURE、VIEW、SERVICE_DEFINITION、SERVICE_BINDING、CLASS、INTERFACE、FUNCTION_GROUP、FUNCTION_MODULE、BEHAVIOR_DEFINITION、BEHAVIOR_IMPLEMENTATION、METADATA_EXTENSION、UNIT_TEST、CDS_UNIT_TEST 等。',
  inputSchema: compactGetSchema,
} as const;

type HandlerGetArgs = { object_type: CompactObjectType } & Record<
  string,
  unknown
>;

export async function handleHandlerGet(
  context: HandlerContext,
  args: HandlerGetArgs,
) {
  return routeCompactOperation(context, 'get', args);
}
