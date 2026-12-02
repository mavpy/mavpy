// Lead delivery: Airtable (the record) and Telegram (the ping), sent in parallel.
// To add a channel (email, CRM), add one more function to `channels`.
import {
  AIRTABLE_BASE_ID,
  AIRTABLE_TABLE,
  AIRTABLE_TOKEN,
  TELEGRAM_BOT_TOKEN,
  TELEGRAM_BOT_USERNAME,
  TELEGRAM_CHAT_ID,
} from 'astro:env/server';

export type Lead = {
  name: string;
  /** E.164, e.g. +380671234567. */
  phone: string;
  /** No longer asked by the form (v3.18.2); kept for older callers. */
  email?: string;
  locale: string;
  /** When to call, readable, with the time they asked (Kyiv). */
  callTime?: string;
  /** The hero banana game's bonus, e.g. "banana -5%". */
  bonus?: string;
  /** The pricing plan the visitor picked (English name). */
  plan?: string;
  /** The price they saw for it, e.g. "₴30 000 · новорічна ціна". */
  price?: string;
  /** utm_source of the visit, or 'direct'. */
  source?: string;
  /** What they asked in the site chat, summed up by the AI (Telegram, and Airtable's Chat column if it exists). */
  chat?: string;
  page?: string;
};

const channels = { airtable: toAirtable, telegram: toTelegram };

/**
 * ok: at least one channel got the lead; failures are logged, not thrown.
 * leadId: the Airtable record id (when Airtable worked), used as the bot's /start payload.
 */
export async function sendLead(
  lead: Lead,
): Promise<{ ok: boolean; leadId?: string }> {
  const names = Object.keys(channels) as (keyof typeof channels)[];
  const results = await Promise.allSettled(names.map((n) => channels[n](lead)));
  results.forEach((r, i) => {
    if (r.status === 'rejected')
      console.error(`lead: ${names[i]} failed:`, r.reason);
  });
  const airtable = results[names.indexOf('airtable')];
  return {
    ok: results.some((r) => r.status === 'fulfilled'),
    leadId:
      airtable.status === 'fulfilled' ? (airtable.value as string) : undefined,
  };
}

/** "Open in Telegram" deep link for a lead; undefined if the bot or the lead id is missing. */
export const telegramLink = (leadId?: string) =>
  TELEGRAM_BOT_USERNAME && leadId
    ? `https://t.me/${TELEGRAM_BOT_USERNAME}?start=${leadId}`
    : undefined;

/** Airtable record ids look like rec + 14 letters/digits; anything else isn't a lead id. */
export const isLeadId = (s: string) => /^rec[A-Za-z0-9]{14}$/.test(s);

const airtableUrl = () =>
  `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE)}`;

/**
 * Creates the lead record and returns its id. Plan, Source (Serhii, 2026-11-30), Chat and Price (2026-12-01)
 * are newer, optional columns: if the table lacks one, Airtable names it and the record is saved
 * again without just that one, so no lead is lost and the other columns still fill.
 */
async function toAirtable(lead: Lead): Promise<string> {
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) throw new Error('not configured');
  const fields = {
    Name: lead.name,
    Phone: lead.phone,
    Email: lead.email,
    Locale: lead.locale,
    Page: lead.page,
    Status: 'New',
  };
  return createRecord(fields, {
    Plan: lead.plan,
    Price: lead.price,
    // v3.18.2 (Serhii): new optional columns; dropped one by one if the table lacks them.
    CallTime: lead.callTime,
    Bonus: lead.bonus,
    Source: lead.source,
    Chat: lead.chat,
  });
}

type Fields = Record<string, string | undefined>;

/** Creates a record and returns its id; an `optional` column the table lacks is dropped, not fatal. */
async function createRecord(fields: Fields, optional: Fields): Promise<string> {
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) throw new Error('not configured');
  // typecast lets Airtable create a missing select option instead of rejecting the record.
  const create = (f: Fields) =>
    send(
      airtableUrl(),
      { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
      { typecast: true, fields: f },
    );
  for (;;) {
    try {
      return (await create({ ...fields, ...optional })).id;
    } catch (err) {
      // Airtable's message: Unknown field name: "Chat" (escaped inside the JSON body).
      const col = String(err).match(/Unknown field name: \\?"([^"\\]+)/)?.[1];
      if (!col || !(col in optional)) throw err;
      console.error(`lead: Airtable has no ${col} column, saved without`);
      delete optional[col];
    }
  }
}

/**
 * Someone who opened the bot from a site link (site_footer…) without a lead (v3.18.2): a record
 * with their Telegram name and chat id, no phone until they send one. Source: tg_<link>.
 */
