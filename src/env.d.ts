// Bindings from wrangler.jsonc, read with `import { env } from 'cloudflare:workers'`. Declared by hand
// for the two the chat uses instead of generating the full runtime types with `wrangler types`.
declare module 'cloudflare:workers' {
  export const env: {
    /** Workers AI (Ai). Optional: missing when the dev server runs without the Cloudflare runtime. */
    AI?: import('workers-ai-provider').WorkersAISettings['binding'];
    /** Rate Limiting binding, per IP. */
    CHAT_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  };
}
