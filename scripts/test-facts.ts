/**
 * Unit checks for src/facts/facts.ts: the hours row kinds, the readable hours
 * and the business markup. Run with scripts/test-facts.sh.
 */
import assert from 'node:assert/strict';
import {
  businessSchema,
  checkFacts,
  daysText,
  faqSchema,
  hoursDisplay,
  rowKind,
  type HoursRow,
  type SiteConfig,
} from '../src/facts/facts';
import { siteConfig } from '../src/site.config';

const r = (o: Partial<HoursRow>): HoursRow => ({
  id: 'x',
  days: ['mo'],
  opens: '',
  closes: '',
  closed: false,
  label: '',
  ...o,
});

let n = 0;
const test = (name: string, fn: () => void) => {
  fn();
  n++;
  console.log(`ok ${n} ${name}`);
};

test('row kinds', () => {
  assert.equal(rowKind(r({ opens: '08:00', closes: '18:00' })), 'times');
  assert.equal(rowKind(r({ opens: '08:00', closes: '18:00', label: 'By appointment' })), 'times');
  assert.equal(rowKind(r({ closed: true })), 'closed');
  assert.equal(rowKind(r({ closed: true, label: 'Holidays too' })), 'closed');
  assert.equal(rowKind(r({ label: 'Storm emergencies only' })), 'note');
  assert.equal(rowKind(r({ opens: '22:00', closes: '02:00' })), 'times', 'overnight');
  assert.equal(rowKind(r({ opens: '00:00', closes: '23:59' })), 'times', '24 hours');
});

test('invalid rows', () => {
  assert.equal(rowKind(r({ days: [], opens: '08:00', closes: '18:00' })), null, 'no days');
  assert.equal(rowKind(r({ opens: '08:00' })), null, 'one time');
  assert.equal(rowKind(r({ closes: '18:00' })), null, 'one time');
  assert.equal(
    rowKind(r({ closed: true, opens: '08:00', closes: '18:00' })),
    null,
    'closed + times',
  );
  assert.equal(rowKind(r({})), null, 'empty');
  assert.equal(rowKind(r({ opens: '8am', closes: '5pm' })), null, 'not HH:MM');
  assert.equal(rowKind(r({ opens: '24:00', closes: '18:00' })), null, 'hour 24');
  assert.equal(rowKind(r({ opens: '09:00', closes: '09:00' })), null, 'same time');
  assert.equal(
    rowKind(r({ days: ['xx' as 'mo'], opens: '08:00', closes: '18:00' })),
    null,
    'bad day',
  );
});

test('days text', () => {
  assert.equal(daysText(['sa']), 'Saturday');
  assert.equal(daysText(['mo', 'tu', 'we', 'th', 'fr']), 'Mon – Fri');
  assert.equal(daysText(['fr', 'mo', 'we']), 'Mon, Wed, Fri');
  assert.equal(daysText(['sa', 'su']), 'Sat, Sun');
  assert.equal(daysText(['mo', 'tu', 'we', 'sa']), 'Mon – Wed, Sat');
});

test('readable hours', () => {
  const rows = [
    r({ id: 'lunch', days: ['mo', 'tu', 'we', 'th', 'fr'], opens: '11:00', closes: '14:00' }),
    r({ id: 'dinner', days: ['mo', 'tu', 'we', 'th', 'fr'], opens: '17:00', closes: '22:30' }),
    r({ id: 'late', days: ['sa'], opens: '20:00', closes: '02:00' }),
    r({ id: 'appt', days: ['su'], opens: '09:00', closes: '13:00', label: 'By appointment' }),
    r({ id: 'always', days: ['tu'], opens: '00:00', closes: '23:59' }),
    r({ id: 'storm', days: ['su'], label: 'Storm emergencies only' }),
    r({ id: 'off', days: ['mo'], closed: true, label: 'Holidays' }),
    r({ id: 'bad', days: [] }),
  ];
  assert.deepEqual(
    hoursDisplay(rows, 'en').map((h) => `${h.days}: ${h.time}`),
    [
      'Mon – Fri: 11:00 AM – 2:00 PM',
      'Mon – Fri: 5:00 PM – 10:30 PM',
      'Saturday: 8:00 PM – 2:00 AM',
      'Sunday: 9:00 AM – 1:00 PM · By appointment',
      'Tuesday: Open 24 hours',
      'Sunday: Storm emergencies only',
      'Monday: Closed · Holidays',
    ],
  );
  assert.equal(hoursDisplay([rows[0]], 'de')[0].time, '11:00 – 14:00');
  assert.equal(
    hoursDisplay([r({ days: ['mo'], opens: '00:30', closes: '12:00' })], 'en')[0].time,
    '12:30 AM – 12:00 PM',
  );
});

