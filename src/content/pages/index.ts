// Homepage. Section ids are keys, never positions: reorder by editing order.
// Every section is left on variant 'default', so the site's look (bold)
// decides how each one renders; set a variant here to override it.
export const page = {
  title: 'Roofing in Westerville and Central Ohio',
  description:
    'Hartwell Ridge Roofing: roof replacement, storm and leak repair, metal roofing and free inspections in Westerville and across central Ohio.',
};

export const order = [
  'hero_1',
  'features_1',
  'image_text_1',
  'steps_1',
  'stats_1',
  'gallery_1',
  'testimonials_1',
  'faq_1',
  'blog_posts_1',
  'cta_1',
];

export const sections = {
  hero_1: {
    type: 'hero',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: 'Family-owned since 2004',
      heading: 'Roofs built to take',
      heading_accent: 'the Ohio weather',
      subheading:
        'Replacement, repair and metal roofing from a local crew that answers the phone, shows up on time and cleans up every nail.',
      image: { src: '/images/crew-on-roof.jpg', alt: 'Two roofers in harnesses working on a shingle roof' },
      cta: { label: 'Book a free inspection', href: '/contact' },
      secondaryCta: { label: 'Our services', href: '/services' },
    },
  },
  features_1: {
    type: 'features',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: 'What we do',
      heading: 'Roofing services,',
      heading_accent: 'start to finish',
      subheading: 'One crew for the whole job, from the first inspection to the final walk-around.',
      features: [
        {
          id: 'replacement',
          title: 'Roof replacement',
          text: 'Tear-off down to the deck, new underlayment and architectural shingles, usually finished in one or two days.',
          icon: '',
          image: { src: '/images/carry-shingles.jpg', alt: 'Roofer carrying a bundle of shingles across a roof' },
          cta: { label: 'Replacement details', href: '/services' },
        },
        {
          id: 'repair',
          title: 'Storm & leak repair',
          text: 'Missing shingles, lifted flashing and slow leaks found and fixed, with photos of everything we touched.',
          icon: '',
          image: { src: '/images/remove-shingles.jpg', alt: 'Roofer removing damaged shingles' },
          cta: { label: 'Repair details', href: '/services' },
        },
        {
          id: 'metal',
          title: 'Metal roofing',
          text: 'Standing-seam steel roofs for homes, barns and porches, built to last fifty years.',
          icon: '',
          image: { src: '/images/metal-roofing.jpg', alt: 'Hands fastening a metal roofing panel' },
          cta: { label: 'Metal roofing', href: '/services' },
        },
      ],
    },
  },
  image_text_1: {
    type: 'image_text',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: 'Why Hartwell Ridge',
      heading: 'The roofer your neighbours already called',
      body: `Dan Hartwell started the company with one truck and a ladder in 2004. Twenty years later we're still family-owned, and Dan still walks every roof before we quote it.

We don't subcontract and we don't send salespeople. The person who inspects your roof is the person who answers your questions, and our own crew does the work.`,
      image: { src: '/images/power-drill.jpg', alt: 'Roofer fastening shingles with a power drill' },
      cta: { label: 'Meet the crew', href: '/about' },
      stats: [
        { id: 'years', value: '20+', caption: 'Years on central Ohio roofs' },
        { id: 'warranty', value: '10-yr', caption: 'Workmanship warranty' },
      ],
    },
  },
  steps_1: {
    type: 'steps',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'How a job',
      heading_accent: 'works',
      subheading: 'Three steps, and a fixed price before anything starts.',
      steps: [
        {
          id: 'inspect',
          title: 'Free inspection',
          text: 'We walk the roof, check the attic and send you photos of what we found, usually within the week.',
          image: { src: '/images/hero-roofer.jpg', alt: 'Roofer inspecting a house roof' },
        },
        {
          id: 'quote',
          title: 'A written, fixed quote',
          text: 'Materials, colours, timing and price on one page. No pressure, and the quote holds for 60 days.',
          image: { src: '/images/metal-dormer.jpg', alt: 'Grey metal roof with a dormer window' },
        },
        {
          id: 'install',
          title: 'Install and clean-up',
          text: 'Our crew does the work, sweeps the yard with a magnet and walks the finished roof with you.',
          image: { src: '/images/two-men.jpg', alt: 'Two roofers fastening new shingles' },
        },
      ],
    },
  },
  stats_1: {
    type: 'stats',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Hartwell Ridge',
      heading_accent: 'by the numbers',
      subheading: '',
      stats: [
        { id: 'roofs', value: '3,200+', caption: 'Roofs replaced', icon: '' },
        { id: 'years', value: '20', caption: 'Years in business', icon: '' },
        { id: 'rating', value: '4.9', caption: 'Average review rating', icon: '' },
        { id: 'crew', value: '18', caption: 'Crew members, no subcontractors', icon: '' },
      ],
    },
  },
  gallery_1: {
    type: 'gallery',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Recent work',
      images: [
        { id: 'tile-install', src: '/images/tiles-new-build.jpg', alt: 'Crew laying roof tiles on a new build', caption: 'New-build tile roof' },
        { id: 'metal-dormer', src: '/images/metal-dormer.jpg', alt: 'Grey standing-seam metal roof with a dormer', caption: 'Standing-seam metal' },
        { id: 'grey-colonial', src: '/images/grey-house.jpg', alt: 'Two-storey grey house with a new shingle roof', caption: 'Full replacement' },
        { id: 'blue-victorian', src: '/images/blue-house.jpg', alt: 'Blue house with a steep grey roof and red chimney', caption: 'Steep-slope re-roof' },
        { id: 'underlayment', src: '/images/roofing-materials.jpg', alt: 'Roofers installing underlayment and battens', caption: 'Underlayment and battens' },
      ],
    },
  },
  testimonials_1: {
    type: 'testimonials',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'What homeowners',
      heading_accent: 'say',
      subheading: 'Reviews from customers across Westerville, Worthington and Delaware County.',
      testimonials: [
        {
          id: 'karen',
          quote:
            'A storm took half the shingles off our garage on a Sunday. Dan had it tarped that evening and replaced by Thursday, and insurance covered all of it.',
          name: 'Karen D.',
          role: 'Westerville',
          rating: 5,
        },
        {
          id: 'marcus',
          quote:
            'Three quotes, and theirs was the only one with photos of the actual problem. The crew finished a day early and the yard was cleaner than before.',
          name: 'Marcus T.',
          role: 'Worthington',
          rating: 5,
        },
        {
          id: 'linda',
          quote:
            'We went with a metal roof on the farmhouse. It looks fantastic, and the attic is noticeably cooler this summer.',
          name: 'Linda and Ray P.',
          role: 'Sunbury',
          rating: 5,
        },
      ],
    },
  },
  faq_1: {
    type: 'faq',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Common',
      heading_accent: 'questions',
      subheading: '',
      questions: [
        {
          id: 'cost',
          question: 'How much does a new roof cost?',
          answer:
            'Most homes in our area run between $9,000 and $18,000 for architectural shingles, depending on size, pitch and how many layers come off. The inspection and quote are free.',
        },
        {
          id: 'insurance',
          question: 'Do you work with insurance claims?',
          answer:
            'Yes. We document storm damage with photos, meet your adjuster on the roof, and work from the approved scope.',
        },
        {
          id: 'time',
          question: 'How long does a replacement take?',
          answer: 'One or two days for most houses. We never leave a roof open overnight.',
        },
        {
          id: 'warranty',
          question: 'What warranty do I get?',
          answer:
            'The manufacturer warranty on materials, plus our own 10-year workmanship warranty, transferable if you sell the house.',
        },
        {
          id: 'licensed',
          question: 'Are you licensed and insured?',
          answer:
            'Yes: registered in Ohio, with general liability and workers’ compensation for every crew member. We send certificates with every quote.',
        },
      ],
    },
  },
  blog_posts_1: {
    type: 'blog_posts',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'From the',
      heading_accent: 'roof',
      subheading: 'Plain advice on keeping a roof over your head.',
      collection: 'articles',
      limit: 3,
    },
  },
  cta_1: {
    type: 'cta',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Worried about your roof?',
      heading_accent: 'Get it checked free.',
      subheading: 'Inspections take about an hour, and you get photos of everything we see.',
      cta: { label: 'Book an inspection', href: '/contact' },
      secondaryCta: { label: 'Call (614) 555-0142', href: 'tel:+16145550142' },
    },
  },
};
