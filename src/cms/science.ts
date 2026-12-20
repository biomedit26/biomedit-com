// Our Platform (/science). Content in src/content/science/page.yaml,
// rendered by src/pages/science.astro. The numbered footnote under the
// page comes from Site-wide → Footnotes, via the [^id] marker in the text.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, closing, heading, intro, richText, section, seo, text } from './fields';

const FOLDER = 'science';

const focusCard = (label: string) =>
  fields.object({ title: heading(40, 'Title'), description: text('Description', 140, { multiline: true, required: true }) }, { label });

export const science = singleton({
  label: 'Our Platform',
  path: 'src/content/science/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/science`,
  schema: {
    seo: seo(FOLDER),
    intro: intro(FOLDER),
    focus: section('Focus areas', {
      folder: FOLDER,
      heading: 80,
      body: 'rich',
      extra: {
        infectious: focusCard('Card 1 (teal)'),
        chronic: focusCard('Card 2 (amber)'),
        sustainability: focusCard('Card 3 (green)'),
      },
    }),
    lifecycle: section('Lifecycle', {
      folder: FOLDER,
      heading: 90,
      body: 'rich',
      extra: {
        stages: fields.array(fields.object({ heading: heading(80), body: richText() }), {
          label: 'Stages',
          description: 'Numbered automatically in this order. If the count changes, update the body text above, which says how many stages there are. Drag to reorder.',
          itemLabel: (props) => props.fields.heading.value,
          validation: { length: { min: 1 } },
        }),
      },
      image: { shape: 'portrait (cropped to fit)', minSize: '1000 px wide' },
      button: true,
    }),
    platformAction: section('Platform in action', {
      folder: FOLDER,
      eyebrow: 40,
      heading: 60,
      body: 'rich',
      image: { shape: 'landscape (cropped to fit)', minSize: '1200 px wide' },
      button: true,
    }),
    guidedBiotics: section('Guided Biotics', {
      folder: FOLDER,
      heading: 60,
      body: 'rich',
      image: { shape: 'illustration, any shape', minSize: '1000 px wide' },
    }),
    closing: closing({ secondButton: true }),
  },
});
