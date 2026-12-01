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
  // Workers AI (the chat's second model) has no local version: with `CF_REMOTE=1 npm run dev` (after
  // `wrangler login`) dev talks to the real binding; without it the dev server needs no Cloudflare login.
  adapter: cloudflare({
    imageService: 'compile',
    remoteBindings: process.env.CF_REMOTE === '1',
  }),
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
      AIRTABLE_TOKEN: secret(),
      AIRTABLE_BASE_ID: secret(),
      RESEND_API_KEY: secret(),
      MAIL_FROM: secret(),
      // Chat widget (/api/chat): Gemini key from aistudio.google.com/apikey.
      GOOGLE_GENERATIVE_AI_API_KEY: secret(),
      // Which model answers the chat: Gemini Flash or Workers AI (Gemma, no key). See lib/chat-model.ts.
      CHAT_PROVIDER: envField.enum({
        values: ['google', 'workers'],
        context: 'server',
        access: 'public',
        default: 'google',
      }),
      // GA4 measurement id (G-...). Unset = no banner, no gtag. Public: it ends up in the page anyway.
      PUBLIC_GA_ID: envField.string({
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