export const saveContact = (
  chatId: number,
  name: string,
  locale: string,
  source: string,
) =>
  createRecord(
    {
      Name: name,
      Locale: locale,
      Status: 'New',
      TelegramChatId: String(chatId),
    },
    { Source: `tg_${source}` },
  );

/** The site chat's session id (Chat.astro makes 8 base-36 characters); safe inside a formula. */
export const isChatSession = (s: string) => /^[a-z0-9]{4,16}$/.test(s);

/**
 * «Continue in Telegram» in the site chat (v3.18.2): the chat summary as a record keyed by the
 * chat's session id, so the bot's /start chat_<id> finds it. A second click updates the same record.
 */
export async function saveChatLead(sid: string, locale: string, chat?: string) {
  const found = await findChatSession(sid);
  if (found) return (await updateLead(found.id, { Chat: chat }), found.id);
  return createRecord(
    { Name: 'Site chat', Locale: locale, Status: 'New', ChatSession: sid },
    { Source: 'chat', Chat: chat },
  );
}

export const findChatSession = (sid: string) =>
  findLead(`{ChatSession}='${sid}'`);

/** This chat's contact record (saveContact): linked to the chat, never started the questionnaire. */
export const findContact = (chatId: number) =>
  findLead(`AND({TelegramChatId}='${chatId}', {Step}='')`);

/** Updates a lead's fields and returns all its fields (the PATCH response carries the record). */
export async function updateLead(
  leadId: string,
  fields: Record<string, string | null | undefined>, // null clears a field
) {
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) throw new Error('not configured');
  const record = await send(
    `${airtableUrl()}/${leadId}`,
    { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
    { typecast: true, fields },
    'PATCH',
  );
  return record.fields as Record<string, string | undefined>;
}

/**
 * The newest lead that started the bot questionnaire in this chat (Step set; may be "done").
 */
export const findChatLead = (chatId: number) =>
  findLead(`AND({TelegramChatId}='${chatId}', {Step}!='')`);

/** The newest record matching an Airtable formula. Needs data.records:read on the token. */
async function findLead(formula: string) {
  if (!AIRTABLE_TOKEN || !AIRTABLE_BASE_ID) throw new Error('not configured');
  const res = await fetch(
    `${airtableUrl()}?filterByFormula=${encodeURIComponent(formula)}&sort%5B0%5D%5Bfield%5D=Created`,
    {
      headers: { Authorization: `Bearer ${AIRTABLE_TOKEN}` },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const { records } = (await res.json()) as {
    records: { id: string; fields: Fields }[];
  };
  // Two matches (two requests from one chat): the newest one.
  return records.at(-1);
}

/** Calls a Telegram Bot API method with the bot token. */
export async function telegram(method: string, body: unknown) {
  if (!TELEGRAM_BOT_TOKEN) throw new Error('not configured');
  return send(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${method}`,
    {},
    body,
  );
}

async function toTelegram(lead: Lead) {
  if (!TELEGRAM_CHAT_ID) throw new Error('not configured');
  const lines = [
    `<b>🆕 New lead</b> (${lead.locale.toUpperCase()})`,
    '',
    `Name: ${esc(lead.name)}`,
    `Phone: ${esc(lead.phone)}`,
  ];
  if (lead.callTime) lines.push(`📞 Call: <b>${esc(lead.callTime)}</b>`);
  if (lead.email) lines.push(`Email: ${esc(lead.email)}`);
  if (lead.plan)
    lines.push(
      `Plan: ${esc([lead.plan, lead.price].filter(Boolean).join(' · '))}`,
    );
  if (lead.bonus) lines.push(`🍌 Bonus: ${esc(lead.bonus)}`);
  if (lead.source) lines.push(`Source: ${esc(lead.source)}`);
  if (lead.chat) lines.push(`Chat: ${esc(lead.chat)}`);
  if (lead.page) lines.push(`Page: ${esc(lead.page)}`);
  await toStudio(lines.join('\n'));
}

/** HTML message to the studio group. */
export async function toStudio(html: string) {
  if (!TELEGRAM_CHAT_ID) throw new Error('not configured');
  await telegram('sendMessage', {
    chat_id: TELEGRAM_CHAT_ID,
    text: html,
    parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
  });
}

async function send(
  url: string,
  headers: Record<string, string>,
  body: unknown,
  method = 'POST',
) {
  const res = await fetch(url, {
    method,
    headers: { 'content-type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  // The response body carries the API's reason (bad token, unknown field...); the URL isn't logged.
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

/** Telegram's HTML mode only needs these three escaped. */
export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
