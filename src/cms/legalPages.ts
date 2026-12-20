// The long-form legal pages: Legal (/legal), Privacy Policy
// (/privacy-policy) and Compliance (/compliance). Content in
// src/content/<page>/page.yaml, rendered by the page files through
// src/components/LegalPage.astro.
//
// Each is a heading, an optional "last updated" date and one body of
// text with section headings and bulleted lists. Legal also shows the
// full footnote list; Compliance also has the IBC meeting minutes, a list
// of PDFs.
//
// The Cookie Policy isn't here: it is Termly's live embed
// (src/pages/cookies.astro) and is managed in Termly.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, cardHeading, richText, seo, text } from './fields';

const pageFields = (folder: string, bodyNote?: string) => ({
  seo: seo(folder),
  _page: cardHeading('Page', { fields: 3 }),
  heading: text('Page heading', 90, { required: true }),
  lastUpdated: fields.date({
    label: 'Last updated (optional)',
    description: 'Shown in small type above the heading, e.g. “Last updated: 26 Jan, 2024”. Leave blank to hide the line.',
  }),
  body: richText('Body', bodyNote, {
    blocks: true,
    note: 'Type {year} where the current year belongs (in a copyright line, say). A footnote marker such as [^usda-license] shows the footnote’s number.',
  }),
});

export const legal = singleton({
  label: 'Legal',
  path: 'src/content/legal/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/legal`,
  schema: {
    ...pageFields('legal', 'Regulatory and legal language: change it only with approval.'),
    _footnotes: cardHeading('Footnote list'),
    footnotesHeading: text('Heading above the footnote list', 80, {
      description: 'The list under it shows every footnote from Site-wide → Footnotes, and updates itself. Leave blank to hide the heading and the list.',
    }),
  },
});

export const privacyPolicy = singleton({
  label: 'Privacy Policy',
  path: 'src/content/privacy-policy/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/privacy-policy`,
  schema: pageFields('privacy-policy', 'Legal language: change it only with approval, and update the date above when you do.'),
});

export const compliance = singleton({
  label: 'Compliance',
  path: 'src/content/compliance/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/compliance`,
  schema: {
    ...pageFields('compliance'),
    _minutes: cardHeading('IBC meeting minutes', {
      fields: 2,
      description: 'The list of PDFs under the body text. Leave the list empty to hide the section.',
    }),
    minutesHeading: text('Heading', 60),
    // The key and the file field's name set where PDFs are stored:
    // /resources/ibc-minutes/<file name>/minutes.pdf.
    'ibc-minutes': fields.array(
      fields.object({
        name: fields.slug({
          name: {
            label: 'Link text',
            description: 'As shown on the page: the meeting date written out, e.g. “Thursday, March 12, 2026”.',
            validation: { isRequired: true, length: { max: 60 } },
          },
          slug: { label: 'File name', description: 'Filled in from the link text. Leave as is; it only needs to be different for each meeting.' },
        }),
        date: fields.date({
          label: 'Meeting date',
          description: 'Sets the order (newest first) and the year heading the link is listed under.',
          validation: { isRequired: true },
        }),
        minutes: fields.file({
          label: 'Minutes (PDF)',
          description: 'The approved minutes as a PDF. The link opens it in a new tab.',
          directory: 'public/resources',
          publicPath: '/resources/',
          validation: { isRequired: true },
        }),
      }),
      {
        label: 'Meetings',
        description: 'One entry per meeting. The page sorts them by date and groups them by year, so the order here doesn’t matter.',
        slugField: 'name',
        itemLabel: (props) => props.fields.name.value.name,
      },
    ),
  },
});
