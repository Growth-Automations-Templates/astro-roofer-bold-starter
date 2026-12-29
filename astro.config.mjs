// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { isUnlisted } from './src/components/seo/unlisted.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com', // Update for each project

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline an asset. Astro would otherwise inline small hoisted
      // `<script>` modules straight into the HTML, and the portal serves these
      // sites under `script-src 'self'`, which blocks every inline script —
      // silently taking out the mobile menu, the theme toggle and the scroll
      // header. Writing them to /_astro/*.js costs a request each and keeps
      // the CSP strict enough to stop a <script> injected via scraped content.
      assetsInlineLimit: 0,
    },
  },

  // The tagger's fixture page is never listed.
  integrations: [
    sitemap({ filter: (page) => !isUnlisted(page) }),
  ],

  image: {
    // Allow remote images from these domains if needed
    domains: ['images.unsplash.com'],
  },
});
