export const page = {
  title: 'About Us',
  description:
    'Hartwell Ridge Roofing is a family-owned roofing contractor in Westerville, Ohio, with its own crew and twenty years on central Ohio roofs.',
};

export const order = ['page_header_1', 'image_text_1', 'stats_1', 'features_1', 'team_1', 'cta_1'];

export const sections = {
  page_header_1: {
    type: 'page_header',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'About',
      heading_accent: 'Hartwell Ridge',
      subheading: 'Family-owned, Westerville-based, and on central Ohio roofs since 2004.',
      image: { src: '/images/roofer-gable.jpg', alt: 'Roofer working on a tiled roof behind scaffolding' },
    },
  },
  image_text_1: {
    type: 'image_text',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: 'Our story',
      heading: 'One truck, one ladder, twenty years',
      body: `Dan Hartwell spent ten years on other people's crews before starting his own in 2004. The idea was simple: quote honestly, show up when you said you would, and leave the yard cleaner than you found it.

Today Hartwell Ridge is eighteen people, all on our own payroll. Dan's daughter Emily runs the office, and most of our crew leads have been with us for over a decade.`,
      image: { src: '/images/two-men.jpg', alt: 'Two roofers working side by side on a shingle roof' },
      stats: [
        { id: 'founded', value: '2004', caption: 'Founded in Westerville' },
        { id: 'crew', value: '18', caption: 'People on our own payroll' },
      ],
    },
  },
  stats_1: {
    type: 'stats',
    variant: 'default',
    tone: 'default',
    data: {
      heading: '',
      heading_accent: '',
      subheading: '',
      stats: [
        { id: 'roofs', value: '3,200+', caption: 'Roofs replaced', icon: '' },
        { id: 'repairs', value: '9,000+', caption: 'Repairs completed', icon: '' },
        { id: 'rating', value: '4.9', caption: 'Average review rating', icon: '' },
      ],
    },
  },
  features_1: {
    type: 'features',
    variant: 'default',
    tone: 'default',
    data: {
      eyebrow: '',
      heading: 'How we',
      heading_accent: 'work',
      subheading: '',
      features: [
        {
          id: 'photos',
          title: 'Photos, not pressure',
          text: 'Every inspection comes with photos of what we found, so you can see the problem for yourself.',
          icon: '',
        },
        {
          id: 'own-crew',
          title: 'Our own crew',
          text: 'No subcontractors. The people on your roof are trained, insured and employed by us.',
          icon: '',
        },
        {
          id: 'clean',
          title: 'Clean sites',
          text: 'Tarps on the beds, a magnet sweep of the yard, and nothing left behind in the gutters.',
          icon: '',
        },
      ],
    },
  },
  team_1: {
    type: 'team',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'The people',
      heading_accent: 'behind the work',
      subheading: '',
      members: [
        {
          id: 'dan',
          name: 'Dan Hartwell',
          role: 'Owner and estimator',
          bio: 'Walks every roof before it is quoted. Thirty years in the trade.',
        },
        {
          id: 'emily',
          name: 'Emily Hartwell',
          role: 'Office manager',
          bio: 'Schedules the crews, handles insurance paperwork and answers most of the calls.',
        },
        {
          id: 'luis',
          name: 'Luis Ortega',
          role: 'Lead installer',
          bio: 'Runs our replacement crew. With us since 2009.',
        },
        {
          id: 'priya',
          name: 'Priya Nair',
          role: 'Metal roofing lead',
          bio: 'Heads up every standing-seam job, from measuring to the last panel.',
        },
      ],
    },
  },
  cta_1: {
    type: 'cta',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Have a roof question?',
      heading_accent: '',
      subheading: 'Call or send us a message. You will talk to someone who has been on a roof.',
      cta: { label: 'Contact us', href: '/contact' },
    },
  },
};
