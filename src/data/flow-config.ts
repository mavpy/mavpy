// The path «site → call» (v3.18.2, Serhii 2026-12-01; spec: handoff/v3.18-flow-edits-instructions.md
// in the planning project). Everything that may change lives here: who calls, working hours, how
// fast we promise to call, the channels. Times are Kyiv time for both languages.
import { site } from './site';

export const FLOW = {
  /** Who calls back; the photo is the team section's. */
  caller: 'serhii',
  phone: site.phone,
  // TODO(Nikita): a new bot without «Leads» in the username; then change site.telegram too.
  telegramBot: 'MavpyLeadsBot',
  viber: site.viber.href,
  /** «Покликати людину» in the chat (v3.18.6): Marina's own Telegram, a real person (not the bot).
   *  A phone link opens only if her privacy lets everyone find her by number. TODO: an @username. */
  marinaTelegram: 'https://t.me/+380991618011',
  workHours: { tz: 'Europe/Kyiv', days: [1, 2, 3, 4, 5], from: 9, to: 19 },
  /** «Within an hour» needs at least this much of the working day left. */
  nowNeedsMinutes: 30,
  /** «Later today» needs at least this much left. */
  laterNeedsMinutes: 60,
  /** Call windows on the success screen (hours, Kyiv). */
  morning: [9, 12],
  afternoon: [13, 18],
} as const;

export type CallTime =
  | 'hour'
  | 'today_later'
  | 'tomorrow_morning'
  | 'tomorrow_afternoon'
  | 'next_morning'
  | 'next_afternoon';

/** Kyiv weekday (1 = Monday … 7 = Sunday) and minutes since midnight. */
export function kyivNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: FLOW.workHours.tz,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  const day =
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) +
    1;
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

const isWorkday = (day: number) =>
  (FLOW.workHours.days as readonly number[]).includes(day);

/** Minutes left in today's working hours (0 outside them). */
export function minutesLeft(now = new Date()) {
  const { day, minutes } = kyivNow(now);
  const { from, to } = FLOW.workHours;
  if (!isWorkday(day) || minutes < from * 60 || minutes >= to * 60) return 0;
  return to * 60 - minutes;
}

export const isWorkingNow = (now = new Date()) => minutesLeft(now) > 0;

/**
 * The two call-time choices for right now (v3.18.4: two parts of a day, not a long list; any other
 * time is picked in Telegram): during a working day «today, by 19:00» + «tomorrow 9–12»; after hours
 * «tomorrow 9–12» + «tomorrow 13–18». «Tomorrow» becomes «Monday» when the next day is a weekend.
 * («hour» stays a valid value for older links, it just isn't offered.)
 */
export function callTimes(now = new Date()): CallTime[] {
  const left = minutesLeft(now);
  const { day } = kyivNow(now);
  const out: CallTime[] = [];
  // Later today: with an hour of work left, or before the day starts (7:00 on a Tuesday).
  const early =
    isWorkday(day) && kyivNow(now).minutes < FLOW.workHours.from * 60;
  if (left >= FLOW.laterNeedsMinutes || early) out.push('today_later');
  const nextIsWorkday = isWorkday((day % 7) + 1);
  out.push(
    nextIsWorkday ? 'tomorrow_morning' : 'next_morning',
    nextIsWorkday ? 'tomorrow_afternoon' : 'next_afternoon',
  );
  return out.slice(0, 2);
}
