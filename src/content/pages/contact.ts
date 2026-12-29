export const page = {
  title: 'Contact',
  description: 'Book a free roof inspection or ask a question. Hartwell Ridge Roofing, Westerville, Ohio.',
};

export const order = ['page_header_1', 'contact_1'];

export const sections = {
  page_header_1: {
    type: 'page_header',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Book a free',
      heading_accent: 'inspection',
      subheading: 'We reply within one business day, and the same day for storm damage.',
      image: { src: '/images/white-house.jpg', alt: 'White house with a new grey shingle roof' },
    },
  },
  contact_1: {
    type: 'contact',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Talk to',
      heading_accent: 'Hartwell Ridge',
      subheading: 'Call, email or send a message with your address and what you have noticed.',
      showForm: true,
      showMap: true,
    },
  },
};
