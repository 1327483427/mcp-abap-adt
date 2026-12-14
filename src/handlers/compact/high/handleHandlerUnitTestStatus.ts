import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleGetUnitTestStatus } from '../../unit_test/high/handleGetUnitTestStatus';
import { compactUnitTestStatusSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerUnitTestStatus',
  available_in: ['onprem', 'cloud'] as const,
  description: '获取单元测试的执行状态。',
  inputSchema: compactUnitTestStatusSchema,
} as const;

type HandlerUnitTestStatusArgs = {
  run_id: string;
  with_long_polling?: boolean;
};

export async function handleHandlerUnitTestStatus(
  context: HandlerContext,
  args: HandlerUnitTestStatusArgs,
) {
  return handleGetUnitTestStatus(context, args);
}
