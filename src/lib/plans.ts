// The lead's package and the price they saw, as saved in Airtable (Plan in English, Price in the
// page's currency). Shared by the form action and the bot (a package picked or changed there).
import { isPromo } from '../data/promo';
import { en } from '../i18n/en';
import { uk } from '../i18n/uk';

/**
 * Package name (English) and price as on the page in their language (once or in 3 parts) with
 * «новорічна ціна» while the offer runs. 'unsure': «Not sure yet». Unknown goals: none.
 */
export function planOf(locale: 'en' | 'uk', goal?: string, pay?: string) {
  if (goal === 'unsure') return { plan: 'Not sure yet' };
  const plan = en.pricing.plans.find((p) => p.goal === goal)?.kind;
  if (!plan || !goal) return {};
  const { pricing } = locale === 'uk' ? uk : en;
  const key = pay === '3' ? 'parts' : 'once';
  const promo = isPromo() ? pricing.promo : undefined;
  const price = promo
    ? `${promo.prices[goal][key]} · ${promo.label}`
    : pricing.plans.find((p) => p.goal === goal)![key];
  return { plan, price };
}
