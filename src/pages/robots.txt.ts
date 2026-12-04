import type { APIRoute } from 'astro';

// Rendered per request: only the canonical host (`site`, mavpy.dev) is indexable. workers.dev and
// branch previews serve the same pages, so they get Disallow and never compete in search results.
export const prerender = false;

export const GET: APIRoute = ({ site, url }) =>
  new Response(
    url.host === site?.host
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
