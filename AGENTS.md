# AGENTS.md — GA Roofer Template Bold

Instructions for coding agents (Cursor, Claude Code, Codex, Antigravity) customizing this Astro starter.

## File Map
- `src/site.config.ts` — single source of truth for business name, `businessType`, contact details, `hours`, `serviceArea.places`, `services`, and social links (generates JSON-LD schema and `/llms.txt`).
- `src/facts/lists.ts` — valid `businessTypes` and `placeKinds` IDs (`city`, `county`, `state`, `region`, `zip`).
- `src/styles/global.css` — brand palette tokens (`@theme`, `[data-theme='dark']`, `--color-footer-accent`). Keep `siteConfig.lookPalette = false` so color edits take effect.
- `src/content/pages/*.ts` — page metadata and section payloads.
- `src/content/articles/*.md` — starter blog/guide articles.
- `src/components/sections/Contact.astro` — bare contact form (`<form name="contact" method="POST">` with `_ga_hp` honeypot).
- `public/images/` — site photos referenced by page modules.
- `public/_headers` & `netlify.toml` — static security and caching headers (no `noindex`).

## Hard Invariants
1. **Business Facts v1 rules (`src/site.config.ts`):**
   - `businessType` must be an `id` from `src/facts/lists.ts` (or `""`).
   - `hours` rows must use lowercase 2-letter day codes (`mo`, `tu`, `we`, `th`, `fr`, `sa`, `su`), 24-hour `HH:MM` times, `opens !== closes` when open, boolean `closed`, and unique kebab-case `id` values.
   - `serviceArea.places` rows must use unique kebab-case `id` and a valid `kind` from `src/facts/lists.ts`.
   - `services` rows must have unique kebab-case `id`, non-empty `name`, and `description`.
2. **Do not delete section registry files:** `src/components/sections/registry.ts` statically imports every `src/components/sections/*.astro` component. Keep all referenced section components intact.
3. **Contact form wiring:** Before modifying `src/components/sections/Contact.astro`, ask the user which form backend they want:
   - Netlify Forms (`data-netlify="true" netlify-honeypot="_ga_hp"` + hidden `form-name`)
   - Formspree / Web3Forms (`action="..."`)
   - Growth Automations free CRM embed on their own host
4. **Keep search indexing enabled:** never add a `noindex` HTTP header to `public/_headers` or `netlify.toml` for a live site.

## Always Finish With
```bash
npm run test:facts && npm run build
```
