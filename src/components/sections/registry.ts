/**
 * The section catalog: every type a page may use, its component, the variants
 * it accepts and a one-line "use when" the LLM step chooses by.
 *
 * Variants change CSS only — each sets one class on the section root and the
 * element tree is identical for every variant of a type — so the tagger tags a
 * type once and every variant is covered. Anything that needs different
 * elements is a new type. See cleanersV2 docs/SECTION_CATALOG.md.
 */
import Hero from './Hero.astro';
import PageHeader from './PageHeader.astro';
import Text from './Text.astro';
import ImageText from './ImageText.astro';
import Features from './Features.astro';
import Steps from './Steps.astro';
import Stats from './Stats.astro';
import Testimonials from './Testimonials.astro';
import Team from './Team.astro';
import Faq from './Faq.astro';
import Gallery from './Gallery.astro';
import Logos from './Logos.astro';
import Pricing from './Pricing.astro';
import Cta from './Cta.astro';
import Contact from './Contact.astro';
import BlogPosts from './BlogPosts.astro';
import Banner from './Banner.astro';
import { schemas, type SectionType } from './schemas';

interface CatalogEntry {
  // Astro components have no shared prop type; each takes { data, variant }.
  component: (props: { data: never; variant: string; tone?: string }) => unknown;
  variants: readonly string[];
  useWhen: string;
  /**
   * Data fields a variant keeps in the DOM (still bound and editable) but does
   * not show, as paths under `data` (`[]` = every item). The portal greys
   * them out; the tagger can't see a CSS display:none (tagger 2026-11-26 §2).
   */
  hiddenByVariant?: Readonly<Record<string, readonly string[]>>;
}

export const catalog: Record<SectionType, CatalogEntry> = {
  hero: {
    component: Hero,
    variants: ['default', 'centered', 'split', 'split_reverse', 'overlay'],
    useWhen: 'the first, large section of the homepage',
  },
  page_header: {
    component: PageHeader,
    variants: ['default', 'compact', 'overlay'],
    useWhen: 'the title banner at the top of an inner page',
    hiddenByVariant: { default: ['image'], compact: ['image'] },
  },
  text: {
    component: Text,
    variants: ['default', 'centered'],
    useWhen: 'mostly prose: legal pages, policies, long "about" copy',
  },
  image_text: {
    component: ImageText,
    variants: ['default', 'split', 'split_reverse', 'split_offset'],
    useWhen: 'one block of copy paired with one image ("our story", "who we are")',
  },
  features: {
    component: Features,
    variants: ['default', 'cards', 'list', 'compact', 'overlay', 'split'],
    useWhen: 'a list of services, benefits, values or reasons to choose the business',
    hiddenByVariant: {
      default: ['image'],
      cards: ['image'],
      list: ['image'],
      compact: ['image', 'features[].image'],
      overlay: ['image', 'features[].image'],
      split: ['features[].image'],
    },
  },
  steps: {
    component: Steps,
    variants: ['default', 'list', 'cards', 'timeline', 'split'],
    useWhen: 'a numbered process or timeline',
    hiddenByVariant: {
      default: ['image', 'steps[].image'],
      list: ['image', 'steps[].image'],
      cards: ['image'],
      timeline: ['image', 'steps[].image'],
      split: ['steps[].image'],
    },
  },
  stats: {
    component: Stats,
    variants: ['default', 'compact', 'overlay'],
    useWhen: 'a row of numbers ("25+ years")',
    hiddenByVariant: { default: ['image'], compact: ['image'] },
  },
  testimonials: {
    component: Testimonials,
    variants: ['default', 'cards', 'centered', 'split', 'overlay'],
    useWhen: 'customer quotes or reviews',
    hiddenByVariant: {
      default: ['image'],
      cards: ['image'],
      centered: ['image'],
      split: ['image'],
    },
  },
  team: {
    component: Team,
    variants: ['default', 'cards', 'list'],
    useWhen: 'introducing people',
  },
  faq: {
    component: Faq,
    variants: ['default', 'list', 'split'],
    useWhen: 'questions and answers',
    hiddenByVariant: { default: ['image'], list: ['image'] },
  },
  gallery: {
    component: Gallery,
    variants: ['default', 'cards', 'compact', 'mosaic'],
    useWhen: 'a set of photos (projects, portfolio, work)',
  },
  logos: {
    component: Logos,
    variants: ['default', 'compact'],
    useWhen: 'partner, client, press or certification logos',
  },
  pricing: {
    component: Pricing,
    variants: ['default', 'cards'],
    useWhen: 'plans or packages with prices',
  },
  cta: {
    component: Cta,
    variants: ['default', 'centered', 'overlay', 'compact', 'split'],
    useWhen: 'asking the visitor to act (call, book, contact)',
    hiddenByVariant: { default: ['image'], centered: ['image'], compact: ['image'] },
  },
  contact: {
    component: Contact,
    variants: ['default', 'split', 'overlay'],
    useWhen: 'contact details and/or a contact form',
    hiddenByVariant: { default: ['image'], split: ['image'] },
  },
  blog_posts: {
    component: BlogPosts,
    variants: ['default', 'cards', 'list'],
    useWhen: "a list of the site's newest articles",
  },
  banner: {
    component: Banner,
    variants: ['default', 'compact'],
    useWhen: 'a single clickable image or promo strip (an ad, an announcement)',
  },
};

export { schemas };
