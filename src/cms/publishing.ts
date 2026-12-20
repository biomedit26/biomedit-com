// The "Pause publishing" switch (Publishing in the CMS sidebar).
//
// Saved to src/content/publishing/settings.json on the `content` branch.
// The site itself never reads it. Two things do:
//  - .github/workflows/publish-content.yml, which publishes nothing while
//    `paused` is true (not even "Publish now"), and
//  - the /publish page (src/utils/publishing.ts), which shows the pause.
// It's JSON, not YAML like the pages, so both can read it without a parser.
import { fields, singleton } from '@keystatic/core';
import { cardHeading, text } from './fields';

export const publishing = singleton({
  label: 'Pause publishing',
  path: 'src/content/publishing/settings',
  format: { data: 'json' },
  schema: {
    _pause: cardHeading('Pause publishing', {
      fields: 2,
      description:
        'Normally, what you save goes live on its own about two hours after the last save. Pause publishing to hold changes until they are approved: they still appear on the preview site, but nothing goes live.',
    }),
    paused: fields.checkbox({
      label: 'Pause publishing',
      description:
        'While this is ticked, nothing saved in the CMS goes live, and “Publish now” is switched off. This covers every change by every author. Untick it and save to let the waiting changes go live.',
      defaultValue: false,
    }),
    note: text('Note', 140, {
      description: 'Why publishing is paused and who is approving, e.g. “Waiting for sign-off on the Pipeline update.” Shown on the Publish page.',
    }),
  },
});
