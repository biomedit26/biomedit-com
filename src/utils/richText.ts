// Turns text typed in the CMS into the HTML the page components expect.
//
// - richParagraphs(): formatted fields (bold, italic, links; stored as
//   markdown) → one HTML string per paragraph, the same shape the
//   modules' `paragraphs` props and `<p set:html>` already use.
// - inlineText(): plain single-line fields (headings, eyebrows, labels).
//
// Both raise ™ into <sup>, matching the hand-written copy (see the `sup`
// rule in src/styles/global.css); ® is left as typed, as it is across the
// site. Links to other sites open in a new tab.
import Markdoc, { type Config, type RenderableTreeNode } from '@markdoc/markdoc';

// @markdoc/markdoc is a CommonJS package: take Tag from the default export.
const { Tag } = Markdoc;

const MARKS = /(™)/;
const OWN_HOSTS = ['biomedit.com', 'www.biomedit.com'];

/** True for a full address on another site (not a /path, #anchor or mailto:). */
export function isExternal(href: string) {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return !OWN_HOSTS.includes(new URL(href).hostname);
  } catch {
    return false;
  }
}

/** Attributes for a link or button: other sites open in a new tab. */
export const linkAttrs = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const config: Config = {
  nodes: {
    link: {
      children: ['strong', 'em', 's', 'code', 'text', 'tag'],
      attributes: { href: { type: String }, title: { type: String } },
      transform(node, cfg) {
        const attrs = node.transformAttributes(cfg);
        return new Tag('a', { ...attrs, ...linkAttrs(String(attrs.href ?? '')) }, node.transformChildren(cfg));
      },
    },
  },
};

function raiseMarks(node: RenderableTreeNode, insideSup = false): RenderableTreeNode[] {
  if (typeof node === 'string') {
    if (insideSup || !MARKS.test(node)) return [node];
    return node
      .split(MARKS)
      .filter(Boolean)
      .map((part) => (MARKS.test(part) ? new Tag('sup', {}, [part]) : part));
  }
  if (Tag.isTag(node)) {
    const inSup = insideSup || node.name === 'sup';
    node.children = node.children.flatMap((child) => raiseMarks(child, inSup));
  }
  return [node];
}

/** Formatted CMS text → the inner HTML of each paragraph. */
export function richParagraphs(markdown: string | null | undefined): string[] {
  if (!markdown?.trim()) return [];
  const doc = Markdoc.transform(Markdoc.parse(markdown), config);
  const blocks = Tag.isTag(doc) ? doc.children : [doc];
  return blocks
    .flatMap((block) => raiseMarks(block))
    .map((block) => (Tag.isTag(block) && block.name === 'p' ? Markdoc.renderers.html(block.children) : Markdoc.renderers.html(block)))
    .filter((html) => html.trim() !== '');
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Plain CMS text → HTML-safe text with ™ raised. Use with set:html. */
export const inlineText = (text: string | null | undefined) =>
  escapeHtml(text ?? '').replace(new RegExp(MARKS, 'g'), '<sup>$1</sup>');
