# Architecture

How the MAVPY site is put together: what is static, what runs on the server, and which outside services it talks to. For what a visitor sees and does, see [user-flow.md](user-flow.md).

## At a glance

- **Astro 7 + TypeScript**, one page in two languages: Ukrainian at `/`, English at `/en/`.
- **Static first.** Every page is pre-rendered to HTML at build time. Only three routes run code on request, inside a **Cloudflare Worker**: the contact form action, `/api/chat` and `/api/telegram`.
- **No database of our own.** Airtable is the store for leads and for the Telegram questionnaire state.
- **AI** (Gemini Flash-Lite through the Vercel AI SDK) powers the site chat, the Telegram bot's free-text answers, the chat summary on a lead and the pre-call brief. Every AI call is best effort: if it fails, the flow carries on without it.

## System diagram

```mermaid
flowchart LR
  subgraph Browser
    P["Static page<br/>/ (uk) · /en/"]
    F[Contact form script]
    C[Chat widget]
    K[Cookie banner]
  end

  subgraph CF["Cloudflare Worker (mavpy)"]
    A["Astro Action<br/>actions.contact"]
    AC["/api/chat"]
    AT["/api/telegram<br/>(bot webhook)"]
    RL[["CHAT_LIMIT<br/>8 req/min per key"]]
    ASSETS[("dist/ static assets")]
  end

  subgraph Services
    AIR[(Airtable · Leads)]
    TG[Telegram Bot API]
    TGG[Studio Telegram group]
    RS[Resend e-mail]
    GM[Gemini Flash-Lite]
    PH[PostHog EU]
  end

  P -->|HTML, CSS, images| ASSETS
  F -->|form POST| A
  C -->|messages, streamed reply| AC
  AC --> RL
  AC --> GM
  A -->|record| AIR
  A -->|"🆕 New lead"| TG --> TGG
  A -->|auto-reply| RS
  A -->|chat summary| GM
  TG -->|"updates (secret header)"| AT
  AT -->|Step, answers| AIR
  AT --> RL
  AT -->|answers, brief| GM
  AT -->|"📋 Questionnaire"| TG
  K -.->|only after Accept| PH
```

## Request types

| Route | Rendering | What it does |
| --- | --- | --- |
| `/`, `/en/`, `/404` | Pre-rendered | The one-page site (`components/Home.astro`) in each language |
| `robots.txt`, sitemap | Pre-rendered | `pages/robots.txt.ts` (blocks crawlers until launch), `@astrojs/sitemap` with hreflang |
| `actions.contact` | Worker | Validates the form (Zod), delivers the lead, sends the auto-reply |
| `POST /api/chat` | Worker | Site chat: same-origin check, rate limit, streams the model's answer as plain text |
| `POST /api/telegram` | Worker | Bot webhook: links a Telegram chat to a lead, runs the questionnaire, answers questions |

## Source layout

```
src/
  layouts/Base.astro        <head>, SEO, hreflang, JSON-LD; inline scripts: language pick, promo end, utm_source
  components/
    Home.astro              the page: section order, StickyCta, Chat
    sections/               Header, Hero, FeaturedCase, Pain, Process, Cases, Testimonials,
                            About (team), Pricing, Contact, Footer
    ui/                     Button, Container, Input, LangSwitch, SectionHead, Arrow, StickyCta, Chat
    Consent.astro           cookie banner + PostHog loader
  i18n/                     en.ts (source), uk.ts (typed against en), utils.ts (t, getLang, localizePath)
  data/                     site.ts (contacts), phone.ts (countries, toE164), promo.ts (New Year offer), chat-faq.md
  actions/index.ts          contact form action
  lib/
    leads.ts                delivery: Airtable + Telegram in parallel, Resend auto-reply, Airtable helpers
    autoreply-email.ts      auto-reply e-mail content (both languages)
    chat-model.ts           the only file that knows the AI provider: chatModel(), generate()
    chat-knowledge.ts       system prompt built from the page copy + FAQ; message schema and limits
  pages/                    index.astro, en/index.astro, 404.astro, robots.txt.ts, api/chat.ts, api/telegram.ts
  scripts/reveal.ts         scroll reveal animations
```

## Key design decisions

**Copy lives in one place.** All text is in `i18n/en.ts` and `i18n/uk.ts`; components hold none. The chat's knowledge is built from the same dictionaries, so prices and the offer in the chat can never drift from the page.

