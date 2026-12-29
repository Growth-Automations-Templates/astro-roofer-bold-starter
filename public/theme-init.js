// Applies the stored (or system) theme before first paint, so the page never
// flashes the wrong one.
//
// This lives in public/ and is loaded as an external, render-blocking script
// rather than inlined in <head>. The portal serves every site under a
// Content-Security-Policy of `script-src 'self'` (plus one partner origin on
// hosted sites) as a prompt-injection backstop: scraped content becomes page
// content, so an injected <script> must never execute. Inline scripts are
// blocked wholesale under that policy, and neither 'unsafe-inline' nor
// per-script hashes can distinguish ours from an injected one.
//
// Keep this file dependency-free and synchronous. It runs before <body>.
//
// DEFAULT_THEME is the theme a first-time visitor gets: 'system' follows their
// device, 'light' or 'dark' pins it. A site rebuilt in its source colours has
// one scheme its owner chose and one that was derived from it, so the build
// pins the default to the owner's (cleanersV2 rewrites the line below; keep it
// on one line, in this form). The visitor's own choice, once made with the
// toggle, always wins.
var DEFAULT_THEME = 'system';
(function () {
  var theme;
  try {
    theme = localStorage.getItem('theme');
  } catch {
    // Private mode / blocked storage: fall through to the default.
    theme = null;
  }
  var fallback = DEFAULT_THEME;
  if (fallback !== 'light' && fallback !== 'dark') {
    fallback = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  // Read by the layout when it restores the theme after a page swap.
  window.__themeDefault = fallback;
  if (theme !== 'light' && theme !== 'dark') {
    theme = fallback;
  }
  document.documentElement.dataset.theme = theme;
})();
