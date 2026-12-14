// Careers (/careers) and Contact us (/contact-us). Content in
// src/content/careers/page.yaml and src/content/contact/page.yaml.
// The LinkedIn buttons, the map and the contact form itself stay in code.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, button, eyebrow, heading, imageWithAlt, intro, section, seo, text, valueCards } from './fields';

const address = (description: string) =>
  text('Address', 200, { description: `${description} One line per row.`, multiline: true });

export const careers = singleton({
  label: 'Careers',
  path: 'src/content/careers/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/careers`,
  schema: {
    seo: seo('careers'),
    intro: intro('careers'),
    vision: fields.object(
      { eyebrow: eyebrow(30), statement: text('Statement', 160, { multiline: true, required: true }) },
      { label: 'Vision' },
    ),
    values: fields.object(
      {
        eyebrow: eyebrow(30),
        items: valueCards(),
        ...imageWithAlt('careers', { shape: 'portrait (cropped to fit)', minSize: '1000 px wide', label: 'Photo beside the values' }),
      },
      { label: 'Values' },
    ),
    cta: section('Get in touch', {
      folder: 'careers',
      heading: 80,
      body: 'rich',
      image: { shape: 'landscape (cropped to fit)', minSize: '1200 px wide' },
      button: true,
    }),
    address: address('Shown at the foot of the page.'),
  },
});

export const contact = singleton({
  label: 'Contact us',
  path: 'src/content/contact/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/contact-us`,
  schema: {
    seo: seo('contact'),
    intro: intro('contact'),
    location: fields.object(
      { heading: heading(40), body: text('Body', 300, { multiline: true }) },
      { label: 'Our location' },
    ),
    address: fields.object(
      { heading: heading(40), lines: address('The map below it is fixed; tell the developer if the address changes.') },
      { label: 'Our address' },
    ),
    formHeading: heading(40, 'Form heading'),
  },
});
