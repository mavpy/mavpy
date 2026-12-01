// Chat widget backend: the visitor's conversation in, the model's answer out as a plain text stream.
// Answers come only from lib/chat-knowledge.ts; no tools. Guards: same-origin, per-IP rate limit
// (CHAT_LIMIT binding, 8 a minute), size limits, and a 502 when the model fails before its first words.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { z } from 'astro/zod';
import { streamText } from 'ai';
import { chatModel, type Provider } from '../../lib/chat-model';
import { knowledge, replyLang } from '../../lib/chat-knowledge';

export const prerender = false;

// The widget sends at most the last MAX_MESSAGES; longer conversations lose their oldest turns.
export const MAX_MESSAGES = 12;
export const MAX_CHARS = 500;

const Body = z.object({
  lang: z.enum(['uk', 'en']),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        // Assistant turns are our own answers echoed back: allow them a longer cap.
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(MAX_MESSAGES)
    .refine(
      (m) => m.at(-1)!.role === 'user' && m.at(-1)!.content.length <= MAX_CHARS,
    ),
});

export const POST: APIRoute = async ({ request, url }) => {
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== url.host)
    return new Response(null, { status: 403 });

  // ponytail: Cloudflare's limit is per location and per minute; a KV/DO daily cap if someone abuses it.
  const ip = request.headers.get('cf-connecting-ip') ?? 'local';
  if (env.CHAT_LIMIT && !(await env.CHAT_LIMIT.limit({ key: ip })).success)
    return new Response(null, { status: 429 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const { lang, messages } = parsed.data;

  // Dev only: compare the two models without changing env (`/api/chat?model=workers`).
  const pick = url.searchParams.get('model');
  const provider =
    import.meta.env.DEV && (pick === 'google' || pick === 'workers')
      ? (pick as Provider)
      : undefined;

  let model;
  try {
    model = chatModel(provider);
  } catch (err) {
    console.error(err);
    return new Response(null, { status: 502 });
  }

  const result = streamText({
    model,
    system: knowledge(lang, replyLang(messages.at(-1)!.content, lang)),
    messages,
    maxOutputTokens: 500,
    temperature: 0.3,
    abortSignal: request.signal,
    timeout: { firstChunkMs: 20_000, totalMs: 45_000 },
    onError: ({ error }) => console.error('chat:', error),
  });

  // Wait for the first words: a model error before any text becomes a 502 the widget can show.
  // Errors after that just end the stream (the text stream carries no error parts).
  const reader = result.textStream.getReader();
  const first = await reader.read().catch(() => ({ done: true as const }));
  if (first.done) return new Response(null, { status: 502 });

  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start: (c) => c.enqueue(enc.encode(first.value)),
    async pull(c) {
      const next = await reader.read().catch(() => ({ done: true as const }));
      if (next.done) c.close();
      else c.enqueue(enc.encode(next.value));
    },
    cancel: () => reader.cancel(),
  });
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
};
