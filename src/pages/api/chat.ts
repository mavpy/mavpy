// Chat widget backend: the visitor's conversation in, the model's answer out as a plain text stream.
// Answers come only from lib/chat-knowledge.ts; no tools. Guards: same-origin, per-IP rate limit
// (CHAT_LIMIT binding, 8 a minute), size limits, and a 502 when the model fails before its first words.
// suggestedPlan (v3.18.2): when the answer recommends one package, the model ends it with
// [[plan:<goal>]]; that marker is held back from the stream and sent as the last bytes after
// PLAN_SEP, so «Book a call» in the widget can preselect the package.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { z } from 'astro/zod';
import { streamText } from 'ai';
import { chatModel } from '../../lib/chat-model';
import { t } from '../../i18n/utils';
import {
  MAX_CHARS,
  Messages,
  knowledge,
  replyLang,
} from '../../lib/chat-knowledge';

export const prerender = false;

// ASCII record separator: never in the model's text. Chat.astro splits on the same character.
const PLAN_SEP = '\u001e';
const MARKER = /\[\[plan:(\w+)\]\]/;

/** The suggestedPlan rule, only for the site chat (the bot and the call brief don't get it). */
const planRule = (plans: { kind: string; title: string; goal: string }[]) =>
  `\n\nPACKAGE TAG: when your reply recommends exactly one package, end it with the tag [[plan:GOAL]] on its own, where GOAL is that package's code: ${plans.map((p) => `${p.goal} = ${p.kind} («${p.title}»)`).join('; ')}. Otherwise add no tag. Never mention the tag.`;

const Body = z.object({
  lang: z.enum(['uk', 'en']),
  // The last turn is the visitor's new question.
  messages: Messages.refine(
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

  let model;
  try {
    model = chatModel();
  } catch (err) {
    console.error(err);
    return new Response(null, { status: 502 });
  }

  const result = streamText({
    model,
    system:
      knowledge(lang, replyLang(messages.at(-1)!.content, lang)) +
      planRule(t(lang).pricing.plans),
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

  // Text from «[[» on (or a trailing «[») is held until the end, so the marker never shows.
  const goals = new Set(t(lang).pricing.plans.map((p) => p.goal));
  let held = '';
  const release = (text: string) => {
    held += text;
    const i = held.indexOf('[[');
    const cut = i >= 0 ? i : held.endsWith('[') ? held.length - 1 : held.length;
    const out = held.slice(0, cut);
    held = held.slice(cut);
    return out;
  };
  const finish = () => {
    const goal = held.match(MARKER)?.[1];
    const rest = held.replace(MARKER, '').trimEnd();
    return rest + (goal && goals.has(goal) ? PLAN_SEP + goal : '');
  };

  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start: (c) => c.enqueue(enc.encode(release(first.value))),
    async pull(c) {
      const next = await reader.read().catch(() => ({ done: true as const }));
      if (next.done) {
        c.enqueue(enc.encode(finish()));
        c.close();
      } else c.enqueue(enc.encode(release(next.value)));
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
