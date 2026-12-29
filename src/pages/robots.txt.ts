import type { APIRoute } from 'astro';

// Allows every crawler and names the sitemap. The sitemap line needs an
// absolute URL, so it follows `site` in astro.config.mjs, the same origin the
// sitemap itself lists pages under. Pages that must stay out of search carry
// their own noindex meta tag (see BaseLayout), which a robots.txt Disallow
// would stop a crawler from ever reading.
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (site) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
