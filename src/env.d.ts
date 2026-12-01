// Bindings from wrangler.jsonc, read with `import { env } from 'cloudflare:workers'`. Declared by hand
// for the one the chat uses instead of generating the full runtime types with `wrangler types`.
// PostHog, set by the loader in Consent.astro once the visitor accepts cookies.
interface Window {
  posthog?: { capture(event: string, props?: Record<string, unknown>): void };
}

declare module 'cloudflare:workers' {
  export const env: {
    /** Rate Limiting binding, per IP. Optional: missing outside the Cloudflare runtime. */
    CHAT_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  };
}