**Lead delivery is fault tolerant.** `sendLead()` sends to Airtable and Telegram with `Promise.allSettled`. A lead counts as delivered if at least one channel accepts it. Newer Airtable columns (Plan, Price, Source, Chat) are optional: if the table lacks one, the record is saved again without it. The auto-reply is separate, so an e-mail failure never fails a lead. Adding a channel means adding one function to `channels`.

**The Telegram bot is stateless.** The current question is stored in the lead's Airtable `Step` field, and every message or button tap looks the lead up by chat id. The deep link `t.me/<bot>?start=<leadId>` uses the Airtable record id, which ties the Telegram chat to the lead. Replies are returned in the webhook response body (Telegram executes them), which saves an API round trip.

**Static pages, dynamic dates.** The New Year promo ends on 2027-01-01 Kyiv time. Because pages are pre-rendered, an inline script sets `<html data-promo-over>` in the browser, and the form action checks the same date on the server (`data/promo.ts`).

**Language is picked once, before paint.** On `/` only: saved choice (`mavpy-lang`) → first uk/ru/en browser language → Ukrainian. Bots are never redirected, so `/` is indexed as Ukrainian. A shared `/en/` link is never redirected.

## Security and abuse

| Threat | Guard |
| --- | --- |
| Form spam | Honeypot field `website` + minimum 3 s from page load to submit; bots get a fake success |
| Invalid input | Native constraints on the client, the same Zod schema on the server; phone normalised to E.164 |
| Chat abuse | Same-origin check, `CHAT_LIMIT` per IP (8/min), message count and length caps, 20 s / 45 s timeouts |
| Forged bot updates | `/api/telegram` fails closed: requires `x-telegram-bot-api-secret-token` = `TELEGRAM_WEBHOOK_SECRET` |
| Prompt injection | Chats and answers go to the model as data only; model output is shown as plain text (`textContent`, no `parse_mode`) |
| Personal data to AI | The pre-call brief gets only the answers, never name, phone or e-mail |
| Secrets | `astro:env/server` secrets, Worker secrets in production, `.env` locally (never committed) |
| Tracking | PostHog loads only after the visitor clicks Accept |

## Build and deploy

```mermaid
flowchart LR
  Dev[Local: npm run dev] -->|push branch| GH[GitHub mavpy/mavpy]
  GH -->|PR opened| WF["Action: preview-link.yml<br/>comments the preview URL"]
  GH -->|every push| WB[Cloudflare Workers Builds]
  WB -->|branch| PV["Preview URL<br/>&lt;branch&gt;-mavpy.mavpy-studio.workers.dev"]
  WB -->|main| PROD[Production Worker]
```

- Preview builds use the **production secrets**: a form sent from a preview reaches the real Telegram group and Airtable.
- `keep_vars: true` in `wrangler.jsonc` keeps dashboard variables across deploys.
- The Telegram webhook is registered once per deploy URL with `setWebhook` (see `.env.example`).

## Environment variables

| Variable | Used by |
| --- | --- |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | New-lead and questionnaire messages to the studio group |
| `TELEGRAM_BOT_USERNAME` | "Open in Telegram" deep link |
| `TELEGRAM_WEBHOOK_SECRET` | Authenticating `/api/telegram` |
| `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE` | Lead records and bot state (needs records read + write) |
| `RESEND_API_KEY`, `MAIL_FROM` | Auto-reply e-mail |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Chat, bot answers, chat summary, call brief |
| `PUBLIC_POSTHOG_KEY` | Analytics (build time; empty = no banner, no analytics) |

## Airtable `Leads` table

| Group | Fields |
| --- | --- |
| From the form | Name, Phone, Email, Locale, Page, Status (`New`), Plan, Price, Source, Chat |
| Telegram link | TelegramChatId |
| Questionnaire | Step (`slot`…`timing` or `done`), CallSlot, Business, CurrentSite, Budget, Timing |
| Redo tracking | Redone, PreviousAnswers, AnswersUpdated |

Questionnaire answers from buttons are saved as the English label, so the studio reads one language.

## Known gaps

- The site `site` URL is still the workers.dev address; canonical URLs and the sitemap need the real domain at launch, and `robots.txt` must be switched to indexable.
- `CHAT_LIMIT` counts per Cloudflare location and minute; there is no daily cap yet.
- An abandoned questionnaire stays in Airtable without a message to the studio.
- The chat widget has no design from Serhii yet; the avatar is under an A/B test.