test('the template config passes the check', () => checkFacts(siteConfig));

test('the check rejects the old shape', () => {
  const old = { ...siteConfig, factsVersion: undefined } as unknown as SiteConfig;
  assert.throws(() => checkFacts(old), /factsVersion/);
  const oldHours = {
    ...siteConfig,
    hours: [{ id: 'weekdays', days: 'Monday - Friday', hours: '8:00 AM - 6:00 PM' }],
  } as unknown as SiteConfig;
  assert.throws(() => checkFacts(oldHours), /hours/);
  const noCountry = {
    ...siteConfig,
    contact: { ...siteConfig.contact, address: { street: '', city: '', state: '', zip: '' } },
  } as unknown as SiteConfig;
  assert.throws(() => checkFacts(noCountry), /country/);
});

const empty: SiteConfig = {
  ...siteConfig,
  description: '',
  url: '',
  businessType: '',
  logo: { src: '', alt: '' },
  contact: {
    phone: '',
    email: '',
    address: { street: '', city: '', state: '', zip: '', country: 'US' },
  },
  social: {},
  hours: [],
  serviceArea: { places: [] },
  services: [],
};

test('markup leaves out every empty fact', () => {
  assert.deepEqual(businessSchema(empty), {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
  });
});

test('markup: type, service-area business with no street, places, services', () => {
  const s = businessSchema({
    ...empty,
    url: 'https://roof.example/',
    businessType: 'roofing',
    logo: { src: '/logo.svg', alt: '' },
    contact: {
      ...empty.contact,
      address: { street: '', city: 'Tulsa', state: 'OK', zip: '', country: 'US' },
    },
    hours: [
      r({ days: ['su'], label: 'Storm emergencies only' }),
      r({ days: ['sa'], closed: true }),
    ],
    serviceArea: {
      places: [
        { id: 'tulsa', name: 'Tulsa', kind: 'city' },
        { id: 'rogers', name: 'Rogers County', kind: 'county' },
        { id: '74011', name: '74011', kind: 'zip' },
        { id: 'blank', name: '', kind: 'city' },
      ],
    },
    services: [{ id: 'repair', name: 'Roof repair', description: '' }],
  });
  assert.equal(s['@type'], 'RoofingContractor');
  assert.equal(s.logo, 'https://roof.example/logo.svg');
  assert.deepEqual(s.address, {
    '@type': 'PostalAddress',
    addressLocality: 'Tulsa',
    addressRegion: 'OK',
    addressCountry: 'US',
  });
  assert.deepEqual(s.openingHoursSpecification, [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '00:00',
      closes: '00:00',
    },
  ]);
  assert.deepEqual(s.areaServed, [
    { '@type': 'City', name: 'Tulsa' },
    { '@type': 'AdministrativeArea', name: 'Rogers County' },
    {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', postalCode: '74011', addressCountry: 'US' },
    },
  ]);
  assert.deepEqual(s.hasOfferCatalog, {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Roof repair' } },
    ],
  });
});

test('markup: an unknown businessType falls back to LocalBusiness', () => {
  assert.equal(businessSchema({ ...empty, businessType: 'rooffing' })['@type'], 'LocalBusiness');
});

test('FAQ markup', () => {
  assert.equal(faqSchema([]), null);
  assert.equal(faqSchema([{ question: 'Q?', answer: '' }]), null);
  const f = faqSchema([{ question: 'Do you insure?', answer: 'Yes.' }]);
  assert.deepEqual(f?.mainEntity, [
    {
      '@type': 'Question',
      name: 'Do you insure?',
      acceptedAnswer: { '@type': 'Answer', text: 'Yes.' },
    },
  ]);
});

console.log(`${n} passed`);
