// FAQs (/faqs). Content in src/content/faqs/page.yaml, rendered by
// src/pages/faqs.astro. Questions are one list, shown in list order.
// Each has an answer that is always visible, and optionally more text and
// a bulleted list behind "Show more", and a link.
import { fields, singleton } from '@keystatic/core';
import { PREVIEW, button, cardHeading, heading, richText, seo, text } from './fields';

const question = fields.object({
  question: text('Question', 140, { required: true }),
  answer: richText('Answer', 'Always visible under the question. Usually one paragraph.'),
  more: richText('More (optional)', 'Further paragraphs, shown when the visitor chooses “Show more”. Leave blank when the answer says it all.'),
  list: fields.array(
    fields.object({
      name: text('Name', 60, { required: true, description: 'Shown in bold, e.g. a program name.' }),
      description: richText('Description', 'One paragraph, shown after the name.', { single: true }),
    }),
    {
      label: 'List (optional)',
      description: 'A bulleted list of named items, shown under “Show more” after any further paragraphs. Leave empty for none. Drag to reorder.',
      itemLabel: (props) => props.fields.name.value,
    },
  ),
  button: button('Link'),
});

export const faqs = singleton({
  label: 'FAQs',
  path: 'src/content/faqs/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/faqs`,
  schema: {
    seo: seo('faqs'),
    _heading: cardHeading('Page heading'),
    heading: heading(70),
    _questions: cardHeading('Questions'),
    items: fields.array(question, {
      label: 'Questions',
      description: 'Shown on the page in this order. Drag to reorder.',
      itemLabel: (props) => props.fields.question.value,
    }),
  },
});
