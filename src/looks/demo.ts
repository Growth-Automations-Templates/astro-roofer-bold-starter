// The look preview page (src/pages/looks/[look].astro). Every section is left
// on 'default', so the look being previewed decides how each one renders.
const IMG = { src: '/placeholder.svg', alt: 'Placeholder photo' };

export const page = {
  title: 'Look preview',
  description: 'Every section type in one look.',
  noindex: true,
};

export const order = [
  'hero_1',
  'features_1',
  'image_text_1',
  'stats_1',
  'steps_1',
  'gallery_1',
  'testimonials_1',
  'pricing_1',
  'team_1',
  'cta_1',
];

const feature = (id: string, title: string, icon: string) => ({
  id,
  title,
  text: 'Fast, lasting work from a licensed local crew.',
  icon,
  image: IMG,
});

export const sections = {
  hero_1: {
    type: 'hero',
    data: {
      eyebrow: 'Welcome',
      heading: 'Quality work, done right the first time',
      heading_accent: '',
      subheading: 'Serving our community with care for over twenty years.',
      image: IMG,
      cta: { label: 'Get a free estimate', href: '/contact' },
      secondaryCta: { label: 'About us', href: '/about' },
    },
  },
  features_1: {
    type: 'features',
    data: {
      eyebrow: 'What we do',
      heading: 'Services you can count on',
      heading_accent: '',
      subheading: 'Everything you need, from one trusted team.',
      features: [
        feature('repairs', 'Repairs', '🔧'),
        feature('installs', 'Installation', '⚙️'),
        feature('upkeep', 'Maintenance', '🛠️'),
      ],
    },
  },
  image_text_1: {
    type: 'image_text',
    data: {
      eyebrow: 'Our story',
      heading: 'Local, licensed and insured',
      body: `We started as a two-person crew and grew one satisfied customer at a time.

Every job gets the same care, whatever its size.`,
      image: IMG,
      cta: { label: 'Meet the team', href: '/about' },
      stats: [
        { id: 'years', value: '25', caption: 'Years experience' },
        { id: 'crews', value: '6', caption: 'Licensed crews' },
      ],
    },
  },
  stats_1: {
    type: 'stats',
    data: {
      heading: 'By the numbers',
      heading_accent: '',
      subheading: '',
      stats: [
        { id: 'years', value: '25+', caption: 'Years in business', icon: '' },
        { id: 'jobs', value: '8,400', caption: 'Jobs completed', icon: '' },
        { id: 'rating', value: '4.9', caption: 'Average rating', icon: '' },
        { id: 'crew', value: '32', caption: 'Certified crew', icon: '' },
      ],
    },
  },
  steps_1: {
    type: 'steps',
    data: {
      heading: 'How it works',
      heading_accent: '',
      subheading: 'Three steps from first call to finished job.',
      steps: [
        { id: 'call', title: 'Call or book online', text: 'Tell us what you need.' },
        { id: 'visit', title: 'We visit and quote', text: 'A fixed price before we start.' },
        { id: 'done', title: 'Job done right', text: 'Cleaned up and guaranteed.' },
      ],
    },
  },
  gallery_1: {
    type: 'gallery',
    data: {
      heading: 'Recent work',
      images: [
        ['a', 'Full replacement'],
        ['b', 'Storm repair'],
        ['c', 'Inspection'],
        ['d', 'New install'],
        ['e', 'Maintenance'],
      ].map(([id, caption]) => ({ id, ...IMG, caption })),
    },
  },
  testimonials_1: {
    type: 'testimonials',
    data: {
      heading: 'What our customers say',
      heading_accent: '',
      subheading: 'Real reviews from real neighbours.',
      testimonials: [
        {
          id: 'sarah',
          quote: 'On time, tidy and fairly priced.',
          name: 'Sarah M.',
          role: 'Homeowner',
          rating: 5,
        },
        {
          id: 'james',
          quote: 'They explained everything before starting.',
          name: 'James K.',
          role: 'Landlord',
          rating: 5,
        },
      ],
    },
  },
  pricing_1: {
    type: 'pricing',
    data: {
      heading: 'Simple pricing',
      heading_accent: '',
      subheading: '',
      plans: ['basic', 'plus', 'pro'].map((id, i) => ({
        id,
        name: ['Basic', 'Plus', 'Pro'][i],
        price: ['$99', '$199', '$349'][i],
        period: 'per visit',
        perks: [
          { id: 'inspect', detail: 'Full inspection', included: true },
          { id: 'report', detail: 'Written report', included: i > 0 },
        ],
        cta: { label: 'Choose plan', href: '/contact' },
        featured: id === 'plus',
      })),
    },
  },
  team_1: {
    type: 'team',
    data: {
      heading: 'Meet the crew',
      heading_accent: '',
      subheading: '',
      members: [
        { id: 'alex', name: 'Alex Rivera', role: 'Owner', image: IMG, bio: '' },
        { id: 'sam', name: 'Sam Lee', role: 'Lead technician', image: IMG, bio: '' },
        { id: 'jo', name: 'Jo Patel', role: 'Office manager', image: IMG, bio: '' },
      ],
    },
  },
  cta_1: {
    type: 'cta',
    data: {
      heading: 'Ready to get started?',
      heading_accent: '',
      subheading: 'Free estimates, same-week appointments.',
      cta: { label: 'Book now', href: '/contact' },
      secondaryCta: { label: 'Call us', href: '/contact' },
      image: IMG,
    },
  },
};
