// The path «site → call» (v3.18.2, Serhii 2026-12-01; spec: handoff/v3.18-flow-edits-instructions.md
// in the planning project). Everything that may change lives here: who calls, working hours, how
// fast we promise to call, the channels. Times are Kyiv time for both languages.
import { site } from './site';

export const FLOW = {
  /** Who calls back; the photo is the team section's. */
  caller: 'serhii',
  phone: site.phone,
  viber: site.viber.href,
  /** «Покликати людину» in the chat (v3.18.6): Marina's own Telegram, a real person (not the bot).
   *  A phone link opens only if her privacy lets everyone find her by number. TODO: an @username. */
  marinaTelegram: 'https://t.me/+380991618011',
  /** «Написати менеджеру» under the bot's call windows: Serhii's own Telegram. */
  serhiiTelegram: 'https://t.me/soloryn_s',
  workHours: { tz: 'Europe/Kyiv', days: [1, 2, 3, 4, 5], from: 9, to: 19 },
  /** «Later today» needs at least this much left. */
  laterNeedsMinutes: 60,
  /** Call windows on the success screen (hours, Kyiv). */
  morning: [9, 12],
  afternoon: [13, 18],
} as const;

export type CallTime =
  | 'today_later'
  | 'tomorrow_morning'
  | 'tomorrow_afternoon'
  | 'next_morning'
  | 'next_afternoon';

/** The form's call times for the studio (English, Kyiv), as CallTime starts in Airtable. */
export const CALL_WINDOWS: Record<CallTime, string> = {
  today_later: 'later today, before 19:00',
  tomorrow_morning: 'tomorrow 9:00–12:00',
  tomorrow_afternoon: 'tomorrow 13:00–18:00',
  next_morning: 'Monday 9:00–12:00',
  next_afternoon: 'Monday 13:00–18:00',
};

/** Which form call time a CallTime value is (the bot shows it in the visitor's language). */
export const callTimeOf = (value?: string) =>
  (Object.keys(CALL_WINDOWS) as CallTime[]).find((k) =>
    value?.startsWith(CALL_WINDOWS[k]),
  );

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

/** A call window in the bot (v3.18.4 spec): a Kyiv working day and its morning or afternoon. */
export type Slot = {
  id: string;
  y: number;
  m: number;
  d: number;
  part: 'm' | 'a';
  inDays: number;
};

/** Kyiv calendar date of `now`. */
function kyivDate(now: Date) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: FLOW.workHours.tz,
  })
    .format(now)
    .split('-')
    .map(Number);
  return { y, m, d };
}

/**
 * The call windows from now on (working days, FLOW.morning / FLOW.afternoon), nearest first.
 * A window ending in less than an hour is left out. id: «20261203m» (date + m/a), the bot's button data.
 */
export function slots(now = new Date(), days = 21): Slot[] {
  const { y, m, d } = kyivDate(now);
  const { minutes } = kyivNow(now);
  const out: Slot[] = [];
  for (let i = 0; i < days; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    if (!isWorkday(((day.getUTCDay() + 6) % 7) + 1)) continue;
    for (const part of ['m', 'a'] as const) {
      const end = (part === 'm' ? FLOW.morning : FLOW.afternoon)[1] * 60;
      if (i === 0 && end - minutes < 60) continue;
      const [yy, mm, dd] = [
        day.getUTCFullYear(),
        day.getUTCMonth() + 1,
        day.getUTCDate(),
      ];
      const id = `${yy}${String(mm).padStart(2, '0')}${String(dd).padStart(2, '0')}${part}`;
      out.push({ id, y: yy, m: mm, d: dd, part, inDays: i });
    }
  }
  return out;
}

/** For the studio (English, Kyiv time): «Thu 4.12, 9:00–12:00 (Kyiv)». */
export function slotForStudio(s: Slot) {
  const day = new Date(Date.UTC(s.y, s.m - 1, s.d)).toLocaleDateString(
    'en-GB',
    {
      weekday: 'short',
      timeZone: 'UTC',
    },
  );
  const [from, to] = s.part === 'm' ? FLOW.morning : FLOW.afternoon;
  return `${day} ${s.d}.${s.m}, ${from}:00–${to}:00 (Kyiv)`;
}
