// Publications and Patents (/publications).
//
// Publications are a collection: one entry per paper, in
// src/content/publications. The page sorts them by date, newest first,
// and features the newest at the top, so adding a paper is just a new
// entry. The list in the CMS opens in the same order. The rest of the
// page (headings, patents) is the singleton below, stored in
// src/content/publications-page/page.yaml.
import { collection, fields, singleton } from '@keystatic/core';
import { PREVIEW, cardHeading, closing, draft, group, heading, intro, richText, seo, sortedBy, text } from './fields';

export const publications = sortedBy(collection({
  label: 'Publications',
  slugField: 'title',
  path: 'src/content/publications/*',
  format: { data: 'yaml' },
  columns: ['journal', 'date', 'draft'],
  previewUrl: `${PREVIEW}/publications`,
  schema: {
    _status: cardHeading('Status'),
    draft: draft('paper'),
    _paper: cardHeading('Paper', { fields: 4 }),
    title: fields.slug({
      name: { label: 'Title', description: 'The paper’s full title.', validation: { isRequired: true } },
      slug: { label: 'File name', description: 'Filled in from the title. Leave as is.' },
    }),
    journal: text('Journal', 80, { required: true }),
    date: fields.date({
      label: 'Publication date',
      description: 'Sets the order on the page: the newest paper is featured at the top.',
      validation: { isRequired: true },
    }),
    description: text('Summary', 1000, {
      description: 'A few sentences. Shown only while this is the newest (featured) paper.',
      multiline: true,
    }),
    _link: cardHeading('Link and cover', { fields: 2 }),
    link: fields.url({ label: 'Link to the paper', description: 'Full address, e.g. https://doi.org/…', validation: { isRequired: true } }),
    image: fields.image({
      label: 'Journal cover or logo',
      description: 'JPG or PNG, square, at least 400 × 400 px.',
      directory: 'src/assets/publications',
      publicPath: '../../assets/publications/',
      validation: { isRequired: true },
    }),
  },
}), 'date');

export const publicationsPage = singleton({
  label: 'Publications and Patents',
  path: 'src/content/publications-page/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/publications`,
  schema: {
    seo: seo('publications'),
    intro: intro('publications'),
    publications: group(
      'Publications section',
      {
        heading: heading(70),
        featuredEyebrow: text('Label on the newest paper', 30),
        featuredLinkLabel: text('Link label on the newest paper', 30),
      },
      'The papers themselves are under Publications in the sidebar.',
    ),
    patents: group('Patents section', {
      heading: heading(110),
      body: richText('Intro'),
      items: fields.array(
        fields.object({ number: text('Patent number', 40, { required: true }), title: text('Title', 140, { required: true, description: 'Without quotation marks; the page adds them.' }) }),
        { label: 'Patent cards', itemLabel: (props) => `${props.fields.number.value} · ${props.fields.title.value}` },
      ),
      coverageHeading: text('Coverage list heading', 60),
      coverage: fields.array(text('Point', 200, { required: true }), {
        label: 'Coverage list',
        description: 'Leave empty to hide the list. Drag to reorder.',
        itemLabel: (props) => props.value,
      }),
    }),
    closing: closing(),
  },
});
