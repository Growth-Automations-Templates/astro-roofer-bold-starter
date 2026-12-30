# GA Roofer Template Bold

Free open-source Astro local-business website template (GA Roofer Template Bold) with structured LocalBusiness schema, /llms.txt, and fast static performance.

[Live Demo](https://ga-theme-ga-roofer-template-bold.growthautomations.app) · [Try Editing Live (No Signup)](https://growthautomations.com/templates/ga-roofer-template-bold?utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter#try-editing) · [Launch Free on Growth Automations (1 Click)](https://growthautomations.com/start?template=ga-roofer-template-bold&utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter) · [Template Details](https://growthautomations.com/templates/ga-roofer-template-bold?utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https%3A%2F%2Fgithub.com%2FGrowth-Automations-Templates%2Fastro-roofer-bold-starter)

> **Zero lock-in:** MIT-licensed static Astro code you own completely. Clone it and host anywhere (Netlify, Cloudflare Pages, Vercel) — or launch the same template free on [Growth Automations](https://growthautomations.com/start?template=ga-roofer-template-bold&utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter) if you want a visual editor, Contacts CRM, booking calendar, and spam-filtered lead capture without touching code.

---

## 5-Minute Self-Host Quickstart

### 1. Install & Run Locally
```bash
npm install
npm run dev
```

### 2. Edit Your Business Facts (`src/site.config.ts`)
Update `siteConfig` with your real business name, `businessType` (valid IDs live in `src/facts/lists.ts`), phone, email, address, 24-hour `hours`, `serviceArea.places`, and `services`.
- The site automatically builds `LocalBusiness` JSON-LD structured data and `/llms.txt` directly from `siteConfig`.
- Run `npm run test:facts` to validate hours, day codes, and required keys before deploying.

### 3. Rebrand Colors & Typography (`src/styles/global.css`)
`siteConfig.lookPalette` is set to `false`, so every brand color token in `src/styles/global.css` (`@theme`, `[data-theme='dark']`, `--color-footer-accent`) takes effect immediately.

### 4. Customize Pages, Articles & Photos
- Page copy and section order: `src/content/pages/*.ts`
- Starter articles: `src/content/articles/*.md`
- Photos: replace files in `public/images/`

### 5. Wire the Contact Form (`src/components/sections/Contact.astro`)
This starter ships a clean, zero-dependency `<form name="contact" method="POST">` with a `_ga_hp` honeypot field. Pick whichever backend fits your stack:

- **Option A — Netlify Forms:**
  Add `data-netlify="true" netlify-honeypot="_ga_hp"` to the `<form>` tag and add `<input type="hidden" name="form-name" value="contact" />` inside it.
- **Option B — Formspree or Web3Forms:**
  Add `action="https://formspree.io/f/YOUR_FORM_ID"` (or your Web3Forms endpoint + access key) to the `<form>` tag.
- **Option C — Free Growth Automations CRM Forms, Booking & Chat on Your Own Host:**
  Keep hosting on Netlify or Cloudflare Pages and connect free spam-filtered forms, two-way booking, and auto-stop follow-ups via [Connect Your Own Website](https://growthautomations.com/start?path=own-site&utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter).

### 6. Social Links, Analytics & Verification
- Add social profile URLs under `siteConfig.social` (drives footer icons and `sameAs` schema).
- Add GA4, Plausible, or Google Search Console verification tags in `src/layouts/BaseLayout.astro`.
- Before deploying, verify everything builds cleanly:
  ```bash
  npm run test:facts && npm run build
  ```

## Included Growth Playbook

This starter includes the paired free Strategy Pack blueprint (**Roofing Launch Pack**, v1) in [`playbook/PLAYBOOK.md`](./playbook/PLAYBOOK.md) and [`playbook/strategy-pack.json`](./playbook/strategy-pack.json) — forms, booking flow, follow-up scripts, and checklists you can copy manually or install in 1 click on a free Growth Hub Slot.

## Using an AI Coding Agent?

See [`AGENTS.md`](./AGENTS.md) (and [`CLAUDE.md`](./CLAUDE.md)) for safe customization rules for Cursor, Claude Code, Codex, and Antigravity, plus our [free guides & walkthroughs](https://growthautomations.com/guides?utm_source=github&utm_medium=template&utm_campaign=astro-roofer-bold-starter).

## License

MIT — see [`LICENSE`](./LICENSE).
