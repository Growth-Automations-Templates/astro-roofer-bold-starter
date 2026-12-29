import type { APIRoute } from 'astro';
import { siteConfig } from '../site.config';
import { businessTypeOf, checkFacts, hoursDisplay, placeKindOf } from '../facts/facts';
import { isUnlisted } from '../components/seo/unlisted.mjs';
import type { PageModule } from '../components/sections/page';

/**
 * /llms.txt: a plain Markdown summary of the business for AI assistants
 * (https://llmstxt.org), generated at build from site.config.ts and the page
 * modules. Published on every site by default. No AI search product documents
 * reading it, so it is cheap and automatic and promises nothing about ranking.
 *
 * A fact the site doesn't have leaves out its line, and an empty section is
 * left out whole. Pages: every page module except 404, noindex pages and the
 * unlisted routes the sitemap also skips. Links are built on `siteConfig.url`
 * (the live address, as in the business markup), falling back to `site` in
 * astro.config.mjs.
 */
const modules = import.meta.glob<PageModule>('../content/pages/*.ts', { eager: true });

/** Route key → path: `index` → `/`, `services--repair` → `/services/repair`. */
const routePath = (key: string) => (key === 'index' ? '/' : `/${key.split('--').join('/')}`);

/** One line, so a value can't break the Markdown structure. */
const line = (s: string) => s.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = ({ site }) => {
  checkFacts(siteConfig);
  const cfg = siteConfig;
  // The business's own address first, as in the business markup; then `site`.
  const base = cfg.url || site?.href;
  const href = (path: string) => (base ? new URL(path, base).href : path);
  const out: string[] = [`# ${line(cfg.name)}`, ''];

  if (cfg.description.trim()) out.push(`> ${line(cfg.description)}`, '');

  const facts: string[] = [];
  const type = businessTypeOf(cfg);
  if (type) facts.push(`- Type: ${type.label}`);
  const { phone, email, address: a } = cfg.contact;
  if (phone) facts.push(`- Phone: ${line(phone)}`);
  if (email) facts.push(`- Email: ${line(email)}`);
  const cityLine = [a.city, [a.state, a.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const address = [a.street, cityLine].filter(Boolean).join(', ');
  if (address) facts.push(`- Address: ${line([address, a.country].filter(Boolean).join(', '))}`);
  if (cfg.url) facts.push(`- Website: ${cfg.url}`);
  if (facts.length) out.push('## Contact', '', ...facts, '');

  const hours = hoursDisplay(cfg.hours, cfg.language);
  if (hours.length) out.push('## Hours', '', ...hours.map((h) => `- ${h.days}: ${h.time}`), '');

  const places = cfg.serviceArea.places.filter((p) => p.name.trim());
  if (places.length) {
    out.push('## Service area', '');
    for (const p of places) {
      const kind = placeKindOf(p);
      out.push(`- ${line(p.name)}${kind ? ` (${kind.label.toLowerCase()})` : ''}`);
    }
    out.push('');
  }

  const services = cfg.services.filter((s) => s.name.trim());
  if (services.length) {
    out.push('## Services', '');
    for (const s of services) {
      out.push(`- ${line(s.name)}${s.description.trim() ? `: ${line(s.description)}` : ''}`);
    }
    out.push('');
  }

  // Pages: home first, then the navigation's order, then the rest by path.
  const navOrder = cfg.navigation.map((n) => n.href.replace(/\/$/, '') || '/');
  const rank = (path: string) => {
    const i = navOrder.indexOf(path);
    return path === '/' ? -1 : i === -1 ? navOrder.length : i;
  };
  const pages = Object.entries(modules)
    .map(([file, mod]) => ({ path: routePath(file.replace(/^.*\/|\.ts$/g, '')), mod }))
    .filter(({ path, mod }) => path !== '/404' && !mod.page?.noindex && !isUnlisted(path))
    .sort((x, y) => rank(x.path) - rank(y.path) || x.path.localeCompare(y.path));

  if (pages.length) {
    out.push('## Pages', '');
    for (const { path, mod } of pages) {
      const desc = mod.page.description?.trim();
      out.push(`- [${line(mod.page.title)}](${href(path)})${desc ? `: ${line(desc)}` : ''}`);
    }
    out.push('');
  }

  // FAQ: every question of every placed faq section, each once.
  const seen = new Set<string>();
  const faq: string[] = [];
  for (const { mod } of pages) {
    const placed = [...(mod.order ?? []), ...(mod.sidebar ?? [])];
    for (const id of placed) {
      const section = mod.sections?.[id];
      if (section?.type !== 'faq') continue;
      const questions = (section.data as { questions?: { question: string; answer: string }[] })
        .questions;
      for (const q of questions ?? []) {
        const question = line(q.question ?? '');
        const answer = line(q.answer ?? '');
        if (!question || !answer || seen.has(question)) continue;
        seen.add(question);
        faq.push(`### ${question}`, '', answer, '');
      }
    }
  }
  if (faq.length) out.push('## FAQ', '', ...faq);

  return new Response(out.join('\n').trimEnd() + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
