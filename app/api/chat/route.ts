import OpenAI from 'openai';

import { ChatRequestBody } from '@/lib/types';
import { jsonError, normalizeMessages, safeText } from '@/lib/utils';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: ChatRequestBody;

  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return jsonError('Body JSON tidak valid.', 400);
  }

  const messages = normalizeMessages(body.messages);
  const temperature = typeof body.temperature === 'number' ? body.temperature : 0.7;
  const model = safeText(process.env.OPENAI_MODEL) || 'gpt-5.4';
  const apiKey = safeText(process.env.OPENAI_API_KEY);

  if (!apiKey) return jsonError('OPENAI_API_KEY belum diatur di server.', 500);
  if (messages.length === 0) return jsonError('Pesan chat kosong.', 400);

  try {
    const client = new OpenAI({ apiKey });

    const response = await client.responses.create({
      model,
      input: messages.map((message) => ({
        role: message.role,
        content: message.content
      })),
      temperature
    });

    return Response.json({
      text: response.output_text || 'Tidak ada teks yang dikembalikan oleh OpenAI.',
      model
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Terjadi kesalahan saat menghubungi OpenAI.';
    return jsonError(message, 500);
  }
}
