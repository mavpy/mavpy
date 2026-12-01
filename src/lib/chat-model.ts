// The only file that knows which model answers the chat (/api/chat). Two are wired up so they can be
// compared (Nikita, 2026-12-01): Gemini Flash (default, best Ukrainian) and Workers AI (no key, runs on
// Cloudflare, nothing used for training). CHAT_PROVIDER picks one; in dev `?model=` overrides it.
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createWorkersAI } from 'workers-ai-provider';
import { env } from 'cloudflare:workers';
import { CHAT_PROVIDER, GOOGLE_GENERATIVE_AI_API_KEY } from 'astro:env/server';

export type Provider = typeof CHAT_PROVIDER;

const ids = {
  // Full Flash models answered 503 "high demand" on the free tier (2026-12-01); Lite is fast and fluent.
  google: 'gemini-3.5-flash-lite',
  // The most multilingual Workers AI model; '@cf/meta/llama-3.3-70b-instruct-fp8-fast' is the other candidate.
  workers: '@cf/google/gemma-3-12b-it',
} as const;

export function chatModel(provider: Provider = CHAT_PROVIDER) {
  if (provider === 'workers') {
    if (!env.AI) throw new Error('chat: no AI binding');
    return createWorkersAI({ binding: env.AI })(ids.workers);
  }
  if (!GOOGLE_GENERATIVE_AI_API_KEY) throw new Error('chat: no Gemini key');
  return createGoogleGenerativeAI({ apiKey: GOOGLE_GENERATIVE_AI_API_KEY })(
    ids.google,
  );
}
