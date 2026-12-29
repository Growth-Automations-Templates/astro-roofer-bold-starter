/**
 * Business facts, version 1: the shape of the facts in `src/site.config.ts`,
 * the build check that the file has it, and the three things the template
 * makes from them: the readable hours (footer and contact section), the
 * business markup (schema.org JSON-LD) and `/llms.txt`.
 *
 * Contract: cleanersV2 `docs/BUSINESS_FACTS.md`, agreed by the portal and the
 * tagger on 2026-12-01. The rules that matter here:
 * - every key is always in the file, empty when unknown. An empty value is
 *   left out of the page, the markup and /llms.txt, never out of the file;
 * - every row of `hours`, `serviceArea.places` and `services` has every key
 *   and a stable `id`;
 * - an hours row is one of three kinds, decided by its values (`rowKind`).
 *   An invalid row is skipped with a build warning, never a failed build:
 *   owners save this file from the portal.
 */
import { z } from 'astro/zod';
import { businessTypes, placeKinds } from './lists';

export const FACTS_VERSION = 1;

/** Day codes, in week order. Fixed by the contract. */
export const DAYS = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'] as const;
export type DayCode = (typeof DAYS)[number];

export interface HoursRow {
  id: string;
  days: DayCode[];
  /** 24-hour `HH:MM`, or '' for a closed or note-only row. */
  opens: string;
  closes: string;
  closed: boolean;
  /** A note shown beside the times; on its own, the whole row. */
  label: string;
}

export interface Place {
  id: string;
  name: string;
  /** An id from `placeKinds`. */
  kind: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
}

export interface SiteConfig {
  factsVersion: number;
  /** Drives `<html lang>`. */
  language: string;
  name: string;
  tagline: string;
  description: string;
  /** The live site's address: the markup's `url`, and the base for its logo. */
  url: string;
  /** An id from `businessTypes`, or ''. */
  businessType: string;
  look: string;
  lookPalette: boolean;
  logo: { src: string; alt: string };
  contact: {
    phone: string;
    email: string;
    address: { street: string; city: string; state: string; zip: string; country: string };
  };
  social: Record<string, string>;
  hours: HoursRow[];
  serviceArea: { places: Place[] };
  services: Service[];
  navigation: { label: string; href: string }[];
  footerLinks: { id: string; heading: string; links: { label: string; href: string }[] }[];
  footer: { contactHeading: string; hoursHeading: string; legal: string };
}

// ---------------------------------------------------------------------------
// The build check: the file has every version 1 key, with the right types.
// Values are not judged here (an invalid hours row is skipped, not fatal).

const row = <T extends z.ZodRawShape>(shape: T) => z.array(z.object(shape).strict());

const factsSchema = z.object({
  factsVersion: z.literal(FACTS_VERSION),
  language: z.string(),
  name: z.string(),
  description: z.string(),
  url: z.string(),
  businessType: z.string(),
  contact: z.object({
    phone: z.string(),
    email: z.string(),
    address: z
      .object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        zip: z.string(),
        country: z.string(),
      })
      .strict(),
  }),
  hours: row({
    id: z.string(),
    days: z.array(z.string()),
    opens: z.string(),
    closes: z.string(),
    closed: z.boolean(),
    label: z.string(),
  }),
  serviceArea: z
    .object({ places: row({ id: z.string(), name: z.string(), kind: z.string() }) })
    .strict(),
  services: row({ id: z.string(), name: z.string(), description: z.string() }),
});

const checked = new WeakSet<object>();
const warned = new Set<string>();

function warn(message: string) {
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(`[facts] ${message}`);
}

/**
 * Fails the build when site.config.ts is not business facts version 1: a
 * missing key gives the editor nowhere to save. A site on the older shape
 * (free-text hours, no `factsVersion`) needs the cleanersV2 upgrade step.
 */
