/**
 * Routes excluded from the sitemap and /llms.txt.
 * Any page that should stay out of search also sets `page.noindex`.
 */
export const UNLISTED = ['/looks/'];

/** True for a route path or full URL under any unlisted prefix. */
export function isUnlisted(pathOrUrl) {
  return UNLISTED.some((prefix) => pathOrUrl.includes(prefix));
}
