import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleValidateObject } from '../../common/low/handleValidateObject';
import { toLowObjectType } from './compactLifecycleUtils';
import type { CompactObjectType } from './compactObjectTypes';
import { compactValidateSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerValidate',
  available_in: ['onprem', 'cloud'] as const,
  description:
    '验证对象创建前的合法性。必需参数 object_type：CLASS、PROGRAM、INTERFACE、FUNCTION_GROUP、FUNCTION_MODULE、TABLE、STRUCTURE、VIEW、DOMAIN、DATA_ELEMENT、PACKAGE、METADATA_EXTENSION 等。',
  inputSchema: compactValidateSchema,
} as const;

type HandlerValidateArgs = {
  object_type: CompactObjectType;
  object_name: string;
  package_name?: string;
  description?: string;
  behavior_definition?: string;
  root_entity?: string;
  implementation_type?: string;
  session_id?: string;
  session_state?: {
    cookies?: string;
    csrf_token?: string;
    cookie_store?: Record<string, string>;
  };
};

export async function handleHandlerValidate(
  context: HandlerContext,
  args: HandlerValidateArgs,
) {
  const lowType = toLowObjectType(args.object_type);
  if (!lowType) {
    throw new Error(
      `Validate is not supported for object_type: ${args.object_type}`,
    );
  }

  return handleValidateObject(context, {
    object_name: args.object_name,
    object_type: lowType,
    package_name: args.package_name,
    description: args.description,
    behavior_definition: args.behavior_definition,
    root_entity: args.root_entity,
    implementation_type: args.implementation_type,
    session_id: args.session_id,
    session_state: args.session_state,
  });
}
