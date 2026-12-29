/**
 * Site Configuration
 *
 * Every site-wide value: name, contact details, hours, social links,
 * navigation and footer. The header, footer, contact section and JSON-LD
 * render only from here, so each value is edited once (Site Config in the
 * CMS) and shows everywhere it appears.
 *
 * Rules that keep it editable (tagger SECTION-CONTRACT §3.4):
 * - each navigation link appears once here, even though the header renders it
 *   twice (desktop and mobile);
 * - `social` is keyed by platform; leave a platform out rather than set "#";
 * - `footerLinks` groups carry their own heading and a kebab-case `id`;
 *   link labels are unique within a group.
 */

import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: 'en',
  // Basic Info
  name: 'Hartwell Ridge Roofing',
  tagline: 'Roofs built to take the weather',
  description: 'Family-owned roofing contractor in Westerville, Ohio: roof replacement, storm and leak repair, metal roofing, gutters and free inspections across central Ohio.',
  url: 'https://example.com',
  businessType: 'roofing',

  // The site's look (src/looks/looks.ts): fonts, shape, finishing touches
  // and the variant each section uses when its page leaves it on 'default'.
  // '' = the base template.
  look: 'bold',
  // true: the look also brings its own colours. false: the site keeps its own
  // palette (the @theme tokens) and takes only the look's style. Sites the
  // cleanersV2 pipeline builds write false: they keep the customer's colours.
  lookPalette: false,

  // The logo of the business, as a public/ path or URL. Empty: the header
  // shows the name only.
  logo: { src: '/logo.svg', alt: 'Hartwell Ridge Roofing' },

  // Contact Information. An empty value hides its line; it never renders as a dead link.
  contact: {
    phone: '(614) 555-0142',
    email: 'hello@example.com',
    address: {
      street: '480 Maxtown Road',
      city: 'Westerville',
      state: 'OH',
      zip: '43082',
      country: 'US',
    },
  },

  // Social Media: platform → profile URL. Only platforms the business uses.
  social: {
  },

  // Business Hours. The id (kebab-case, at most three words) identifies each
  // row, so an edit never lands on the wrong row after a reorder.
  hours: [
    { id: 'weekdays', days: ['mo', 'tu', 'we', 'th', 'fr'], opens: '07:00', closes: '18:00', closed: false, label: '' },
    { id: 'saturday', days: ['sa'], opens: '08:00', closes: '14:00', closed: false, label: '' },
    { id: 'sunday', days: ['su'], opens: '', closes: '', closed: false, label: 'Storm emergencies only' },
  ],

  // Where the business works (src/facts/lists.ts placeKinds).
  serviceArea: {
    places: [
      { id: 'westerville', name: 'Westerville', kind: 'city' },
      { id: 'columbus', name: 'Columbus', kind: 'city' },
      { id: 'franklin-county', name: 'Franklin County', kind: 'county' },
    ],
  },

  // What the business offers, for the business markup and /llms.txt.
  services: [
    { id: 'roof-replacement', name: 'Roof replacement', description: '' },
    { id: 'roof-repair', name: 'Roof repair', description: '' },
    { id: 'storm-damage', name: 'Storm damage repair', description: '' },
    { id: 'gutters', name: 'Gutter installation', description: '' },
  ],

  // Navigation Links
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  // Footer link groups, each with its own heading
  footerLinks: [
    {
      id: 'company',
      heading: 'Company',
      links: [
        { label: 'Services', href: '/services' },
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' },
      ],
    },
  ],

  // Footer copy that is not a link
  footer: {
    contactHeading: 'Contact',
    hoursHeading: 'Hours',
    legal: 'Ohio-licensed and fully insured. All rights reserved.',
  },
};

