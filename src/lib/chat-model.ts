// The model behind the chat (/api/chat), the only file that knows the provider. Gemini Flash-Lite:
// the full Flash models answered 503 «high demand» on the free tier (2026-12-01); Lite is fast and
// writes natural Ukrainian. Workers AI was tried as an alternative and dropped (Nikita, 2026-12-01).
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { GOOGLE_GENERATIVE_AI_API_KEY } from 'astro:env/server';

export function chatModel() {
  if (!GOOGLE_GENERATIVE_AI_API_KEY) throw new Error('chat: no Gemini key');
  return createGoogleGenerativeAI({ apiKey: GOOGLE_GENERATIVE_AI_API_KEY })(
    'gemini-3.5-flash-lite',
  );
}
