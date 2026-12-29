export const page = {
  title: 'Page Not Found',
  description: "The page you're looking for could not be found.",
};

export const order = ['page_header_1', 'cta_1'];

export const sections = {
  page_header_1: {
    type: 'page_header',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Page not found',
      heading_accent: '',
      subheading: "Sorry, the page you're looking for doesn't exist or has been moved.",
      image: { src: '/images/brown-roof-sky.jpg', alt: 'Gable end of a roof against a blue sky' },
    },
  },
  cta_1: {
    type: 'cta',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Looking for a roofer?',
      heading_accent: '',
      subheading: '',
      // Home only: a generated site may have no /contact page.
      cta: { label: 'Back to home', href: '/' },
    },
  },
};
