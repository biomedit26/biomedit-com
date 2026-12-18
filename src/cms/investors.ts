// Investors & Partners (/investors-partners). Content in
// src/content/investors-partners/page.yaml, rendered by
// src/pages/investors-partners.astro.
//
// The three logo groups here are the one list of partner logos for the
// site: Home's logo grid shows the same logos (each organisation once),
// in this order. Logos are stored in public/images/investor-partner as
// they are (SVGs and small PNGs need no resizing).
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, button, closing, heading, imageWithAlt, intro, photo, richText, section, seo, text } from './fields';

const FOLDER = 'investors-partners';

const logoGroup = (label: string) =>
  fields.object(
    {
      heading: heading(40),
      items: fields.array(
        fields.object({
          name: fields.slug({
            name: { label: 'Organisation name', description: 'Read by screen readers in place of the logo.', validation: { isRequired: true } },
            slug: { label: 'Logo file name', description: 'Filled in from the name. Leave as is; it only needs to be different for each logo in this group.' },
          }),
          logo: fields.image({
            label: 'Logo',
            description: 'SVG preferred, or a PNG with a transparent background at least 400 px wide.',
            directory: 'public/images/investor-partner',
            publicPath: '/images/investor-partner/',
            validation: { isRequired: true },
          }),
          link: fields.url({ label: 'Website (optional)', description: 'Leave blank for a logo that doesn’t link anywhere.' }),
          small: fields.checkbox({ label: 'Show smaller', description: 'For a logo that looks oversized next to the others.', defaultValue: false }),
        }),
        {
          label: 'Logos',
          description: 'Also shown in the logo grid on Home. Drag to reorder.',
          slugField: 'name',
          itemLabel: (props) => props.fields.name.value.name,
        },
      ),
    },
    { label },
  );

const entries = (label: string) =>
  fields.array(
    fields.object({ title: text('Title', 90, { required: true }), description: text('Description', 180, { multiline: true }) }),
    { label, description: 'Drag to reorder.', itemLabel: (props) => props.fields.title.value },
  );

export const investors = singleton({
  label: 'Investors & Partners',
  path: 'src/content/investors-partners/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/investors-partners`,
  schema: {
    seo: seo(FOLDER),
    intro: intro(FOLDER),
    investors: logoGroup('Logos: investors (large, top row)'),
    partnerships: logoGroup('Logos: partnerships and grants'),
    launchPartners: logoGroup('Logos: launch partners'),
    quote: fields.object(
      {
        text: text('Quote', 480, { description: 'Include the quotation marks.', multiline: true, required: true }),
        attribution: text('Attribution', 80, { description: 'Name, title, company. Leave blank to hide it.' }),
        photoOne: photo(FOLDER, 'Photo 1 (large)', 'landscape (cropped to fit)', '1200 px wide'),
        photoTwo: photo(FOLDER, 'Photo 2 (small)', 'landscape (cropped to fit)', '800 px wide'),
      },
      { label: 'Quote' },
    ),
    newCategory: section('Why BiomEdit', {
      folder: FOLDER,
      heading: 90,
      extra: {
        points: fields.array(fields.object({ heading: heading(70), body: richText() }), {
          label: 'Points',
          description: 'Numbered automatically in this order. The accent colour follows the position. Drag to reorder.',
          itemLabel: (props) => props.fields.heading.value,
          validation: { length: { min: 1 } },
        }),
      },
      image: { shape: 'portrait (cropped to fit)', minSize: '1000 px wide' },
    }),
    recognition: fields.object(
      {
        heading: heading(70),
        awardsLabel: text('Awards column label', 40, { required: true }),
        awards: entries('Awards'),
        grantsLabel: text('Grants column label', 40, { required: true }),
        grants: entries('Grants'),
        button: button(),
      },
      { label: 'Recognition' },
    ),
    partnering: section('How we work with partners', {
      folder: FOLDER,
      heading: 70,
      body: 'rich',
      image: { shape: 'landscape (cropped to fit)', minSize: '1200 px wide' },
      button: true,
    }),
    closing: closing(),
    trademarkNote: text('Third-party trademark note', 900, {
      description: 'Small print at the foot of the page. Update it when the logos change (Home has the same note).',
      multiline: true,
    }),
  },
});
