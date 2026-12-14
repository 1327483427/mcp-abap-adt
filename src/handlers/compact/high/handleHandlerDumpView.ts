import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleRuntimeGetDumpById } from '../../system/readonly/handleRuntimeGetDumpById';
import { compactDumpViewSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerDumpView',
  available_in: ['onprem'] as const,
  description: '【只读】查看 ABAP 转储的详细信息。',
  inputSchema: compactDumpViewSchema,
} as const;

type HandlerDumpViewArgs = {
  dump_id: string;
  view?: 'default' | 'summary' | 'formatted';
};

export async function handleHandlerDumpView(
  context: HandlerContext,
  args: HandlerDumpViewArgs,
) {
  return handleRuntimeGetDumpById(context, args);
}
