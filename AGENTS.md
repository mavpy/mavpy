# Mavpy studio site (Astro)

Brief for the coding agent. Planning happens in a separate chat. **TASKS.md** is the task list: read it at the start of every session, work on the first unchecked task, and tick it off when it's done.

## Goal

Port the Mavpy (Мавпы) web studio's Webflow site to code, matching Serhii's design: pixel-faithful, responsive, in Ukrainian and English, with a working contact form that delivers leads automatically. It's a real client-facing site, so prioritise quality and speed. I'm also learning as I go: explain non-obvious choices briefly, in a line or two.

## Sources of truth

- **Serhii's PRs (current, from 2026-11-28):** Serhii now works as a front-end developer and opens PRs straight into `mavpy/mavpy` (this repo), e.g. #4 v3.16 and #5 v3.17. Before starting work, `git fetch` and look at origin/main and the open PRs (`gh pr list`). `~/dev/mavpy-design` is retired: its last version, v3.15, was ported on branch `redesign/v3`. Don't sync from it.
  - Token names follow the design's variables: `black` #0F0F0F (headings), `ink` #202020 (body text, footer), `text-2`, `text-3`, `amber-*`. Sizes scale with `--u` (1px at 1920).
  - Intended deviations from the design are listed in TASKS.md under the redesign («To check with Serhii»). Keep them.
- **Figma (pre-v3 reference):** `https://www.figma.com/design/daR2lf05KfRp9cp6oHdj02/MAVPY-for-dev?node-id=0-1&p=f&t=G6gqhxcFwnKDoFUS-0`. Frames: desktop, mobile, UI kit. Before building a section, look at its desktop and mobile frames.
  - **Don't use the Figma MCP server.** The account is on a View seat with a tiny call limit (it failed even on the first call of a session). Instead, ask Nikita for what you need: screenshots, full-res frame exports, assets, or values copied from Inspect (hex, font, size). Say exactly which node or element and what format.
  - Full-res frame exports can be measured precisely: convert with `sips -s format bmp`, then read pixels in stdlib Python (color runs for backgrounds and edges, dark-pixel row profiles for text; Roboto cap height ≈ 0.711 em). Prefer values from the UI kit when it lists them.
