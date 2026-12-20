// Site-wide content (Site-wide in the CMS sidebar): the footnotes and the
// alert bar.
//
// Footnotes — src/content/footnotes/list.json, read by
// src/utils/footnotes.ts. Each footnote has an ID that never changes;
// editors place it in any text by typing its marker, [^id]. The number
// shown is the footnote's position in this list, the same on every page.
// It's JSON (not YAML like the pages) so the site can import it directly.
//
// Alert bar — src/content/alert-bar/settings.yaml, shown by
// src/layouts/FieldNotesLayout.astro through AnnouncementBar.astro.
import { fields, singleton } from '@keystatic/core';
import { alertPages } from '../data/alertPages';
import { PREVIEW, button, cardHeading, richText, text } from './fields';

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ID_MESSAGE = 'Lower-case letters, numbers and hyphens only, e.g. usda-license.';

export const footnotes = singleton({
  label: 'Footnotes',
  path: 'src/content/footnotes/list',
  format: { data: 'json' },
  previewUrl: `${PREVIEW}/legal`,
  schema: {
    _list: cardHeading('Footnotes', {
      description:
        'The numbered notes at the foot of a page. To use one, type its marker (for example [^usda-license]) in any text field: the site shows the number there and adds the footnote under that page. The Legal page lists them all.',
    }),
    items: fields.array(
      fields.object({
        name: fields.slug({
          name: {
            label: 'Name',
            description: 'For this list only; not shown on the site.',
            validation: { isRequired: true, length: { max: 60 } },
          },
          slug: {
            label: 'Marker ID',
            description:
              'What goes inside the marker: an ID of usda-license is typed as [^usda-license]. Set it once when the footnote is created. Don’t change it afterwards: every marker that uses it would stop working.',
            validation: { length: { min: 1, max: 40 }, pattern: { regex: ID_PATTERN, message: ID_MESSAGE } },
          },
        }),
        text: richText('Footnote text', 'One paragraph.', { single: true, note: 'Type ™ as a normal character; the site raises it automatically.' }),
      }),
      {
        label: 'Footnotes',
        description:
          'Numbered in this order, 1 first, and the numbers are the same on every page. Dragging one to a new position renumbers it everywhere. Before deleting one, remove its marker from the pages that use it; a marker with no footnote shows as typed.',
        slugField: 'name',
        itemLabel: (props) => `${props.fields.name.value.name} · [^${props.fields.name.value.slug}]`,
      },
    ),
  },
});

export const alertBar = singleton({
  label: 'Alert bar',
  path: 'src/content/alert-bar/settings',
  format: { data: 'yaml' },
  previewUrl: PREVIEW,
  schema: {
    _bar: cardHeading('Alert bar', {
      fields: 4,
      description:
        'The navy strip across the top of the site, above the menu. Visitors can close it; it stays closed for the rest of their visit.',
    }),
    enabled: fields.checkbox({
      label: 'Show the alert bar',
      description: 'Untick to take the bar off the site. The message below is kept for next time.',
      defaultValue: false,
    }),
    badge: text('Badge', 12, { description: 'The small amber label before the message, e.g. “New”. Leave blank to hide it.' }),
    message: text('Message', 160, { description: 'One sentence.', multiline: true, required: true }),
    link: button('Link'),
    _where: cardHeading('Where it shows'),
    where: fields.conditional(
      fields.select({
        label: 'Show on',
        options: [
          { label: 'Every page', value: 'all' },
          { label: 'Only the pages ticked below', value: 'selected' },
        ],
        defaultValue: 'all',
      }),
      {
        all: fields.empty(),
        selected: fields.multiselect({
          label: 'Pages',
          description: 'The bar shows on the ticked pages and nowhere else.',
          options: alertPages.map(({ value, label }) => ({ value, label })),
        }),
      },
    ),
    _version: cardHeading('New message'),
    version: fields.text({
      label: 'Message ID',
      description:
        'A short label for this message, e.g. series-c-close. Change it whenever you post a new message: visitors who closed the previous one will then see the new one. Leave it alone when you are only fixing a typo.',
      validation: { isRequired: true, length: { max: 60 }, pattern: { regex: ID_PATTERN, message: ID_MESSAGE.replace('usda-license', 'series-c-close') } },
    }),
  },
});
