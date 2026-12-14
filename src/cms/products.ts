// Products (/products) — the CPerf LLV page. Content in
// src/content/products/page.yaml, rendered by src/pages/products.astro.
// Much of this copy is regulatory language: change it only with approval.
// The numbered footnotes under the page stay in src/data/footnotes.ts
// until CMS phase 5; type [^1] or [^2] where a footnote number belongs.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, button, closing, eyebrow, heading, imageWithAlt, intro, photo, richText, section, seo, text } from './fields';

const FOLDER = 'products';

const productCard = (label: string) =>
  fields.object(
    {
      heading: heading(70),
      body: richText(),
      ...imageWithAlt(FOLDER, { shape: 'landscape (cropped to fit)', minSize: '1000 px wide' }),
    },
    { label },
  );

export const products = singleton({
  label: 'Products',
  path: 'src/content/products/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/products`,
  schema: {
    seo: seo(FOLDER),
    intro: intro(FOLDER, { heading: 120 }),
    problem: fields.object(
      { eyebrow: eyebrow(30), stat: text('Big number', 8, { required: true }), body: richText() },
      { label: 'The problem' },
    ),
    solution: fields.object(
      {
        eyebrow: eyebrow(30),
        lead: richText('Lead paragraph'),
        highlight: richText('Availability line', 'One line, shown beside the tick icon.'),
        factNumber: text('Fact number', 6, { description: 'e.g. “1st”.' }),
        factText: text('Fact text', 170, { multiline: true }),
      },
      { label: 'The solution' },
    ),
    production: section('What it means for production', {
      folder: FOLDER,
      heading: 60,
      extra: {
        facts: fields.array(fields.object({ label: text('Label', 20, { required: true }), body: richText() }), {
          label: 'Facts',
          description: 'A short label and one or more paragraphs each. Drag to reorder.',
          itemLabel: (props) => props.fields.label.value,
          validation: { length: { min: 1 } },
        }),
      },
      image: { shape: 'landscape (cropped to fit)', minSize: '1200 px wide' },
    }),
    administration: section('How it is administered', {
      folder: FOLDER,
      heading: 60,
      body: 'rich',
      image: { shape: 'diagram or illustration, any shape', minSize: '1200 px wide' },
    }),
    quote: fields.object(
      {
        text: text('Quote', 280, { description: 'Include the quotation marks.', multiline: true, required: true }),
        attribution: text('Attribution', 80, { description: 'Name, title, company. Leave blank to hide it.' }),
        photoOne: photo(FOLDER, 'Photo 1 (landscape)', 'landscape (3:2)', '1200 × 800 px'),
        photoTwo: photo(FOLDER, 'Photo 2 (portrait)', 'portrait (2:3)', '800 × 1200 px'),
      },
      { label: 'Quote' },
    ),
    otherProducts: fields.object(
      { heading: heading(60), cardOne: productCard('Card 1'), cardTwo: productCard('Card 2'), button: button() },
      { label: 'Other products' },
    ),
    disclaimer: richText('Legal disclaimer', 'Small print above the footnotes.'),
    closing: closing({ secondButton: true }),
  },
});
