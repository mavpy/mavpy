// Trello board webhook → the Nikita + Serhii dev group via @mavpy_dev_bot (not the studio leads bot).
// Posts card comments, new cards, moves between lists and due-date changes; everything else is ignored.
// Register once (key/token from trello.com/power-ups/admin, board «Mavpy website»):
// curl -X POST "https://api.trello.com/1/webhooks?key=$KEY&token=$TOKEN" \
//   -d idModel=6b040d850da6e246efd0abee -d callbackURL=https://<site>/api/trello
import type { APIRoute } from 'astro';
import {
  DEV_TG_BOT_TOKEN,
  DEV_TG_CHAT_ID,
  TRELLO_SECRET,
} from 'astro:env/server';
import { esc } from '../../lib/leads';

export const prerender = false;

type Action = {
  type: string;
  appCreator?: { id: string } | null; // set when made with an API key, null from the Trello UI
  memberCreator?: { fullName?: string };
  data: {
    card?: { name: string; shortLink: string; due?: string | null };
    list?: { name: string };
    listBefore?: { name: string };
    listAfter?: { name: string };
    old?: Record<string, unknown>;
    text?: string;
  };
};

// Trello checks the URL with a HEAD when the webhook is created.
export const HEAD: APIRoute = () => new Response(null, { status: 200 });

// X-Trello-Webhook = base64(HMAC-SHA1(app secret, raw body + callback URL)).
async function signed(body: string, url: string, header: string | null) {
  if (!TRELLO_SECRET || !header) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(TRELLO_SECRET),
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  );
  const mac = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(body + url),
  );
  return btoa(String.fromCharCode(...new Uint8Array(mac))) === header;
}

const kyiv = (iso: string) =>
  new Date(iso).toLocaleString('uk-UA', {
    timeZone: 'Europe/Kyiv',
    dateStyle: 'short',
    timeStyle: 'short',
  });

// Board lists → emoji; an unknown (renamed/new) list is still bold, just without one.
const LISTS: Record<string, string> = {
  Backlog: '🗂',
  'To do': '📋',
  'In progress': '🛠',
  'In review': '👀',
  Done: '✅',
};
const list = (n = '?') => `${LISTS[n] ? LISTS[n] + ' ' : ''}<b>${esc(n)}</b>`;

// Telegram HTML: every value from Trello goes through esc().
export function message({ type, appCreator, memberCreator, data }: Action) {
  const { card } = data;
  if (!card) return null;
  const who = `<i>${esc(memberCreator?.fullName ?? 'Someone')}</i>`;
  const name = `<a href="${esc(`https://trello.com/c/${card.shortLink}`)}">${esc(card.name)}</a>`;
  if (type === 'commentCard')
    // Slice before escaping so an entity is never cut in half.
    return `💬 ${who} on ${name} (${list(data.list?.name)})\n<blockquote>${esc((data.text ?? '').slice(0, 500))}</blockquote>`;
  // Cards made with our key are already known to the group: /task gets 👍, merge cards echo «🟣 Merged».
  if (type === 'createCard' && !appCreator)
    return `🆕 ${who} added ${name} to ${list(data.list?.name)}`;
  if (type === 'updateCard' && data.listAfter)
    return `${data.listAfter.name === 'Done' ? '🎉' : '➡️'} ${who} moved\n${name}:\n${list(data.listBefore?.name)} → ${list(data.listAfter.name)}`;
  if (type === 'updateCard' && data.old && 'due' in data.old)
    return `📅 ${who} due ${name}: <b>${card.due ? kyiv(card.due) : 'removed'}</b>`;
  return null; // reorders within a list, labels, members, etc.
}

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();
  // Fail closed: the endpoint is public, only Trello's signed calls get through.
  if (
    !(await signed(body, request.url, request.headers.get('x-trello-webhook')))
  )
    return new Response(null, { status: 401 });

  const text = message((JSON.parse(body) as { action: Action }).action);
  // Always 200 for signed calls, or Trello retries and eventually disables the webhook.
  if (text && DEV_TG_BOT_TOKEN && DEV_TG_CHAT_ID)
    await fetch(`https://api.telegram.org/bot${DEV_TG_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: DEV_TG_CHAT_ID,
        text,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
    }).catch(() => {});
  return new Response(null, { status: 200 });
};
