// Headings and cards for the CMS screens.
//
// Keystatic draws a group's own label at almost the same size as a field
// label, so a long page reads as one flat list. These are fields that store
// nothing and exist only to be looked at: a large title, an optional line
// of help, and a marker the stylesheet below uses to draw a card.
//
//  - `sectionHeading()` goes first inside a `fields.object()` and turns the
//    whole group into a card. Use it through `group()` in ./fields.
//  - `cardHeading()` goes in front of fields that aren't in a group (a lone
//    field at the foot of a page, the fields of a collection entry) and
//    draws one card around itself and the next `fields` fields.
//
// The cards rely on how Keystatic nests fields (grid > cell > field). If a
// Keystatic update changes that, the cards quietly disappear and the
// headings stay.
import type { BasicFormField } from '@keystatic/core';
import { tokenSchema } from '@keystar/ui/style';
import { Heading, Text } from '@keystar/ui/typography';

const { color, size } = tokenSchema;
const CARD_BORDER = `1px solid ${color.border.neutral}`;
const RADIUS = size.radius.large;
const PAD = size.space.xlarge;
// The gap Keystatic leaves between one field and the next.
const ROW_GAP = size.space.xlarge;

/** Most fields one `cardHeading()` can wrap. */
const MAX_FIELDS = 8;

// A card around loose fields is drawn in slices: the heading's cell is the
// top, each following field's cell is pulled up to meet the one above, and
// the last one closes the box.
const looseCardCss = Array.from({ length: MAX_FIELDS }, (_, i) => {
  const count = i + 1;
  const head = `div:has(> [data-cms-card="${count}"])`;
  const cells = Array.from({ length: count }, (_, k) => `${head}${' + div'.repeat(k + 1)}`);
  return `
${cells.join(',\n')} {
  background: ${color.background.canvas};
  border-inline: ${CARD_BORDER};
  padding-inline: ${PAD};
  margin-top: calc(-1 * ${ROW_GAP});
  padding-top: ${ROW_GAP};
}
${cells[count - 1]} {
  border-bottom: ${CARD_BORDER};
  border-radius: 0 0 ${RADIUS} ${RADIUS};
  padding-bottom: ${PAD};
  margin-bottom: ${size.space.large};
}`;
}).join('\n');

const CSS = `
div:has(> div > [data-cms-section]) {
  background: ${color.background.canvas};
  border: ${CARD_BORDER};
  border-radius: ${RADIUS};
  padding: ${PAD};
  margin-block: ${size.space.large};
}
div:has(> [data-cms-card]) {
  background: ${color.background.canvas};
  border: ${CARD_BORDER};
  border-bottom: 0;
  border-radius: ${RADIUS} ${RADIUS} 0 0;
  padding: ${PAD} ${PAD} 0;
  margin-top: ${size.space.large};
}
[data-cms-section],
[data-cms-card] {
  display: grid;
  gap: ${size.space.regular};
  padding-bottom: ${size.space.large};
  border-bottom: 1px solid ${color.border.muted};
}
${looseCardCss}
`;

function displayOnly(marker: Record<string, string>, title: string, description?: string): BasicFormField<null> {
  return {
    kind: 'form',
    Input() {
      return (
        <div {...marker}>
          <style>{CSS}</style>
          <Heading size="medium" elementType="h2">
            {title}
          </Heading>
          {description && (
            <Text size="regular" color="neutralSecondary">
              {description}
            </Text>
          )}
        </div>
      );
    },
    defaultValue: () => null,
    parse: () => null,
    // Returning undefined means nothing is written to the content file.
    serialize: () => ({ value: undefined }),
    validate: (value) => value,
    reader: { parse: () => null },
  };
}

/** The title of a group of fields. Goes first in a `fields.object()`; see `group()`. */
export const sectionHeading = (title: string, description?: string) =>
  displayOnly({ 'data-cms-section': '' }, title, description);

/** A card around the next `fields` fields (1 to 8) that aren't in a group. */
export function cardHeading(title: string, { fields = 1, description }: { fields?: number; description?: string } = {}) {
  if (fields < 1 || fields > MAX_FIELDS) throw new Error(`cardHeading: fields must be 1 to ${MAX_FIELDS}`);
  return displayOnly({ 'data-cms-card': String(fields) }, title, description);
}
