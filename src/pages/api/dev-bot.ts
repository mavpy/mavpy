// @mavpy_dev_bot webhook: `/task <title>` in the dev group adds a card to the Trello Backlog (top).
// `#label` / `@member` (first name or Trello username) anywhere on the first line set labels and
// members; an unknown one gets a reply and no card. Lines after the first become the description.
// An image (photo with /task as its caption, or /task replying to a photo) becomes the card cover. Success = 👍 on the command (api/trello.ts skips
// «🆕 added» for cards made with our key). Only the dev group is served.
// Register once: curl https://api.telegram.org/bot$DEV_TG_BOT_TOKEN/setWebhook \
//   -d url=https://<site>/api/dev-bot -d secret_token=$DEV_TG_WEBHOOK_SECRET -d allowed_updates='["message"]'
import type { APIRoute } from 'astro';
import {
  DEV_TG_BOT_TOKEN,
  DEV_TG_CHAT_ID,
  DEV_TG_WEBHOOK_SECRET,
  TRELLO_KEY,
  TRELLO_TOKEN,
} from 'astro:env/server';

export const prerender = false;

const BOARD = '6b040d850da6e246efd0abee'; // «Mavpy website»
const BACKLOG = '6b040d99e39dffae2b0e004f'; // its Backlog list

type Message = {
  message_id: number;
  chat: { id: number };
  from?: { first_name?: string };
  text?: string;
  caption?: string; // a photo's text: "/task …" as a caption
  photo?: { file_id: string }[]; // sizes, smallest first
  document?: { file_id: string; mime_type?: string }; // an image sent as a file
  reply_to_message?: Message;
};

// Largest photo, or an image sent as a file.
const imageOf = (m?: Message) =>
  m?.photo?.at(-1)?.file_id ??
  (m?.document?.mime_type?.startsWith('image/')
    ? m.document.file_id
    : undefined);

// "/task Title #bug @serhii\nmore lines" (or /task@mavpy_dev_bot) → { name, desc, labels, members };
// null if not a /task. Tags are lowercased and stripped from the name.
export function parseTask(text: string) {
  const m = /^\/task(?:@\w+)?(?:\s+([\s\S]*))?$/i.exec(text.trim());
  if (!m) return null;
  const [first = '', ...rest] = (m[1] ?? '').split('\n');
  const labels: string[] = [];
  const members: string[] = [];
  const name = first
    .replace(/(^|\s)([#@])([\p{L}\d_-]+)/gu, (_, space, sigil, tag: string) => {
      (sigil === '#' ? labels : members).push(tag.toLowerCase());
      return space;
    })
    .replace(/\s+/g, ' ')
    .trim();
  return { name, desc: rest.join('\n').trim(), labels, members };
}

type Label = { id: string; name: string };
type Member = { id: string; fullName: string; username: string };

// Tag names → board ids, looked up live so new labels work without a deploy. Board GETs only if tagged.
async function resolveTags(labels: string[], members: string[]) {
  if (!labels.length && !members.length)
    return { idLabels: [], idMembers: [], unknown: [], hint: '' };
  const get = async <T>(what: string): Promise<T> => {
    const res = await fetch(
      `https://api.trello.com/1/boards/${BOARD}/${what}?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`,
    );
    if (!res.ok) throw new Error(`Trello ${res.status}`);
    return res.json() as Promise<T>;
  };
  const [boardLabels, boardMembers] = await Promise.all([
    get<Label[]>('labels'),
    get<Member[]>('members'),
  ]);
  const first = (m: Member) => m.fullName.split(' ')[0].toLowerCase();
  const unknown: string[] = [];
  const pick = <T extends { id: string }>(
    tags: string[],
    sigil: string,
    match: (x: T, t: string) => boolean,
    all: T[],
  ) =>
    tags.flatMap((t) => {
      const hit = all.find((x) => match(x, t));
      if (!hit) unknown.push(sigil + t);
      return hit ? [hit.id] : [];
    });
  const idLabels = pick(
    labels,
    '#',
    (l, t) => l.name.toLowerCase() === t,
    boardLabels,
  );
  const idMembers = pick(
    members,
    '@',
    (m, t) => first(m) === t || m.username.toLowerCase() === t,
    boardMembers,
  );
  const hint = `Labels: ${boardLabels
    .map((l) => l.name)
    .filter((n) => !n.includes(' '))
    .join(
      ', ',
    )}\nMembers: ${boardMembers.map((m) => '@' + first(m)).join(', ')}`;
  return { idLabels, idMembers, unknown, hint };
}

const tg = (method: string, body: object) =>
  fetch(`https://api.telegram.org/bot${DEV_TG_BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

// Telegram file → Trello attachment, shown as the card cover.
async function attach(cardId: string, fileId: string) {
  const info = (await (await tg('getFile', { file_id: fileId })).json()) as {
    result?: { file_path: string };
  };
  if (!info.result) throw new Error('Telegram getFile failed');
  const path = info.result.file_path;
  const file = await fetch(
    `https://api.telegram.org/file/bot${DEV_TG_BOT_TOKEN}/${path}`,
  );
  if (!file.ok) throw new Error(`Telegram file ${file.status}`);
  const form = new FormData();
  form.append('file', await file.blob(), path.split('/').pop());
  form.append('setCover', 'true');
  const res = await fetch(
    `https://api.trello.com/1/cards/${cardId}/attachments?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`,
    { method: 'POST', body: form },
  );
  if (!res.ok) throw new Error(`Trello ${res.status}`);
}

export const POST: APIRoute = async ({ request }) => {
  // Fail closed: no secret configured = nobody gets in.
  if (
    !DEV_TG_WEBHOOK_SECRET ||
    request.headers.get('x-telegram-bot-api-secret-token') !==
      DEV_TG_WEBHOOK_SECRET
  )
    return new Response(null, { status: 401 });

  const { message } = (await request.json()) as { message?: Message };
  const text = message?.text ?? message?.caption;
  const task = text ? parseTask(text) : null;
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
      await reply(
        'Usage: /task Title #label @member\n(optional description on the next lines)',
      );
    } else {
      const tags = await resolveTags(task.labels, task.members);
      if (tags.unknown.length) {
        await reply(
          `Unknown: ${tags.unknown.join(' ')}. No card added.\n${tags.hint}`,
        );
        return new Response(null, { status: 200 });
      }
      const from = `From Telegram: ${message.from?.first_name ?? '?'}`;
      const res = await fetch(
        `https://api.trello.com/1/cards?key=${TRELLO_KEY}&token=${TRELLO_TOKEN}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            idList: BACKLOG,
            pos: 'top',
            name: task.name,
            desc: task.desc ? `${task.desc}\n\n${from}` : from,
            idLabels: tags.idLabels.join(','),
            idMembers: tags.idMembers.join(','),
          }),
        },
      );
      if (!res.ok) throw new Error(`Trello ${res.status}`);
      // A photo with /task as its caption, or /task sent as a reply to a photo.
      const image = imageOf(message) ?? imageOf(message.reply_to_message);
      if (image) {
        const card = (await res.json()) as { id: string };
        await attach(card.id, image).catch((e: Error) =>
          reply(`Card added, but the image failed: ${e.message}`),
        );
      }
      await tg('setMessageReaction', {
        chat_id: message.chat.id,
        message_id: message.message_id,
        reaction: [{ type: 'emoji', emoji: '👍' }],
      });
    }
  } catch (e) {
    await reply(`Couldn't add the card: ${(e as Error).message}`).catch(
      () => {},
    );
  }
  return new Response(null, { status: 200 });
};
