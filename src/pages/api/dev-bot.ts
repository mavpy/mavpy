// @mavpy_dev_bot webhook: `/task <title>` in the dev group adds a card to the Trello Backlog (top).
// Lines after the first become the description. Success = 👍 on the command; the card link arrives
// through the Trello webhook (api/trello.ts) as «🆕 … added». Only the dev group is served.
// Register once: curl https://api.telegram.org/bot$DEV_TG_BOT_TOKEN/setWebhook \
//   -d url=https://<site>/api/dev-bot -d secret_token=$DEV_TG_WEBHOOK_SECRET -d allowed_updates='["message"]'
import type { APIRoute } from 'astro';
import {
  DEV_TG_BOT_TOKEN,
  DEV_TG_CHAT_ID,
  DEV_TG_WEBHOOK_SECRET,
  DEV_TRELLO_KEY,
  DEV_TRELLO_TOKEN,
} from 'astro:env/server';

export const prerender = false;

const BACKLOG = '6b040d99e39dffae2b0e004f'; // «Mavpy website» → Backlog

type Message = {
  message_id: number;
  chat: { id: number };
  from?: { first_name?: string };
  text?: string;
};

// "/task Title\nmore lines" (or /task@mavpy_dev_bot) → { name, desc }; null if not a /task.
export function parseTask(text: string) {
  const m = /^\/task(?:@\w+)?(?:\s+([\s\S]*))?$/i.exec(text.trim());
  if (!m) return null;
  const [name = '', ...rest] = (m[1] ?? '').split('\n');
  return { name: name.trim(), desc: rest.join('\n').trim() };
}

const tg = (method: string, body: object) =>
  fetch(`https://api.telegram.org/bot${DEV_TG_BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

export const POST: APIRoute = async ({ request }) => {
  // Fail closed: no secret configured = nobody gets in.
  if (
    !DEV_TG_WEBHOOK_SECRET ||
    request.headers.get('x-telegram-bot-api-secret-token') !==
      DEV_TG_WEBHOOK_SECRET
  )
    return new Response(null, { status: 401 });

  const { message } = (await request.json()) as { message?: Message };
  const task = message?.text ? parseTask(message.text) : null;
  if (!message || !task || String(message.chat.id) !== DEV_TG_CHAT_ID)
    return new Response(null, { status: 200 });

  const reply = (text: string) =>
    tg('sendMessage', {
      chat_id: message.chat.id,
      text,
      reply_parameters: { message_id: message.message_id },
    });
  // Always 200 from here on, or Telegram keeps retrying the update.
  try {
    if (!task.name) {
      await reply('Usage: /task Title\n(optional description on the next lines)');
    } else {
      const from = `From Telegram: ${message.from?.first_name ?? '?'}`;
      const res = await fetch(
        `https://api.trello.com/1/cards?key=${DEV_TRELLO_KEY}&token=${DEV_TRELLO_TOKEN}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            idList: BACKLOG,
            pos: 'top',
            name: task.name,
            desc: task.desc ? `${task.desc}\n\n${from}` : from,
          }),
        },
      );
      if (!res.ok) throw new Error(`Trello ${res.status}`);
      await tg('setMessageReaction', {
        chat_id: message.chat.id,
        message_id: message.message_id,
        reaction: [{ type: 'emoji', emoji: '👍' }],
      });
    }
  } catch (e) {
    await reply(`Couldn't add the card: ${(e as Error).message}`).catch(() => {});
  }
  return new Response(null, { status: 200 });
};
