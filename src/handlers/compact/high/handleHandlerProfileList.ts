import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleRuntimeListProfilerTraceFiles } from '../../system/readonly/handleRuntimeListProfilerTraceFiles';
import { compactProfileListSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerProfileList',
  available_in: ['onprem'] as const,
  description: '【只读】列出性能分析跟踪文件列表。',
  inputSchema: compactProfileListSchema,
} as const;

export async function handleHandlerProfileList(context: HandlerContext) {
  return handleRuntimeListProfilerTraceFiles(context);
}
