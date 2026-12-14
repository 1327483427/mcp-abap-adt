import { createHash } from 'node:crypto';
import { createAdtClient } from '../../../lib/clients';
import type { HandlerContext } from '../../../lib/handlers/interfaces';
import {
  type AxiosResponse,
  return_error,
  return_response,
} from '../../../lib/utils';

export const TOOL_DEFINITION = {
  name: 'ReadProgram',
  available_in: ['onprem', 'legacy'] as const,
  description:
    '【只读】通过 ADT API 读取 ABAP 程序的源代码和元数据。 For large source use output_mode=chunks. Read chunk_index 0 through chunk_count-1 and verify the same source_sha256 before joining source_code. Never infer missing source from truncated inline output.',
  inputSchema: {
    type: 'object',
    properties: {
      output_mode: {
        type: 'string',
        enum: ['inline', 'chunks'],
        description:
          'Use chunks for complete large source reads. Default: inline.',
        default: 'inline',
      },
      chunk_index: {
        type: 'integer',
        minimum: 0,
        description: 'Zero-based source chunk index. Default: 0.',
        default: 0,
      },
      chunk_size: {
        type: 'integer',
        minimum: 2,
        maximum: 4000,
        description:
          'Maximum UTF-16 units per chunk. A JSON byte limit can reduce it. Default: 4000.',
        default: 4000,
      },
      program_name: {
        type: 'string',
        description: 'Program name (e.g., Z_MY_PROGRAM).',
      },
      version: {
        type: 'string',
        enum: ['active', 'inactive'],
        description: 'Version to read: "active" (default) or "inactive".',
        default: 'active',
      },
    },
    required: ['program_name'],
  },
} as const;

export async function handleReadProgram(
  context: HandlerContext,
  args: {
    program_name: string;
    version?: 'active' | 'inactive';
    output_mode?: 'inline' | 'chunks';
    chunk_index?: number;
    chunk_size?: number;
  },
) {
  const { connection, logger } = context;
  try {
    const {
      program_name,
      version = 'active',
      output_mode = 'inline',
      chunk_index = 0,
      chunk_size = 4000,
    } = args;
    if (output_mode !== 'inline' && output_mode !== 'chunks')
      return return_error(new Error('output_mode must be inline or chunks'));
    if (
      output_mode === 'chunks' &&
      (!Number.isSafeInteger(chunk_index) ||
        chunk_index < 0 ||
        !Number.isSafeInteger(chunk_size) ||
        chunk_size < 2 ||
        chunk_size > 4000)
    )
      return return_error(new Error('Invalid chunk_index or chunk_size'));
    if (!program_name)
      return return_error(new Error('program_name is required'));

    const client = createAdtClient(connection, logger);
    const programName = program_name.toUpperCase();
    const obj = client.getProgram();

    let source_code: string | null = null;
    try {
      const readResult = await obj.read(
        { programName },
        version as 'active' | 'inactive',
      );
      if (readResult?.readResult?.data) {
        source_code =
          typeof readResult.readResult.data === 'string'
            ? readResult.readResult.data
            : safeStringify(readResult.readResult.data);
      }
    } catch (e: any) {
      logger?.warn(`Could not read source for ${programName}: ${e?.message}`);
    }

    let metadata: string | null = null;
    try {
      const metaResult = await obj.readMetadata({ programName });
      if (metaResult?.metadataResult?.data) {
        metadata =
          typeof metaResult.metadataResult.data === 'string'
            ? metaResult.metadataResult.data
            : safeStringify(metaResult.metadataResult.data);
      }
    } catch (e: any) {
      logger?.warn(`Could not read metadata for ${programName}: ${e?.message}`);
    }

    if (output_mode === 'chunks') {
      if (source_code === null)
        return return_error(new Error('Source code is not available'));
      const chunks = splitSource(source_code, chunk_size);
      const chunk = chunks[chunk_index];
      if (!chunk)
        return return_error(new Error('chunk_index is outside the source'));
      const data = JSON.stringify({
        success: true,
        program_name: programName,
        version,
        output_mode,
        source_size_chars: source_code.length,
        source_size_bytes: Buffer.byteLength(source_code, 'utf8'),
        source_sha256: createHash('sha256')
          .update(source_code, 'utf8')
          .digest('hex'),
        chunk_index,
        chunk_size,
        chunk_count: chunks.length,
        chunk_start: chunk.start,
        chunk_end: chunk.end,
        source_code: chunk.text,
      });
      // Pi's direct MCP result has a 20 KiB model-facing text limit.
      if (Buffer.byteLength(data, 'utf8') >= 20 * 1024)
        return return_error(new Error('Chunk response exceeds its byte limit'));
      return return_response({ data } as AxiosResponse);
    }

    return return_response({
      data: JSON.stringify(
        {
          success: true,
          program_name: programName,
          version,
          source_code,
          metadata,
        },
        null,
        2,
      ),
    } as AxiosResponse);
  } catch (error: any) {
    return return_error(error);
  }
}

function safeStringify(data: unknown): string {
  try {
    return JSON.stringify(data);
  } catch {
    return String(data);
  }
}

// Bound escaped JSON bytes as well as characters. Keep surrogate pairs together.
function splitSource(source: string, maxChars: number) {
  const chunks: Array<{ start: number; end: number; text: string }> = [];
  let text = '';
  let start = 0;
  let escapedBytes = 0;
  for (const point of source) {
    const cost = Buffer.byteLength(JSON.stringify(point), 'utf8') - 2;
    if (
      text &&
      (text.length + point.length > maxChars || escapedBytes + cost > 16_000)
    ) {
      chunks.push({ start, end: start + text.length, text });
      start += text.length;
      text = '';
      escapedBytes = 0;
    }
    text += point;
    escapedBytes += cost;
  }
  chunks.push({ start, end: start + text.length, text });
  return chunks;
}
