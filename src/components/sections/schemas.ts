/**
 * Section data schemas: one per catalog type.
 *
 * These are the only description of each type's `data`. The build validates
 * every page module against them (SectionList.astro), the pipeline's LLM step
 * and pre-artifact check validate against them, and the tagger generates its
 * per-type scaffold templates from them. Change a shape here and nowhere else.
 *
 * Rules the tagger's save recipes depend on (docs/SECTION_CATALOG.md §2):
 * - list item `id`s are kebab-case, at most three words, unique in their list;
 * - nested list items never use `text` or `label` as a key;
 * - text is plain text; `body` is the only markdown field;
 * - optional text keys are always present, `''` when unset; booleans and lists
 *   are always written too (`[]` for an empty list). Only optional objects
 *   (`image`, `cta`) are omitted (tagger Wave 1 answers, 2026-11-27 §2).
 */
import { z } from 'astro/zod';

// ── Shared field shapes ─────────────────────────────────────

/** Kebab-case, 1-3 words. The tagger's identity keeps only three words. */
export const itemId = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+){0,2}$/, {
  message: 'item id must be kebab-case, at most three words (e.g. "free-estimates")',
});

const text = z.string().min(1);
/**
 * Optional text: the key is always written, `''` when unset (tagger, 2026-10-16).
 * The portal's save can fill `eyebrow: ''` but fails with `export_path_not_found`
 * on a missing key, so an omitted key could never be added in the CMS. Optional
 * objects (`image`, `cta`) are still omitted when unset.
 */
const optionalText = z.string();

/** Markdown. Rendered by Prose.astro; raw HTML inside it is dropped. */
const markdown = z.string().min(1);

export const image = z.object({
  src: z.string().min(1),
  alt: z.string(),
});

export const link = z.object({
  label: text,
  href: z.string().min(1),
});

/** A list whose items have unique ids. */
function list<T extends z.ZodRawShape>(shape: T) {
  return z
    .array(z.object({ id: itemId, ...shape }).strict())
    .refine((items) => new Set(items.map((i) => i.id)).size === items.length, {
      message: 'item ids must be unique within the list',
    });
}

/**
 * The second, highlighted part of a two-tone heading ("Roofing you can *trust*").
 * SectionHead renders it as its own span after the heading's, so `heading`
 * binds to `h2/span[1]` and this to `h2/span[2]` (tagger 2026-11-27 §2.1).
 */
const headingAccent = optionalText;

const head = {
  eyebrow: optionalText,
  heading: text,
  heading_accent: headingAccent,
  subheading: optionalText,
};

/**
 * A section's tone, set beside `variant` in the page module (never in `data`):
 * a background and ink choice that changes one root class only. 'default' lets
 * the look decide.
 */
export const tones = ['default', 'light', 'dark', 'brand'] as const;
export const tone = z.enum(tones);

// ── Types ───────────────────────────────────────────────────

export const schemas = {
  hero: z
    .object({
      ...head,
      image: image.optional(),
      cta: link.optional(),
      secondaryCta: link.optional(),
    })
    .strict(),

  page_header: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      image: image.optional(),
    })
    .strict(),

  text: z
    .object({
      heading: optionalText,
      body: markdown,
    })
    .strict(),

  image_text: z
    .object({
      eyebrow: optionalText,
      heading: text,
      body: markdown,
      image,
      cta: link.optional(),
      // Figures beside the copy ("24 years experience"); `[]` when none.
      stats: list({ value: text, caption: text }),
    })
    .strict(),

  features: z
    .object({
      ...head,
      /** Section photo; shown by the `split` variant only. */
      image: image.optional(),
      features: list({
        title: text,
        text: optionalText,
        icon: optionalText,
        image: image.optional(),
        cta: link.optional(),
      }),
    })
    .strict(),

  steps: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      /** Section photo; shown by the `split` variant only. */
      image: image.optional(),
      /** `image` on a step shows in the `cards` variant only. */
      steps: list({ title: text, text: optionalText, image: image.optional() }),
    })
    .strict(),

  stats: z
    .object({
      heading: optionalText,
      heading_accent: headingAccent,
      subheading: optionalText,
      /** Photo band behind the figures; shown by the `overlay` variant only. */
      image: image.optional(),
      stats: list({ value: text, caption: text, icon: optionalText }),
    })
    .strict(),

  testimonials: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      /** Section photo behind the quotes; shown by the `overlay` variant only. */
      image: image.optional(),
      testimonials: list({
        quote: text,
        name: text,
        role: optionalText,
        image: image.optional(),
        rating: z.number().int().min(1).max(5).optional(),
      }),
    })
    .strict(),

  team: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      members: list({
        name: text,
        role: text,
        image: image.optional(),
        bio: optionalText,
      }),
    })
    .strict(),

  faq: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      /** Section photo; shown by the `split` variant only. */
      image: image.optional(),
      questions: list({ question: text, answer: text }),
    })
    .strict(),

  gallery: z
    .object({
      heading: optionalText,
      images: list({ src: text, alt: z.string(), caption: optionalText }),
    })
    .strict(),

  logos: z
    .object({
      heading: optionalText,
      logos: list({ src: text, alt: text, href: optionalText }),
    })
    .strict(),

  pricing: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      plans: list({
        name: text,
        price: text,
        period: optionalText,
        // Nested list: its save recipe reads `text`/`label` before `id`, so
        // the key is `detail` (tagger catalog review, 2026-10-16).
        perks: list({ detail: text, included: z.boolean() }),
        cta: link,
        /** The recommended plan: a class on its card, no element of its own. */
        featured: z.boolean(),
      }),
    })
    .strict(),

  cta: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      cta: link,
      secondaryCta: link.optional(),
      image: image.optional(),
    })
    .strict(),

  contact: z
    .object({
      heading: text,
      heading_accent: headingAccent,
      subheading: optionalText,
      /** Section photo behind the details; shown by the `overlay` variant only. */
      image: image.optional(),
      showForm: z.boolean(),
      showMap: z.boolean(),
    })
    .strict(),

  blog_posts: z
    .object({
      // Optional: a source article grid often has no heading, and a required one
      // makes the model invent it.
      heading: optionalText,
      heading_accent: headingAccent,
      subheading: optionalText,
      collection: text,
      limit: z.number().int().min(1).max(24),
    })
    .strict(),

  banner: z
    .object({
      image,
      cta: link.optional(),
    })
    .strict(),
} as const;

export type SectionType = keyof typeof schemas;
export type SectionData<T extends SectionType> = z.infer<(typeof schemas)[T]>;
