import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { countries, toE164 } from '../data/phone';
import { isPromo } from '../data/promo';
import { en } from '../i18n/en';
import { uk } from '../i18n/uk';
import { renderAutoReply } from '../lib/autoreply-email';
import { sendAutoReply, sendLead, telegramLink } from '../lib/leads';

// Faster than this from page load to submit is a bot.
const MIN_FILL_MS = 3000;

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z
      .object({
        name: z.string().trim().min(2).max(100),
        country: z.enum(countries),
        phone: z.string().max(30),
        email: z.email().max(254),
        locale: z.enum(['en', 'uk']),
        // Set by a pricing plan's button; '' when the visitor came straight to the form.
        goal: z.string().max(20).optional(),
        // The pricing switch when a plan was picked: '1' once, '3' in three parts.
        pay: z.string().max(1).optional(),
        // utm_source of the visit ('' or missing: came directly).
        source: z.string().max(100).optional(),
        // Honeypot: hidden from people, bots fill it.
        website: z.string().optional(),
        elapsed: z.coerce.number(),
      })
      // The same check the form runs; the handler then sends the normalised number.
      .refine((v) => toE164(v.country, v.phone), { path: ['phone'] }),
    handler: async (input, ctx) => {
      // Bots get a fake success so they don't retry or learn what tripped them.
      if (input.website || input.elapsed < MIN_FILL_MS) return { ok: true };
      const { ok, leadId } = await sendLead({
        name: input.name,
        phone: toE164(input.country, input.phone)!,
        email: input.email,
        locale: input.locale,
        plan: planLine(input.locale, input.goal, input.pay),
        // Only a tidy tag (instagram, google_ads…); anything else counts as direct.
        source: /^[\w.-]{1,50}$/.test(input.source ?? '')
          ? input.source!.toLowerCase()
          : 'direct',
        page: ctx.request.headers.get('referer') ?? undefined,
      });
      if (!ok)
        throw new ActionError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Lead delivery failed',
        });

      // "Open in Telegram" (bot confirmation), shown on the success card and in the auto-reply.
      const telegram = telegramLink(leadId);

      // Auto-reply in the visitor's language. Best effort: the lead is already delivered.
      try {
        await sendAutoReply(
          input.email,
          renderAutoReply(
            input.locale,
            input.name,
            ctx.site?.href ?? ctx.url.origin,
            telegram,
          ),
        );
      } catch (err) {
        console.error('lead: autoreply failed:', err);
      }
      return { ok: true, telegram };
    },
  }),
};

/**
 * The plan line for Telegram and Airtable: English plan name, the price the visitor saw (in their
 * language, once or in 3 parts) and «новорічна ціна» while the offer runs. Unknown goals: none.
 */
function planLine(locale: 'en' | 'uk', goal?: string, pay?: string) {
  const name = en.pricing.plans.find((p) => p.goal === goal)?.kind;
  if (!name || !goal) return undefined;
  const { pricing } = locale === 'uk' ? uk : en;
  const plan = pricing.plans.find((p) => p.goal === goal)!;
  const key = pay === '3' ? 'parts' : 'once';
  const promo = isPromo() ? pricing.promo : undefined;
  return promo
    ? `${name} · ${promo.prices[goal][key]} · ${promo.label}`
    : `${name} · ${plan[key]}`;
}
