// About (/about). Content in src/content/about/page.yaml, rendered by
// src/pages/about.astro. Milestones are a flat list: the page groups
// them by year and month and sorts newest first, so editors only add a line.
import { fields, singleton } from '@keystatic/core';
import { MONTHS } from '../data/months';
import { PREVIEW, button, closing, eyebrow, heading, intro, photo, section, seo, text, valueCards } from './fields';

const FOLDER = 'about';


export const about = singleton({
  label: 'About',
  path: 'src/content/about/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/about`,
  schema: {
    seo: seo(FOLDER),
    intro: intro(FOLDER),
    mission: section('Mission', {
      folder: FOLDER,
      eyebrow: 30,
      heading: 130,
      body: 'rich',
      extra: {
        photoOne: photo(FOLDER, 'Photo 1', 'portrait or square (cropped to fit)', '900 px wide'),
        photoTwo: photo(FOLDER, 'Photo 2', 'portrait or square (cropped to fit)', '900 px wide'),
      },
    }),
    vision: section('Vision', { folder: FOLDER, eyebrow: 30, heading: 150 }),
    values: fields.object(
      { eyebrow: eyebrow(30), intro: text('Intro line', 120), items: valueCards(), button: button() },
      { label: 'Values' },
    ),
    milestones: fields.object(
      {
        eyebrow: eyebrow(30),
        heading: heading(40),
        items: fields.array(
          fields.object(
            {
              year: fields.text({
                label: 'Year',
                validation: { isRequired: true, pattern: { regex: /^\d{4}$/, message: 'Four digits, e.g. 2026.' } },
              }),
              month: fields.select({
                label: 'Month',
                options: [{ label: 'No month (year only)', value: '' }, ...MONTHS.map((m) => ({ label: m, value: m }))],
                defaultValue: '',
              }),
              text: text('Milestone', 220, { multiline: true, required: true }),
            },
            { layout: [3, 9, 12] },
          ),
          {
            label: 'Milestones',
            description: 'Add a line per milestone. The page sorts them newest first and groups them by year and month, so the order here doesn’t matter.',
            itemLabel: (props) => `${props.fields.month.value ? props.fields.month.value + ' ' : ''}${props.fields.year.value} · ${props.fields.text.value}`,
          },
        ),
      },
      { label: 'Milestones' },
    ),
    closing: closing({ body: true }),
  },
});
