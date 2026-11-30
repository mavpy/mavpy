// New Year offer on the Ukrainian page (Serhii, 2026-11-30): promo prices until 31.12.2026 23:59 Kyiv
// time. The pages are pre-rendered, so the switch to the January prices happens in the browser: an
// inline script in Base.astro sets <html data-promo-over> (styled with `promo-over:`), and the form
// action checks the same date on the server. Without JS the promo prices stay visible.
// Remove the offer (this file, `pricing.promo`, the promo-over: classes) after January.

/** 2027-01-01 00:00 in Kyiv (UTC+2 in winter). */
export const PROMO_END = Date.parse('2027-01-01T00:00:00+02:00');

export const isPromo = (now = Date.now()) => now < PROMO_END;
