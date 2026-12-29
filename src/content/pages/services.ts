export const page = {
  title: 'Roofing Services',
  description:
    'Roof replacement, storm and leak repair, metal roofing, gutters, skylights and free inspections from Hartwell Ridge Roofing in Westerville, Ohio.',
};

export const order = ['page_header_1', 'features_1', 'pricing_1', 'steps_1', 'faq_1', 'cta_1'];

export const sections = {
  page_header_1: {
    type: 'page_header',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Roofing',
      heading_accent: 'services',
      subheading: 'Everything above the gutters, done by our own crew.',
      image: { src: '/images/steep-shingles.jpg', alt: 'Roofers installing shingles on a steep roof' },
    },
  },
  features_1: {
    type: 'features',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: 'Services',
      heading: 'What we',
      heading_accent: 'take care of',
      subheading: '',
      features: [
        {
          id: 'replacement',
          title: 'Roof replacement',
          text: 'Full tear-off, ice and water shield at the eaves and valleys, synthetic underlayment, architectural shingles and new ridge vents.',
          icon: '',
          image: { src: '/images/carry-shingles.jpg', alt: 'Roofer carrying a bundle of shingles across a roof' },
        },
        {
          id: 'repair',
          title: 'Storm & leak repair',
          text: 'Wind and hail damage, lifted shingles, cracked boots and failed flashing. Emergency tarping the same day.',
          icon: '',
          image: { src: '/images/remove-shingles.jpg', alt: 'Roofer removing damaged shingles' },
        },
        {
          id: 'metal',
          title: 'Metal roofing',
          text: 'Standing-seam and exposed-fastener steel in two dozen colours, for houses, barns and porches.',
          icon: '',
          image: { src: '/images/metal-roofing.jpg', alt: 'Hands fastening a metal roofing panel' },
        },
        {
          id: 'flashing',
          title: 'Flashing, skylights & windows',
          text: 'New step and counter flashing, skylight replacement and sealing around dormers, where most leaks start.',
          icon: '',
          image: { src: '/images/window-flashing.jpg', alt: 'Roofer sealing flashing around a window on a roof' },
        },
      ],
    },
  },
  pricing_1: {
    type: 'pricing',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Straightforward',
      heading_accent: 'pricing',
      subheading: 'Every roof is different, so every job gets a written quote. These are the starting points.',
      plans: [
        {
          id: 'inspection',
          name: 'Inspection',
          price: 'Free',
          period: 'for homeowners',
          perks: [
            { id: 'walk', detail: 'Roof and attic walk-through', included: true },
            { id: 'photos', detail: 'Photo report by email', included: true },
            { id: 'certificate', detail: 'Written roof certification', included: false },
          ],
          cta: { label: 'Book an inspection', href: '/contact' },
          featured: false,
        },
        {
          id: 'repair',
          name: 'Repair visit',
          price: 'From $395',
          period: 'per visit',
          perks: [
            { id: 'materials', detail: 'Matched shingles and flashing', included: true },
            { id: 'photos', detail: 'Before and after photos', included: true },
            { id: 'warranty', detail: '2-year repair warranty', included: true },
          ],
          cta: { label: 'Request a repair', href: '/contact' },
          featured: true,
        },
        {
          id: 'maintenance',
          name: 'Maintenance plan',
          price: '$189',
          period: 'per year',
          perks: [
            { id: 'visits', detail: 'Spring and fall check-ups', included: true },
            { id: 'gutters', detail: 'Gutter clean-out', included: true },
            { id: 'priority', detail: 'Priority storm scheduling', included: true },
          ],
          cta: { label: 'Join the plan', href: '/contact' },
          featured: false,
        },
      ],
    },
  },
  steps_1: {
    type: 'steps',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Replacement day,',
      heading_accent: 'step by step',
      subheading: '',
      steps: [
        {
          id: 'protect',
          title: 'Protect and tear off',
          text: 'Tarps over the landscaping, a dumpster on plywood, and the old roof off down to the deck.',
          image: { src: '/images/roofing-materials.jpg', alt: 'Roofers working on an open roof deck' },
        },
        {
          id: 'dry-in',
          title: 'Dry in',
          text: 'Any soft decking replaced, then ice and water shield and underlayment, so the house is sealed by lunch.',
          image: { src: '/images/crew-on-roof.jpg', alt: 'Two roofers working on a roof' },
        },
        {
          id: 'finish',
          title: 'Shingle and sweep',
          text: 'Shingles, flashing and ridge vent, then a magnet sweep of the yard and a walk-around with you.',
          image: { src: '/images/power-drill.jpg', alt: 'Roofer fastening new shingles' },
        },
      ],
    },
  },
  faq_1: {
    type: 'faq',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Service',
      heading_accent: 'questions',
      subheading: '',
      questions: [
        {
          id: 'repair-or-replace',
          question: 'Should I repair or replace?',
          answer:
            'If the roof is under 15 years old and the damage is in one area, a repair usually makes sense. We show you photos and tell you honestly which we would do on our own house.',
        },
        {
          id: 'metal-noise',
          question: 'Is a metal roof noisy in the rain?',
          answer: 'Not over solid decking and underlayment, the way we install it. It sounds much like a shingle roof from inside.',
        },
        {
          id: 'winter',
          question: 'Can you replace a roof in winter?',
          answer: 'Yes, above about 40°F. We hand-seal shingles on cold days so they hold until the weather warms up.',
        },
      ],
    },
  },
  cta_1: {
    type: 'cta',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Not sure what your roof needs?',
      heading_accent: '',
      subheading: 'Start with a free inspection. You get photos and a straight answer.',
      cta: { label: 'Book an inspection', href: '/contact' },
    },
  },
};
