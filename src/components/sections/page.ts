/**
 * Page modules (`src/content/pages/<route-key>.ts`) and their validation.
 *
 * A page module exports `page`, `order`, `sections` and, for a
 * `with_sidebar` page, `sidebar`. Section ids are keys, never positions, so a
 * field path (`sections.features_2.data.heading`) survives reordering
 * (tagger SECTION-CONTRACT §2).
 *
 * Validation runs at build time and throws: an unknown type or variant, data
 * that fails its schema, or an id that is placed twice or not at all fails
 * the build rather than rendering a placeholder.
 */
import { z } from 'astro/zod';
import { catalog, schemas } from './registry';
import { tone as toneSchema, type SectionType } from './schemas';

export interface Section {
  type: string;
  variant?: string;
  /** Background and ink: 'default' (the look decides), 'light', 'dark' or 'brand'. */
  tone?: string;
  data: unknown;
}

// Loose on purpose: page modules are plain data written by the pipeline (no
// `as const`), so literals arrive as `string`. resolvePage validates them.
export interface PageModule {
  page: { title: string; description: string; layout?: string; noindex?: boolean };
  order: readonly string[];
  sidebar?: readonly string[];
  sections: Record<string, Section>;
}

export interface ResolvedSection {
  id: string;
  type: SectionType;
  variant: string;
  tone: string;
  data: unknown;
  component: (typeof catalog)[SectionType]['component'];
}

/** snake_case, no dots or hyphens; `global_` is reserved for layout globals. */
const SECTION_ID = /^[a-z][a-z0-9_]*$/;

const pageMeta = z
  .object({
    title: z.string().min(1),
    description: z.string(),
    layout: z.enum(['default', 'with_sidebar']).optional(),
    noindex: z.boolean().optional(),
  })
  .strict();

function fail(where: string, message: string): never {
  throw new Error(`[sections] ${where}: ${message}`);
}

/**
 * `lookVariants` (src/looks/looks.ts) fills in a section left on 'default':
 * the active look decides how it renders. An explicit variant always wins.
 */
export function resolvePage(
  mod: PageModule,
  where: string,
  lookVariants: Partial<Record<SectionType, string>> = {},
) {
  const meta = pageMeta.safeParse(mod.page);
  if (!meta.success) fail(where, `page: ${meta.error.issues.map((i) => i.message).join('; ')}`);

  const withSidebar = mod.page.layout === 'with_sidebar';
  if (mod.sidebar && !withSidebar)
    fail(where, "`sidebar` is set but page.layout is not 'with_sidebar'");

  const placed = [...mod.order, ...(withSidebar ? (mod.sidebar ?? []) : [])];
  const seen = new Set<string>();
  for (const id of placed) {
    if (seen.has(id)) fail(where, `section "${id}" is placed more than once`);
    seen.add(id);
  }
  for (const id of Object.keys(mod.sections)) {
    if (!seen.has(id))
      fail(where, `section "${id}" is in \`sections\` but not in \`order\` or \`sidebar\``);
  }

  const resolve = (id: string): ResolvedSection => {
    if (!SECTION_ID.test(id) || id.startsWith('global_')) {
      fail(where, `section id "${id}" must be snake_case and must not start with "global_"`);
    }
    const section = mod.sections[id];
    if (!section) fail(where, `\`order\` lists "${id}" but \`sections\` has no entry for it`);
    if (!(section.type in catalog))
      fail(where, `section "${id}" has unknown type "${section.type}"`);
    const type = section.type as SectionType;
    const asked = section.variant ?? 'default';
    const variant = asked === 'default' ? (lookVariants[type] ?? 'default') : asked;
    if (!catalog[type].variants.includes(variant)) {
      fail(
        where,
        `section "${id}" (${type}) has unknown variant "${variant}"; allowed: ${catalog[type].variants.join(', ')}`,
      );
    }
    const tone = section.tone ?? 'default';
    if (!toneSchema.safeParse(tone).success) {
      fail(
        where,
        `section "${id}" (${type}) has unknown tone "${tone}"; allowed: ${toneSchema.options.join(', ')}`,
      );
    }
    const parsed = schemas[type].safeParse(section.data);
    if (!parsed.success) {
      const issues = parsed.error.issues.map(
        (i) => `${i.path.join('.') || '(data)'}: ${i.message}`,
      );
      fail(where, `section "${id}" (${type}) data is invalid: ${issues.join('; ')}`);
    }
    return { id, type, variant, tone, data: parsed.data, component: catalog[type].component };
  };

  return {
    meta: meta.data,
    main: mod.order.map(resolve),
    sidebar: withSidebar ? (mod.sidebar ?? []).map(resolve) : [],
  };
}
