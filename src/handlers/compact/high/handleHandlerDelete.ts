import type { HandlerContext } from '../../../lib/handlers/interfaces';
import type { CompactObjectType } from './compactObjectTypes';
import { routeCompactOperation } from './compactRouter';
import { compactDeleteSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerDelete',
  available_in: ['onprem', 'cloud'] as const,
  description: '删除操作。删除指定的 ABAP 对象。',
  inputSchema: compactDeleteSchema,
} as const;

type HandlerDeleteArgs = { object_type: CompactObjectType } & Record<
  string,
  unknown
>;

export async function handleHandlerDelete(
  context: HandlerContext,
  args: HandlerDeleteArgs,
) {
  return routeCompactOperation(context, 'delete', args);
}