- **This site is now the source of truth** (decided 2026-11-20). It replaces the Webflow site. The copy was synced from Webflow once (commit `95e3cfd`); from here on, all changes come from Serhii, through his PRs to this repo (earlier through Figma).
  - When Serhii updates a Figma frame, apply what changed and keep everything else as built. Where Figma differs from the site and it isn't clearly a new change, ask Nikita before overwriting.
  - Where a Figma change conflicts with how the site was built on purpose (accessibility, consistency, behaviour Figma doesn't show), keep the build and list it under "To settle with Serhii".
  - **Don't take spacing or sizes from Webflow.** It was built by hand. Measure from the Figma frames.
- **Webflow (retired):** `https://mavpy.webflow.io/`. Only a historical reference now (original behaviour, form messages, the CSS variables behind the button and form states). Don't sync copy or visuals from it.
- The team section (design v3.15) shows four people: Serhii, Nikita, Julia and Marina, with photos (decided by Nikita 2026-11-27).
- Copy fixes and the team section come from Serhii. Use placeholders marked `TODO(copy)` until they arrive.

## Stack

- Astro (latest) + TypeScript (strict)
- Tailwind CSS v4 (`npx astro add tailwind`), with the design's tokens in `@theme` inside `src/styles/global.css`. No inline `style=` or `<style>` in components, pages or layouts: Tailwind first, and CSS Tailwind can't express goes in `global.css`
- `@astrojs/cloudflare` adapter (Workers, `wrangler.jsonc`): pages are pre-rendered (static), and only the form action and the Telegram webhook run on the server
- Images through `astro:assets` `<Image />`, stored in `src/assets/`. Export them from Figma at 2x and as SVG for icons and the logo
- Fonts: the ones the UI kit uses, self-hosted through Fontsource, with only the weights we need. **They must include Cyrillic subsets**
- No UI framework. Add a small island (vanilla script, or Preact if needed) only for real interactivity such as the mobile menu or form state
- Prettier + `prettier-plugin-astro` + `prettier-plugin-tailwindcss`

## Structure

```
src/
  layouts/Base.astro        <head>, SEO meta, hreflang, fonts, lang attribute
  components/ui/            Button, Container, SectionHead, Input, LangSwitch
  components/sections/      one component per page section
  i18n/en.ts, i18n/uk.ts    all copy, same keys in both (uk typed as `Dict` = `typeof en`)
  i18n/utils.ts             getLang(Astro.url), t(lang), localized path helper
  pages/index.astro         Ukrainian (/), the default
  pages/en/index.astro      English (/en/)
  actions/index.ts          contact form action
```

Components stay presentational: copy comes in through props or `t()`. **No hard-coded text in components.**

## i18n

- Astro built-in i18n: `defaultLocale: 'uk'`, `locales: ['uk', 'en']`, `prefixDefaultLocale: false`. Ukrainian at `/`, English at `/en/` (redesign v3, 2026-11-27). `public/_redirects` sends the old `/uk/*` to `/` with a 301
- On `/`, Base.astro picks the language once: saved choice, then browser language, then UA (bots are skipped)
- Language codes are ISO 639-1, same as `hreflang` and `<html lang>`: Ukrainian is `uk`, not `ua` (`ua` is the country code). Decided 2026-11-20
- A language switcher in the header keeps the same section anchor when switching
- `<html lang>`, `hreflang` alternates, and localized `<title>`/description/OG for each language
- Ukrainian copy: draft the translation in natural Ukrainian (not word-for-word) and mark it `// review: Serhii` until it is approved
- Check the layout with the Ukrainian text, which is often 15–30% longer: no overflow and no broken buttons

## Contact form

- Astro Action with a Zod schema. Validate on the client (native constraints plus inline errors) and again on the server
- Spam protection: a honeypot field plus a minimum time-to-submit
- Delivery: **Telegram bot** message to the studio group plus an **Airtable** record. No e-mail auto-reply: the form doesn't ask for an e-mail (v3.18.2). Secrets go in env vars (see `.env.example`), never committed
- UX: loading state, success and error messages in both languages, and the form keeps its values on error
- The delivery code lives in `src/lib/leads.ts`, so another channel (Google Sheet, CRM) can be added later

## Quality bar

- Mobile-first. Check at 375, 768, 1024, 1280 and 1440 px. Breakpoints: `tab:` 601+, `desk:` 1024+ (v3.19; was 1200); 601–1199 has its own --u and text floors in `global.css`
- Semantic HTML, one `h1` per page, alt text on images, visible focus states, a keyboard-usable menu, and `prefers-reduced-motion` respected
- Lighthouse 95+ on all four scores, for both languages
- SEO: sitemap (`@astrojs/sitemap` with i18n), robots.txt, OG image, favicon set, canonical URLs

## Working rules

- Work one TASKS.md task at a time. When a task is done: run `npm run check` and `npm run build`, tick the box, add a one-line note if something is worth remembering, and commit with a message like `feat(hero): ...`
- Small commits, one per task or section
- Don't add dependencies beyond the ones above without saying why
- Nikita and Serhii are equal partners. **Nikita makes every technical decision** (hosting, services, accounts, architecture): recommend, and add open ones to "Decisions for Nikita" in TASKS.md. Copy, translation, prices, contact details and brand content are decided by both together: add those to "To settle with Serhii"
- When something is blocked on one of those lists, add it there and move on to the next task
- **Snapshots after every release** (decided 2026-12-01, changed the same day): Serhii takes the snapshots himself. Once a version (v3.18, v3.19…) is merged to main, **remind him** to take them (`/` and `/en/` at 390, 768 and 1440 px, plus the open mobile menu and the form at 390, named `vX.YY_ua_390.png` etc., for the Figma page «📸 Версии»). Don't take them yourself.
- Nikita appears in the team section as a team member (name, role, photo). Don't add personal links or portfolio credits beyond that
