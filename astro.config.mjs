// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: replace with Serhii's domain (M8). Sitemap and canonical URLs need it.
  site: 'https://mavpy.mavpy-studio.workers.dev',
  // Pages stay static (prerendered); only routes that opt out (form action, Telegram webhook, chat) run
  // in the Worker. `compile` optimizes images with sharp at build time (no Cloudflare Images binding).
  adapter: cloudflare({ imageService: 'compile' }),
  // No Astro sessions used; without this the adapter provisions a KV namespace for them.
  session: false,
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Sitemap writes hreflang alternates for each page from the same locale list.
  integrations: [
    sitemap({ i18n: { defaultLocale: 'uk', locales: { uk: 'uk', en: 'en' } } }),
  ],
  // Lead delivery secrets, read through `astro:env/server` so they come from Cloudflare Worker
  // secrets in production and `.env` locally. Optional: a channel with missing config just counts as failed (see lib/leads.ts).
  env: {
    schema: {
      TELEGRAM_BOT_TOKEN: secret(),
      TELEGRAM_CHAT_ID: secret(),
      // Bot @username without the @: the visitor's "Open in Telegram" link (t.me/<name>?start=<leadId>).
      TELEGRAM_BOT_USERNAME: secret(),
      // Random string, also passed to setWebhook as secret_token; the webhook rejects requests without it.
      TELEGRAM_WEBHOOK_SECRET: secret(),
      // Trello board webhook (/api/trello) → dev group via @mavpy_dev_bot. DEV_TRELLO_SECRET is the
      // Power-Up app secret (trello.com/power-ups/admin), used to verify Trello's signature.
      DEV_TG_BOT_TOKEN: secret(),
      DEV_TG_CHAT_ID: secret(),
      DEV_TRELLO_SECRET: secret(),
      // /task in the dev group (/api/dev-bot): Trello key + token to create cards, and the random
      // secret_token passed to setWebhook for @mavpy_dev_bot.
      DEV_TRELLO_KEY: secret(),
      DEV_TRELLO_TOKEN: secret(),
      DEV_TG_WEBHOOK_SECRET: secret(),
      AIRTABLE_TOKEN: secret(),
      AIRTABLE_BASE_ID: secret(),
      // Chat widget (/api/chat): Gemini key from aistudio.google.com/apikey.
      GOOGLE_GENERATIVE_AI_API_KEY: secret(),
      // PostHog project API key (phc_..., EU cloud). Unset = no banner, no analytics. Public by design.
      PUBLIC_POSTHOG_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
      AIRTABLE_TABLE: envField.string({
        context: 'server',
        access: 'secret',
        default: 'Leads',
      }),
    },
  },
  // One-page site: inlining the CSS saves a render-blocking round trip before first paint.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
    // Prerendering runs in workerd, where Date is frozen at 1970; the config runs in Node.
    define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  },
});

function secret() {
  return envField.string({
    context: 'server',
    access: 'secret',
    optional: true,
  });
}
