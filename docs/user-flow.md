# User flow

What a visitor sees and does on the MAVPY site, from arrival to a booked call, and what the studio receives at each step. For how it is built, see [architecture.md](architecture.md).

## The whole journey

```mermaid
flowchart TD
  IN(["Arrives: ad, Instagram, Google, direct link"]) --> UTM{"utm_source in URL?"}
  UTM -->|yes| SAVE["Kept for this visit<br/>(sent with the lead as Source)"]
  UTM -->|no| LANG
  SAVE --> LANG{"Opened / ?"}
  LANG -->|"saved choice or browser says en"| EN["/en/ (USD prices)"]
  LANG -->|otherwise| UK["/ Ukrainian (UAH prices, New Year offer)"]
  EN --> PAGE
  UK --> PAGE

  PAGE["Scrolls the one-page site"] --> DEC{"Ready to talk?"}
  DEC -->|"has a question"| CHAT["Opens chat (mascot)"]
  CHAT -->|"form link under the input"| FORM
  CHAT -->|"Telegram link"| BOTQ["Asks the bot directly"]
  DEC -->|"picks a plan in Pricing"| PLAN["Plan + pay mode preset in the form"]
  DEC -->|"header, hero or sticky CTA"| FORM
  PLAN --> FORM

  FORM["Contact form"] --> SUB{"Submit"}
  SUB -->|"invalid"| ERR["Inline errors, values kept"] --> FORM
  SUB -->|"delivery failed"| FAIL["Error message with the studio e-mail"] --> FORM
  SUB -->|ok| THX["Thank-you card + 'Open in Telegram'"]
  THX --> MAIL["Auto-reply e-mail<br/>(also has the Telegram link)"]
  THX --> BOT
  MAIL --> BOT["Telegram bot: confirms, 5 short questions"]
  BOT --> DONE(["Studio calls back"])
  THX -.->|"skips Telegram"| DONE
```

## 1. Arrival and language

| Case | Result |
| --- | --- |
| Opens `/`, has picked a language before | That language (header switch saves it) |
| Opens `/`, first visit, browser prefers English | Redirected to `/en/`, same anchor |
| Opens `/`, browser prefers Ukrainian or Russian, or anything else | Stays on Ukrainian |
| Opens a shared `/en/` link | Stays on English, never redirected |
| Search bot | Never redirected, so `/` is indexed as Ukrainian |
| Old `/uk/...` link | 301 to `/` |

The header language switch keeps the current section anchor. If PostHog is configured, a cookie banner appears; analytics load only after Accept.

## 2. Reading the page

Sections in order, with the anchors the header menu uses:

```mermaid
flowchart LR
  H[Hero] --> FC[Featured case] --> PN[Pain points] --> PR["How we work<br/>#how-we-work"]
  PR --> CS["Cases<br/>#cases"] --> TS[Testimonials] --> AB["Team<br/>#team"]
  AB --> PC["Pricing<br/>#pricing"] --> CT["Contact<br/>#contact"] --> FT[Footer]
```

Ways to reach the form from anywhere:

- **Header** CTA (desktop) or the mobile menu.
- **Hero** button.
- **Sticky CTA** on phones: appears once the hero is off screen, hides while the hero, Pricing, the form or the footer is visible.
- **Pricing**: each plan's button scrolls to the form with the plan and pay mode (once or in 3 parts) preset.
- **Chat**: the form and Telegram links are always under the input.

## 3. Pricing

1. The visitor switches **Pay once / Pay in 3 parts**; prices swap in place.
2. On the Ukrainian page the New Year prices show until 31.12.2026 23:59 Kyiv time; after that the browser switches to the January prices.
3. Clicking a plan's button presets `goal` and `pay` in the form and scrolls to it.
4. The studio later sees the plan and the exact price the visitor saw (e.g. `₴30 000 · новорічна ціна`).

## 4. Chat widget

