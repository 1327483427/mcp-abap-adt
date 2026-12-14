import { createHash } from 'node:crypto';
import { handleReadProgram } from '../../handlers/program/readonly/handleReadProgram';
import { createAdtClient } from '../../lib/clients';
import type { HandlerContext } from '../../lib/handlers/interfaces';

jest.mock('../../lib/clients', () => ({ createAdtClient: jest.fn() }));

const read = jest.fn();
const context = { connection: {} } as HandlerContext;

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(createAdtClient).mockReturnValue({
    getProgram: () => ({
      read,
      readMetadata: async () => ({ metadataResult: { data: '<metadata/>' } }),
    }),
  } as unknown as ReturnType<typeof createAdtClient>);
});

it('reassembles escaped Unicode source without truncation or split surrogate pairs', async () => {
  const source = '  WRITE "中文😀".\r\n\t\\\u0000'.repeat(900);
  read.mockResolvedValue({ readResult: { data: source } });
  let joined = '';
  let count = 1;
  for (let index = 0; index < count; index++) {
    const result = await handleReadProgram(context, {
      program_name: 'zlarge',
      output_mode: 'chunks',
      chunk_index: index,
    });
    expect(result.isError).toBe(false);
    const text = result.content[0].text;
    expect(Buffer.byteLength(text, 'utf8')).toBeLessThan(20 * 1024);
    const chunk = JSON.parse(text);
    count = chunk.chunk_count;
    expect(chunk.source_sha256).toBe(
      createHash('sha256').update(source).digest('hex'),
    );
    expect(chunk.chunk_start).toBe(joined.length);
    expect(chunk.source_code).toBe(
      source.slice(chunk.chunk_start, chunk.chunk_end),
    );
    expect(Buffer.from(chunk.source_code, 'utf8').toString('utf8')).toBe(
      chunk.source_code,
    );
    joined += chunk.source_code;
  }
  expect(count).toBeGreaterThan(1);
  expect(joined).toBe(source);
});

it('rejects an out-of-range chunk instead of returning incomplete source', async () => {
  read.mockResolvedValue({ readResult: { data: 'REPORT zsmall.' } });
  const result = await handleReadProgram(context, {
    program_name: 'zsmall',
    output_mode: 'chunks',
    chunk_index: 999,
  });
  expect(result.isError).toBe(true);
  expect(result.content[0].text).toContain('outside the source');
});

it('rejects invalid chunk sizes before reading SAP', async () => {
  const result = await handleReadProgram(context, {
    program_name: 'zsmall',
    output_mode: 'chunks',
    chunk_size: 1,
  });
  expect(result.isError).toBe(true);
  expect(read).not.toHaveBeenCalled();
});
