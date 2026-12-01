// Bindings from wrangler.jsonc, read with `import { env } from 'cloudflare:workers'`. Declared by hand
// for the one the chat uses instead of generating the full runtime types with `wrangler types`.
declare module 'cloudflare:workers' {
  export const env: {
    /** Rate Limiting binding, per IP. Optional: missing outside the Cloudflare runtime. */
    CHAT_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  };
}
