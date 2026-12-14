import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleRuntimeGetProfilerTraceData } from '../../system/readonly/handleRuntimeGetProfilerTraceData';
import { compactProfileViewSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerProfileView',
  available_in: ['onprem'] as const,
  description: '【只读】查看性能分析跟踪文件的详细数据。',
  inputSchema: compactProfileViewSchema,
} as const;

type HandlerProfileViewArgs = {
  trace_id_or_uri: string;
  view: 'hitlist' | 'statements' | 'db_accesses';
  with_system_events?: boolean;
  id?: number;
  with_details?: boolean;
  auto_drill_down_threshold?: number;
};

export async function handleHandlerProfileView(
  context: HandlerContext,
  args: HandlerProfileViewArgs,
) {
  return handleRuntimeGetProfilerTraceData(context, args);
}
