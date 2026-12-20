// Pipeline page (/pipeline) — one entry in the CMS. Content is stored in
// src/content/pipeline/page.yaml and rendered by src/pages/pipeline.astro
// with PipelineTracker.astro. Home's pipeline rows read the same cards.
//
// Not editable here, on purpose:
//  - The number of stage columns (six) and the lists of focus areas and
//    species (src/data/pipelineOptions.ts): each has a colour or a filter.
//  - The filter labels, section order, icons and the closing band's
//    background image (design).
//
// Footnotes are edited under Site-wide → Footnotes; a [^id] marker in any
// text here shows the number, and the page lists the footnotes it uses.
import { fields, singleton } from '@keystatic/core';
import { focusAreas, speciesOptions, STAGE_COUNT } from '../data/pipelineOptions';
import { MARKS_NOTE, PREVIEW, button, closing, eyebrow, group, heading, imageWithAlt, richText, seo, text } from './fields';

const FOLDER = 'pipeline';

const stageColumn = (n: number) =>
  fields.object(
    {
      eyebrow: text('Label', 20, { required: true }),
      label: text('Name', 50, { required: true }),
    },
    { label: `Column ${n}`, layout: [4, 8] },
  );

const stageOptions = Array.from({ length: STAGE_COUNT }, (_, i) => ({ label: `Column ${i + 1}`, value: String(i + 1) }));

const programCard = fields.object(
  {
    name: text('Program name', 40, { required: true, description: 'As shown on the card, e.g. BE-118.' }),
    region: text('Region', 20, {
      description: 'US, Brazil, ROW or a combination such as “Brazil & ROW”. Leave blank to hide it.',
    }),
    focusArea: fields.select({
      label: 'Focus area',
      description: 'Sets the card’s colour and its filter.',
      options: focusAreas.map(({ label, value }) => ({ label, value })),
      defaultValue: focusAreas[0].value,
    }),
    species: fields.select({
      label: 'Species',
      description: 'Shown on the card; also its filter.',
      options: speciesOptions.map(({ label, value }) => ({ label, value })),
      defaultValue: speciesOptions[0].value,
    }),
    stage: fields.select({
      label: 'Stage column',
      description: 'Which column the card sits in.',
      options: stageOptions,
      defaultValue: '1',
    }),
    mechanism: text('Mechanism', 60, { required: true, description: 'e.g. Nanobody.' }),
    stageNote: text('Status line', 100, {
      description: 'Shown when the card is opened, e.g. “Candidate Optimization / In Vivo Study”. Leave blank to hide it.',
    }),
    description: richText('Description', 'Shown when the card is opened. Use italic for organism names.'),
    link: button('Link (optional)'),
    homeName: text('Name on the Home page', 40, {
      description:
        'Home lists programs by focus area, in the order of these cards. Enter the name to show there, or leave blank to leave this card off Home. Cards that share a name are listed once.',
    }),
  },
  { layout: [8, 4, 4, 4, 4, 12, 12, 12, 12, 12] },
);

export const pipeline = singleton({
  label: 'Pipeline',
  path: 'src/content/pipeline/page',
  format: { data: 'yaml' },
  previewUrl: `${PREVIEW}/pipeline`,
  schema: {
    seo: seo(FOLDER),

    intro: group('Page intro', {
      eyebrow: eyebrow(50),
      heading: heading(90),
      body: richText(),
      button: button(),
      secondButton: button('Second link'),
    }),

    spotlight: group('Featured program', {
      eyebrow: eyebrow(60),
      heading: text('Heading', 110, {
        required: true,
        description: MARKS_NOTE,
      }),
      facts: fields.array(fields.object({ text: richText('Fact', 'One line, shown beside a tick icon.') }), {
        label: 'Facts',
        description: 'One to four short lines. Drag to reorder.',
        itemLabel: (props) => props.fields.text.value.doc.textContent,
        validation: { length: { min: 1, max: 4 } },
      }),
      ...imageWithAlt(FOLDER, { shape: 'landscape (cropped to fit)', minSize: '1200 px wide' }),
      button: button(),
    }),

    focus: group('Focus areas', { heading: heading(70), body: richText() }),

    stages: group(
      'Stage columns',
      {
        stage1: stageColumn(1),
        stage2: stageColumn(2),
        stage3: stageColumn(3),
        stage4: stageColumn(4),
        stage5: stageColumn(5),
        stage6: stageColumn(6),
      },
      'The six columns of the grid, left to right: a small label (e.g. “Stage 1”) above each name. The number of columns is fixed.',
    ),

    programs: group(
      'Programs',
      {
        cards: fields.array(programCard, {
          label: 'Program cards',
          description:
            'One card per program and region, so a program at different stages in two regions has two cards. Within a column, cards appear in this order. Drag to reorder.',
          itemLabel: (props) =>
            `${props.fields.name.value}${props.fields.region.value ? ` (${props.fields.region.value})` : ''} · Column ${props.fields.stage.value}`,
        }),
        label: text('Label above the grid', 60, {
          description: `The small label on the band above the filters. Leave blank to hide it. ${MARKS_NOTE}`,
        }),
        legend: text('Key below the grid', 120, { description: 'Explains the region names. Leave blank to hide it.' }),
        speciesNote: text('Species coverage line', 160, { description: 'Shown under “Species Coverage”. Leave blank to hide it.' }),
      },
      'The cards in the grid, and the two lines under it.',
    ),

    closing: closing(),
  },
});
