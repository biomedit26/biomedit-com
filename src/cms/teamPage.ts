// Our Team (/team) and Board of Directors (/board-of-directors): the
// text around the people lists. The lists themselves are under People in
// the CMS, and the Team page's stats are shared with Home (Pages → Home →
// Team and experience → Stats).
import { singleton } from '@keystatic/core';
import { PREVIEW, cardHeading, closing, heading, intro, seo } from './fields';

export const teamPage = singleton({
  label: 'Our Team',
  path: 'src/content/team-page/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/team`,
  schema: {
    seo: seo('team'),
    intro: intro('team', { image: { shape: 'landscape (3:2)', minSize: '1600 × 1067 px' } }),
    _headings: cardHeading('Section headings', {
      fields: 2,
      description: 'The headings above the two groups of people. The people themselves are under People in the sidebar.',
    }),
    leadershipHeading: heading(40, 'Leadership section heading'),
    membersHeading: heading(40, 'Team members section heading'),
    closing: closing({ body: true }),
  },
});

export const boardPage = singleton({
  label: 'Board of Directors',
  path: 'src/content/board-page/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/board-of-directors`,
  schema: {
    seo: seo('board'),
    intro: intro('board'),
    closing: closing({ secondButton: true }),
  },
});
