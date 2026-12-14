import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleListServiceBindingTypes } from '../../service_binding/high/handleListServiceBindingTypes';
import { compactServiceBindingListTypesSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerServiceBindingListTypes',
  available_in: ['onprem', 'cloud'] as const,
  description: '【只读】列出可用的 OData 服务绑定类型。',
  inputSchema: compactServiceBindingListTypesSchema,
} as const;

type HandlerServiceBindingListTypesArgs = {
  response_format?: 'xml' | 'json' | 'plain';
};

export async function handleHandlerServiceBindingListTypes(
  context: HandlerContext,
  args: HandlerServiceBindingListTypesArgs,
) {
  return handleListServiceBindingTypes(context, args);
}
