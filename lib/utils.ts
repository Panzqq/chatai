import { ChatMessage } from '@/lib/types';

export function safeText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function normalizeMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];

  return input
    .map((item) => {
      const role = typeof item === 'object' && item !== null ? (item as ChatMessage).role : undefined;
      const content = typeof item === 'object' && item !== null ? (item as ChatMessage).content : undefined;

      if ((role === 'system' || role === 'user' || role === 'assistant') && typeof content === 'string' && content.trim()) {
        return { role, content: content.trim() } satisfies ChatMessage;
      }

      return null;
    })
    .filter((item): item is ChatMessage => item !== null);
}

export function jsonError(message: string, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json'
    }
  });
}
