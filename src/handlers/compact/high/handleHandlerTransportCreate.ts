import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleCreateTransport } from '../../transport/high/handleCreateTransport';
import { compactTransportCreateSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerTransportCreate',
  available_in: ['onprem', 'cloud'] as const,
  description: '创建传输请求。',
  inputSchema: compactTransportCreateSchema,
} as const;

type HandlerTransportCreateArgs = {
  transport_type?: 'workbench' | 'customizing';
  description: string;
  target_system?: string;
  owner?: string;
};

export async function handleHandlerTransportCreate(
  context: HandlerContext,
  args: HandlerTransportCreateArgs,
) {
  return handleCreateTransport(context, args);
}
