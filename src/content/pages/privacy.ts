export const page = {
  title: 'Privacy Policy',
  description: 'How we collect, use and protect your personal information.',
};

export const order = ['page_header_1', 'text_1'];

// Multi-line text is always a template literal (tagger catalog review,
// 2026-10-16): a plain string cannot safely hold an edited newline.
export const sections = {
  page_header_1: {
    type: 'page_header',
    variant: 'default',
    tone: 'default',
    data: {
      heading: 'Privacy Policy',
      heading_accent: '',
      subheading: 'How we collect, use and protect your information',
      image: { src: '/images/tile-pattern.jpg', alt: 'Dark grey roof tiles in bright light' },
    },
  },
  text_1: {
    type: 'text',
    variant: 'default',
    tone: 'default',
    data: {
      heading: '',
      body: `## Introduction

We are committed to protecting your privacy. This policy explains how we collect, use, disclose and safeguard your information when you visit our website or use our services.

## Information we collect

**Personal data.** When you contact us through our website, we may collect your name, email address, phone number and anything else you choose to provide.

**Usage data.** We may automatically collect your IP address, browser type, operating system, access times and the pages you viewed.

## How we use your information

- To respond to your inquiries and provide customer support
- To send you information about our services
- To improve our website and services
- To comply with legal obligations

## Disclosure of your information

We do not sell, trade or otherwise transfer your personal information to outside parties, except trusted third parties who help us operate our website or conduct our business.

## Security of your information

We use administrative, technical and physical measures to protect your personal information. No method of transmission over the Internet or of electronic storage is completely secure.

## Your rights

Depending on where you live, you may have the right to access, correct or delete your data. Please contact us to exercise these rights.

## Contact us

If you have questions about this policy, please use our [contact page](/contact).`,
    },
  },
};
