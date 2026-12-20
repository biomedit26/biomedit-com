// Home page (/) — one entry in the CMS, one field group per section of
// the page, in page order. Content is stored in src/content/home/page.yaml
// and rendered by src/pages/index.astro + FieldNotesHomeBody.astro.
//
// Not editable here, on purpose:
//  - Section order, layout, icons and the background artwork (design).
//  - The pipeline rows under the lead program: they list the cards on
//    the Pipeline page that have a "Name on the Home page", so they're
//    edited there.
//  - The partner logo grid: it shows the logos from the Investors &
//    Partners page, so they're edited there.
//  - The news list: always the three most recent posts.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, button, cardHeading, group, heading, imageWithAlt, richText, section, seo, text } from './fields';

const FOLDER = 'home';

const card = (label: string) =>
  fields.object({ heading: heading(50), body: richText() }, { label });

const photo = (label: string, shape: string, minSize: string) =>
  fields.object(imageWithAlt(FOLDER, { shape, minSize, label: 'Photo' }), { label });

export const home = singleton({
  label: 'Home',
  path: 'src/content/home/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/`,
  schema: {
    seo: seo(FOLDER),

    hero: section('Hero', { folder: FOLDER, eyebrow: 50, heading: 70, body: 260, button: true }),

    whoWeAre: section('Who we are', {
      folder: FOLDER,
      heading: 60,
      body: 'rich',
      image: { shape: 'landscape (3:2)', minSize: '1200 × 800 px' },
      button: true,
    }),

    whatWeDo: section('What we do', {
      folder: FOLDER,
      heading: 60,
      body: 'rich',
      extra: {
        cardOne: card('Card 1 (strain engineering icon)'),
        cardTwo: card('Card 2 (computational biology icon)'),
        cardThree: card('Card 3 (strain library icon)'),
      },
      button: true,
    }),

    pipeline: section('Pipeline', {
      folder: FOLDER,
      heading: 40,
      extra: {
        subheading: text('Subheading', 80),
        leadProgram: section('Lead program', {
          nested: true,
          folder: FOLDER,
          eyebrow: 60,
          heading: 40,
          body: 'rich',
          extra: {
            highlight: text('Highlight line', 110, {
              description: 'Status line shown under the link, e.g. a licensure or launch milestone. Leave blank to hide it.',
            }),
          },
          image: { shape: 'landscape (3:2)', minSize: '1200 × 800 px' },
          button: true,
        }),
      },
      button: true,
    }),

    quote: group('Quote', {
      text: text('Quote', 280, {
        description: 'Include the quotation marks.',
        multiline: true,
        required: true,
      }),
      attribution: text('Attribution', 80, { description: 'Name, title, company. Leave blank to hide it.' }),
      photoOne: photo('Photo 1 (landscape)', 'landscape (3:2)', '1200 × 800 px'),
      photoTwo: photo('Photo 2 (portrait)', 'portrait (2:3)', '800 × 1200 px'),
    }),

    partners: section('Investors and partners', { folder: FOLDER, heading: 90, body: 'rich', button: true }),

    team: section('Team and experience', {
      folder: FOLDER,
      heading: 60,
      body: 'rich',
      extra: {
        stats: fields.array(
          fields.object({ value: text('Number', 8, { required: true }), label: text('Label', 50, { required: true }) }, { layout: [4, 8] }),
          {
            label: 'Stats',
            description: 'Exactly four. Also shown at the top of the Team page. Drag to reorder.',
            itemLabel: (props) => `${props.fields.value.value} · ${props.fields.label.value}`,
            validation: { length: { min: 4, max: 4 } },
          },
        ),
      },
      button: true,
    }),

    news: section('Latest news', { folder: FOLDER, heading: 60, button: true }),

    closing: section('Closing call to action', { folder: FOLDER, heading: 70, button: true }),

    _smallPrint: cardHeading('Small print'),
    trademarkNote: text('Third-party trademark note', 900, {
      description: 'Small print at the foot of the page. Update it when the partner logos change.',
      multiline: true,
    }),
  },
});
