import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleValidateServiceBinding } from '../../service_binding/high/handleValidateServiceBinding';
import { compactServiceBindingValidateSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerServiceBindingValidate',
  available_in: ['onprem', 'cloud'] as const,
  description: '验证 OData 服务绑定的配置是否合法。',
  inputSchema: compactServiceBindingValidateSchema,
} as const;

type HandlerServiceBindingValidateArgs = {
  service_binding_name: string;
  service_definition_name: string;
  service_binding_version?: string;
  package_name?: string;
  description?: string;
};

export async function handleHandlerServiceBindingValidate(
  context: HandlerContext,
  args: HandlerServiceBindingValidateArgs,
) {
  return handleValidateServiceBinding(context, args);
}
