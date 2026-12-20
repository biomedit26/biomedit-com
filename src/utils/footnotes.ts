// The site's footnotes, edited in the CMS (Site-wide → Footnotes) and
// stored in src/content/footnotes/list.json.
//
// Each footnote has a stable ID. Editors place one in any CMS text by
// typing its marker, e.g. [^usda-license]; the number shown is the
// footnote's position in the list, so it is the same on every page and
// follows the list when it is reordered. A page's footnote list is built
// from the markers its content actually uses (footnotesIn), so a number
// can't appear without its footnote underneath.
//
// The list is JSON so it can be imported directly: the text helpers in
// richText.ts need the numbers synchronously.
import list from '../content/footnotes/list.json';

export interface Footnote {
  id: string;
  n: number;
  /** Formatted text (markdown), rendered by FootnoteList.astro. */
  text: string;
}

/** A marker as typed in CMS text: [^id]. */
export const FOOTNOTE_MARKER = /\[\^([\w-]+)\]/;

export const footnotes: Footnote[] = list.items.map((item, i) => ({ id: item.name.slug, n: i + 1, text: item.text }));

const byId = new Map(footnotes.map((f) => [f.id, f]));

/** The number shown for a marker, or undefined when no footnote has that ID. */
export const footnoteNumber = (id: string) => byId.get(id)?.n;

/** The footnotes whose markers appear anywhere in the given content, in number order. */
export function footnotesIn(...content: unknown[]): Footnote[] {
  const used = new Set<string>();
  const visit = (value: unknown) => {
    if (typeof value === 'string') {
      for (const m of value.matchAll(new RegExp(FOOTNOTE_MARKER.source, 'g'))) used.add(m[1]);
    } else if (Array.isArray(value)) {
      value.forEach(visit);
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(visit);
    }
  };
  content.forEach(visit);
  return footnotes.filter((f) => used.has(f.id));
}