```mermaid
sequenceDiagram
  actor V as Visitor
  participant W as Chat widget
  participant S as /api/chat
  participant M as Gemini
  W-->>V: Greeting bubble (once per visit)
  V->>W: Opens chat, taps a starter or types
  W->>S: Last 12 messages + page language
  S->>S: Same origin? Under 8/min? Valid?
  S->>M: Question + facts from the page copy
  M-->>S: Answer (streamed)
  S-->>W: Plain-text stream
  W-->>V: Answer appears word by word
  Note over W,V: On error the question goes back into the field for a one-tap retry
```

- Answers only from the page's facts and the FAQ; the reply follows the language the visitor typed in.
- The conversation is kept for the visit and sent along with the form, so the studio gets a one or two line summary of what was asked.

## 5. Contact form

Fields: **Name**, **country code + phone**, **e-mail** (plus hidden: locale, plan, pay mode, source, chat, honeypot, time on page).

```mermaid
sequenceDiagram
  actor V as Visitor
  participant F as Form script
  participant A as actions.contact
  participant AT as Airtable
  participant TG as Studio Telegram group
  participant E as Resend
  V->>F: Fills in, clicks Send
  F->>F: Native validation, localized inline errors
  F->>A: Form data (button shows loading)
  A->>A: Zod check, honeypot, at least 3 s on page
  par Delivery
    A->>AT: Create lead (Status = New)
    A->>TG: 🆕 New lead: name, phone, e-mail, plan, source, chat summary
  end
  A->>E: Auto-reply in the visitor's language
  A-->>F: ok + Telegram link
  F-->>V: Thank-you card (same height), focus moves to it
```

| Outcome | What the visitor sees |
| --- | --- |
| Field invalid in the browser | Inline error, focus on the field, errors clear as soon as it's fixed |
| Server rejects a field | Same inline error on that field |
| Both channels failed / offline | Error message with the studio e-mail; values stay; focus back on the button |
| Success | Thank-you card with an **Open in Telegram** button; auto-reply e-mail on its way |
| Bot (honeypot or under 3 s) | Fake success, nothing delivered |

## 6. Telegram bot

The visitor taps **Open in Telegram** (on the thank-you card or in the e-mail). The link carries the lead id, so the bot knows who they are.

```mermaid
stateDiagram-v2
  [*] --> Linked: /start leadId
  Linked --> slot: "Thanks, {name}!" + Q1
  slot --> business
  business --> site
  site --> budget
  budget --> timing
  timing --> done: summary to studio
  done --> Review: "Is everything correct?"
  Review --> [*]: All good
  Review --> slot: Start over (changes shown in bold)
```

The five questions, each with option buttons, **Other** (type an answer) and **Skip**:

1. **Call slot**: when to call
2. **Business**: what they do
3. **Current site**: link or none
4. **Budget**
5. **Timing**

Edge cases:

- **Comes back mid-questionnaire** (`/start` again): picks up at the current question, with a Start over button.
- **Comes back after finishing**: sees their answers with All good / Start over.
- **On a redo**: a Finish now button ends early.
- **Types a question with no questionnaire running**: the bot answers it from the site's facts (same knowledge as the chat) and points to the form.
- **Opens the bot with no lead**: a hello with a link to the site.

## 7. What the studio receives

| When | Where | Content |
| --- | --- | --- |
| Form sent | Telegram group | 🆕 New lead: language, name, phone, e-mail, plan and price, source, chat summary, page |
| Form sent | Airtable | New record, Status = New |
| Questionnaire finished | Telegram group | 📋 Questionnaire: name, phone, the five answers, and a 3-line 🤖 brief (likely need, best package, two questions to ask on the call) |
| Questionnaire redone | Telegram group | 📋 Questionnaire (updated), changed answers in bold |
| Each step | Airtable | Answers saved on the same record |

Then a team member calls the visitor in the slot they picked.

## Drop-off points to watch

- **Page → form**: tracked by PostHog (after consent), including which plan was picked.
- **Thank-you → Telegram**: visitors who never open the bot only get a call, without the questionnaire.
- **Mid-questionnaire**: abandoned answers stay in Airtable, but the studio gets no message.
- **No JavaScript**: the form needs JS (pages are static); the promo prices stay visible.