export function checkFacts(cfg: SiteConfig): void {
  if (checked.has(cfg)) return;
  const result = factsSchema.safeParse(cfg);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('; ');
    throw new Error(
      `[facts] src/site.config.ts is not business facts version ${FACTS_VERSION}: ${issues}. ` +
        'A site on the older shape is upgraded with cleanersV2 tools/pipeline/upgrade_v3_site.py.',
    );
  }
  for (const [list, rows] of [
    ['hours', cfg.hours],
    ['serviceArea.places', cfg.serviceArea.places],
    ['services', cfg.services],
  ] as const) {
    const seen = new Set<string>();
    for (const r of rows) {
      if (!r.id) warn(`${list}: a row has no id`);
      else if (seen.has(r.id)) warn(`${list}: id "${r.id}" is used twice`);
      seen.add(r.id);
    }
  }
  checked.add(cfg);
}

// ---------------------------------------------------------------------------
// Hours

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export type RowKind = 'times' | 'closed' | 'note';

/**
 * Which of the three kinds a row is, or null when it is invalid:
 * - times: `opens` and `closes` both set (closes earlier = past midnight;
 *   00:00 to 23:59 = open 24 hours); `label` is an optional note beside them;
 * - closed: `closed: true`, no times; `label` optional;
 * - note: no times, not closed, `label` set ("Storm emergencies only").
 * Invalid: no days; only one time; times and `closed`; nothing at all; a time
 * that is not `HH:MM`; a day code not in DAYS.
 */
export function rowKind(r: HoursRow): RowKind | null {
  if (r.days.length === 0 || r.days.some((d) => !DAYS.includes(d))) return null;
  const hasTimes = Boolean(r.opens || r.closes);
  if (r.closed) return hasTimes ? null : 'closed';
  if (hasTimes) {
    return TIME.test(r.opens) && TIME.test(r.closes) && r.opens !== r.closes ? 'times' : null;
  }
  return r.label.trim() ? 'note' : null;
}

/** The valid rows, with their kind. Invalid rows are skipped with a warning. */
export function validHours(hours: HoursRow[]): { row: HoursRow; kind: RowKind }[] {
  const out: { row: HoursRow; kind: RowKind }[] = [];
  for (const r of hours) {
    const kind = rowKind(r);
    if (kind) out.push({ row: r, kind });
    else warn(`hours: row "${r.id}" is not valid and is left out of the page and the markup`);
  }
  return out;
}

const DAY_NAMES: Record<DayCode, [short: string, long: string, schema: string]> = {
  mo: ['Mon', 'Monday', 'Monday'],
  tu: ['Tue', 'Tuesday', 'Tuesday'],
  we: ['Wed', 'Wednesday', 'Wednesday'],
  th: ['Thu', 'Thursday', 'Thursday'],
  fr: ['Fri', 'Friday', 'Friday'],
  sa: ['Sat', 'Saturday', 'Saturday'],
  su: ['Sun', 'Sunday', 'Sunday'],
};

/** "Monday", "Mon – Fri", "Mon, Wed, Fri", "Mon – Wed, Sat". */
export function daysText(days: DayCode[]): string {
  const sorted = DAYS.filter((d) => days.includes(d));
  if (sorted.length === 1) return DAY_NAMES[sorted[0]][1];
  const runs: DayCode[][] = [];
  for (const d of sorted) {
    const last = runs[runs.length - 1];
    if (last && DAYS.indexOf(d) === DAYS.indexOf(last[last.length - 1]) + 1) last.push(d);
    else runs.push([d]);
  }
  return runs
    .map((r) =>
      r.length >= 3
        ? `${DAY_NAMES[r[0]][0]} – ${DAY_NAMES[r[r.length - 1]][0]}`
        : r.map((d) => DAY_NAMES[d][0]).join(', '),
    )
    .join(', ');
}

