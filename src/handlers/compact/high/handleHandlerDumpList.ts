import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleRuntimeListDumps } from '../../system/readonly/handleRuntimeListDumps';
import { compactDumpListSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerDumpList',
  available_in: ['onprem'] as const,
  description: '【只读】列出 SAP 系统中的 ABAP 转储列表。',
  inputSchema: compactDumpListSchema,
} as const;

type HandlerDumpListArgs = {
  user?: string;
  inlinecount?: 'allpages' | 'none';
  top?: number;
  skip?: number;
  orderby?: string;
};

export async function handleHandlerDumpList(
  context: HandlerContext,
  args: HandlerDumpListArgs,
) {
  return handleRuntimeListDumps(context, args);
}
