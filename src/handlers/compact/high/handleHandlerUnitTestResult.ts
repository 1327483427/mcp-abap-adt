import type { HandlerContext } from '../../../lib/handlers/interfaces';
import { handleGetUnitTestResult } from '../../unit_test/high/handleGetUnitTestResult';
import { compactUnitTestResultSchema } from './compactSchemas';

export const TOOL_DEFINITION = {
  name: 'HandlerUnitTestResult',
  available_in: ['onprem', 'cloud'] as const,
  description: '获取单元测试的执行结果。',
  inputSchema: compactUnitTestResultSchema,
} as const;

type HandlerUnitTestResultArgs = {
  run_id: string;
  with_navigation_uris?: boolean;
  format?: 'abapunit' | 'junit';
};

export async function handleHandlerUnitTestResult(
  context: HandlerContext,
  args: HandlerUnitTestResultArgs,
) {
  return handleGetUnitTestResult(context, args);
}
