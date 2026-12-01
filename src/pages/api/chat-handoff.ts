// «Continue in Telegram» from the site chat (v3.18.2). The widget beacons its chat here on the click;
// we save the summary keyed by the chat's session id, so the bot's /start chat_<id> picks it up.
// Best effort: the visitor is already on their way to Telegram, so it answers 204 whatever happens.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { z } from 'astro/zod';
import { Messages } from '../../lib/chat-knowledge';
import { summarizeChat } from '../../lib/chat-model';
import { isChatSession, saveChatLead, updateLead } from '../../lib/leads';

export const prerender = false;

const Body = z.object({
  sid: z.string().refine(isChatSession),
  lang: z.enum(['uk', 'en']),
  messages: Messages,
});

export const POST: APIRoute = async ({ request, url }) => {
  const done = new Response(null, { status: 204 });
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== url.host)
    return new Response(null, { status: 403 });

  const ip = request.headers.get('cf-connecting-ip') ?? 'local';
  if (
    env.CHAT_LIMIT &&
    !(await env.CHAT_LIMIT.limit({ key: `handoff:${ip}` })).success
  )
    return done;

  // sendBeacon posts text/plain, so the JSON is parsed by hand.
  const parsed = Body.safeParse(
    await request
      .text()
      .then(JSON.parse)
      .catch(() => null),
  );
  if (!parsed.success) return done;
  const { sid, lang, messages } = parsed.data;
  try {
    // Saved at once with their questions as typed: they may tap Start in Telegram before the AI
    // summary is ready (a few seconds), and the bot reads whatever Chat holds by then.
    const asked = messages
      .filter((m) => m.role === 'user')
      .map((m) => m.content)
      .join(' | ')
      .slice(0, 1000);
    const id = await saveChatLead(sid, lang, `Asked: ${asked}`);
    const summary = await summarizeChat(messages);
    if (summary) await updateLead(id, { Chat: summary });
  } catch (err) {
    console.error('chat handoff failed:', err);
  }
  return done;
};