/** "08:00" → "8:00 AM" for English, unchanged otherwise. */
function clock(hhmm: string, language: string): string {
  if (!language.toLowerCase().startsWith('en')) return hhmm;
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

function timeText(r: HoursRow, kind: RowKind, language: string): string {
  const note = r.label.trim();
  if (kind === 'note') return note;
  let text: string;
  if (kind === 'closed') text = 'Closed';
  else if (r.opens === '00:00' && r.closes === '23:59') text = 'Open 24 hours';
  else text = `${clock(r.opens, language)} – ${clock(r.closes, language)}`;
  return note ? `${text} · ${note}` : text;
}

/** The rows as the footer and the contact section show them. */
export function hoursDisplay(
  hours: HoursRow[],
  language: string,
): { id: string; days: string; time: string }[] {
  return validHours(hours).map(({ row: r, kind }) => ({
    id: r.id,
    days: daysText(r.days),
    time: timeText(r, kind, language),
  }));
}

// ---------------------------------------------------------------------------
// Business markup

/** Drops '', undefined, null and empty arrays, so an unknown fact is left out. */
function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(
      ([, v]) => v !== '' && v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0),
    ),
  ) as Partial<T>;
}

export function businessTypeOf(cfg: SiteConfig) {
  if (!cfg.businessType) return undefined;
  const type = businessTypes.find((t) => t.id === cfg.businessType);
  if (!type) warn(`unknown businessType "${cfg.businessType}", using LocalBusiness`);
  return type;
}

export function placeKindOf(place: Place) {
  const kind = placeKinds.find((k) => k.id === place.kind);
  if (!kind && place.kind) warn(`serviceArea: unknown kind "${place.kind}" on "${place.id}"`);
  return kind;
}

function absolute(path: string, base: string): string | undefined {
  if (!path) return undefined;
  try {
    return new URL(path, base || undefined).href;
  } catch {
    return undefined;
  }
}

/**
 * schema.org JSON-LD for the business. `site` (astro.config `site`) is the
 * fallback base for the logo when `url` is empty.
 */
export function businessSchema(cfg: SiteConfig, site?: URL): Record<string, unknown> {
  const base = cfg.url || site?.href || '';
  const a = cfg.contact.address;
  const hasAddress = Boolean(a.street || a.city || a.state || a.zip);
  const logo = absolute(cfg.logo.src, base);

  const openingHoursSpecification = validHours(cfg.hours)
    .filter(({ kind }) => kind !== 'note')
    .map(({ row: r, kind }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAYS.filter((d) => r.days.includes(d)).map((d) => DAY_NAMES[d][2]),
      // Closed all day: 00:00 to 00:00, the schema.org convention.
      opens: kind === 'closed' ? '00:00' : r.opens,
      closes: kind === 'closed' ? '00:00' : r.closes,
    }));

  const areaServed = cfg.serviceArea.places
    .filter((p) => p.name.trim())
    .map((p) => {
      const kind = placeKindOf(p);
      if (kind?.id === 'zip') {
        return {
          '@type': 'Place',
          address: compact({
            '@type': 'PostalAddress',
            postalCode: p.name,
            addressCountry: a.country,
          }),
        };
      }
      return { '@type': kind?.schemaType ?? 'Place', name: p.name };
    });

  const services = cfg.services.filter((s) => s.name.trim());

  return compact({
    '@context': 'https://schema.org',
    '@type': businessTypeOf(cfg)?.schemaType ?? 'LocalBusiness',
    name: cfg.name,
    description: cfg.description,
    url: cfg.url,
    logo,
    image: logo,
    telephone: cfg.contact.phone,
    email: cfg.contact.email,
    address: hasAddress
      ? compact({
          '@type': 'PostalAddress',
          streetAddress: a.street,
          addressLocality: a.city,
          addressRegion: a.state,
          postalCode: a.zip,
          addressCountry: a.country,
        })
      : undefined,
    openingHoursSpecification,
    areaServed,
    hasOfferCatalog: services.length
      ? {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: compact({ '@type': 'Service', name: s.name, description: s.description }),
          })),
        }
      : undefined,
    sameAs: Object.values(cfg.social).filter(Boolean),
  });
}

/** FAQPage JSON-LD for one page's questions, or null when it has none. */
export function faqSchema(
  questions: { question: string; answer: string }[],
): Record<string, unknown> | null {
  const qs = questions.filter((q) => q.question.trim() && q.answer.trim());
  if (qs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qs.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };
}
