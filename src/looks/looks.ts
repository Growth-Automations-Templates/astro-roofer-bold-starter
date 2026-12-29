/**
 * Looks: a named design applied over the section catalog without changing any
 * section's DOM, so a look never needs tagging.
 *
 * A look is
 *   - tokens, fonts, shape and section tone: CSS in src/styles/looks.css,
 *     scoped to `[data-look="<id>"]` on <html>;
 *   - `variants`: the variant each section type renders when a page leaves it
 *     on 'default'. A variant a page sets explicitly always wins, so an owner's
 *     choice survives a look change.
 *
 * A site picks its look with `siteConfig.look` ('' = the base template).
 * Origins are recorded in cleanersV2
 * docs/research/2026-11-template-design-harvest/README.md §1.
 */
import type { SectionType } from '@components/sections/schemas';

export interface Look {
  label: string;
  /** The in-house template the design came from. Full sources, kept out of
   *  shipped sites: cleanersV2 docs/research/2026-11-template-design-harvest/. */
  origin: string;
  /** Industries the look suits beyond its origin. */
  suits: readonly string[];
  variants: Partial<Record<SectionType, string>>;
}

export const looks = {
  'rounded': {
    label: 'Rounded',
    origin: 'in-house hvac template',
    suits: [
      'plumbing',
      'electrical',
      'solar',
      'pest control',
      'pool service',
      'appliance repair',
      'cleaning',
    ],
    variants: {
      hero: 'centered',
      features: 'overlay',
      image_text: 'split_reverse',
      steps: 'cards',
      stats: 'compact',
      testimonials: 'split',
      gallery: 'mosaic',
      cta: 'compact',
      team: 'cards',
      pricing: 'cards',
      blog_posts: 'cards',
    },
  },
  'rustic': {
    label: 'Rustic',
    origin: 'in-house carpenter template',
    suits: [
      'roofing',
      'handyman',
      'welding',
      'auto repair',
      'general contractor',
      'flooring',
      'fencing',
    ],
    variants: {
      hero: 'overlay',
      page_header: 'overlay',
      features: 'cards',
      image_text: 'split',
      steps: 'cards',
      stats: 'compact',
      testimonials: 'cards',
      team: 'cards',
      gallery: 'compact',
      cta: 'compact',
      contact: 'split',
      pricing: 'cards',
      blog_posts: 'cards',
    },
  },
  'zen': {
    label: 'Zen',
    origin: 'in-house martial arts template',
    suits: ['yoga', 'tea house', 'spa', 'acupuncture', 'sushi and ramen', 'dance studio'],
    variants: {
      hero: 'overlay',
      page_header: 'overlay',
      features: 'compact',
      image_text: 'split',
      steps: 'timeline',
      stats: 'compact',
      testimonials: 'centered',
      team: 'cards',
      gallery: 'mosaic',
      logos: 'compact',
      pricing: 'cards',
      cta: 'overlay',
      blog_posts: 'cards',
    },
  },
  'bold': {
    label: 'Bold',
    origin: 'in-house roofer template',
    suits: ['gutters', 'siding', 'plumbing', 'pest control', 'garage doors', 'pressure washing'],
    variants: {
      hero: 'overlay',
      page_header: 'overlay',
      features: 'cards',
      image_text: 'split',
      steps: 'cards',
      stats: 'compact',
      testimonials: 'cards',
      team: 'cards',
      gallery: 'mosaic',
      logos: 'compact',
      cta: 'compact',
      contact: 'split',
      pricing: 'cards',
      blog_posts: 'cards',
    },
  },
  'sport': {
    label: 'Sport',
    origin: 'in-house auto repair template',
    suits: [
      'towing',
      'tire shop',
      'auto body',
      'motorcycle repair',
      'fleet service',
      'machine shop',
    ],
    variants: {
      hero: 'overlay',
      page_header: 'overlay',
      features: 'cards',
      image_text: 'split',
      steps: 'timeline',
      stats: 'compact',
      testimonials: 'cards',
      team: 'cards',
      gallery: 'cards',
      cta: 'split',
      contact: 'split',
      pricing: 'cards',
      blog_posts: 'cards',
    },
  },
} satisfies Record<string, Look>;

export type LookId = keyof typeof looks;

const warned = new Set<string>();

/**
 * The look id to render: `id` when this site has it, otherwise '' (the base template).
 * An unknown id is a build warning, never an error: owners can save `siteConfig.look`
 * from the editor, and one typo must not break their build (agreed with the tagger 2026-11-30).
 */
export function resolveLook(id: string | undefined): LookId | '' {
  if (!id) return '';
  if (id in looks) return id as LookId;
  if (!warned.has(id)) {
    warned.add(id);
    console.warn(
      `[looks] unknown look "${id}", using the base template; known: ${Object.keys(looks).join(', ')}`,
    );
  }
  return '';
}

/** The variant map for a look id; empty for '' (the base template) or an unknown id. */
export function lookVariants(id: string | undefined): Look['variants'] {
  const look = resolveLook(id);
  return look ? looks[look].variants : {};
}
