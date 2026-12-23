// Shared building blocks for page content in the CMS.
//
// Every top-level page is a fixed set of sections, and most sections are
// made of the same parts: eyebrow, heading, body, image + description,
// button. `section()` assembles those parts in that order so every page
// reads the same way to an editor. Sections themselves can't be added or
// removed: that is a design change.
//
// Two rules these helpers enforce:
//  - Character limits come from the design (what fits the layout), and
//    are shown to the editor in the field description.
//  - Blank means hidden: an empty eyebrow or button simply doesn't render.
//
// The content schema in src/content/pageSchema.ts mirrors these shapes.
import { fields } from '@keystatic/core';
import { cardHeading, sectionHeading } from './sectionHeading';

export { cardHeading };

/**
 * A top-level group of fields: one section of a page. Drawn in the CMS as a
 * card with a large title, so sections stand apart from the smaller groups
 * inside them (buttons, cards), which keep Keystatic's own label.
 */
export const group = <T extends Record<string, any>>(label: string, groupFields: T, description?: string) =>
  fields.object({ _title: sectionHeading(label, description), ...groupFields });

// Editors save to the `content` branch; this is its Netlify branch deploy,
// where they can see a change before it's published (see
// .github/workflows/publish-content.yml).
export const PREVIEW = 'https://content--biomedit.netlify.app';

/**
 * The "Draft" tick box on a news post or a publication. The site leaves a
 * draft off the live site and marks it on the preview site: src/utils/drafts.ts.
 */
export const draft = (thing: string) =>
  fields.checkbox({
    label: 'Draft',
    description: `While ticked, this ${thing} is left off the live site. It still shows on the preview site, marked “Draft”, so you can check it. Untick and save when it is ready to go live.`,
    defaultValue: false,
  });

/**
 * Opens a collection's list in the CMS sorted by one of its `columns`,
 * newest or highest first unless `direction` says otherwise. Keystatic has
 * no setting for this; ./keystaticPatches.mjs makes it read `defaultSort`.
 */
export const sortedBy = <T extends object>(collection: T, column: string, direction: 'ascending' | 'descending' = 'descending') =>
  Object.assign(collection, { defaultSort: { column, direction } });

/** Shown under every text field that accepts ™ and footnote markers. */
export const MARKS_NOTE =
  'Type ™ as a normal character; the site raises it automatically. For a footnote number, type the footnote’s marker, e.g. [^usda-license]: the markers are listed under Site-wide → Footnotes.';

type TextOptions = { description?: string; multiline?: boolean; required?: boolean };

/** Plain text with a character limit. */
export const text = (label: string, max: number, { description, multiline, required = false }: TextOptions = {}) =>
  fields.text({
    label,
    description: [description, `Up to ${max} characters.`].filter(Boolean).join(' '),
    multiline,
    validation: { isRequired: required, length: { max } },
  });

export const heading = (max: number, label = 'Heading') => text(label, max, { required: true });

export const eyebrow = (max: number) =>
  text('Eyebrow', max, { description: 'Small label above the heading. Leave blank to hide it.' });

type RichTextOptions = {
  /** Long-form text (FAQ-style and legal pages): also allows section headings and bulleted lists. */
  blocks?: boolean;
  /** A field that holds one paragraph: leaves out the hint about blank lines. */
  single?: boolean;
  /** The closing note about ™ and footnotes; pass '' to leave it out. */
  note?: string;
};

/**
 * Paragraphs with bold, italic and links: the only formatting the page
 * designs support. `blocks` adds headings and bulleted lists for the
 * long-form pages.
 */
export const richText = (label = 'Body', description?: string, { blocks = false, single = false, note = MARKS_NOTE }: RichTextOptions = {}) =>
  fields.markdoc.inline({
    label,
    description: [
      description,
      blocks
        ? 'Leave a blank line between paragraphs. Section headings, bulleted lists, bold, italic and links only.'
        : `${single ? '' : 'Leave a blank line between paragraphs. '}Bold, italic and links only.`,
      note,
    ]
      .filter(Boolean)
      .join(' '),
    options: {
      heading: blocks ? [2, 3] : false,
      blockquote: false,
      orderedList: false,
      unorderedList: blocks,
      table: false,
      image: false,
      divider: false,
      codeBlock: false,
      code: false,
      strikethrough: false,
    },
  });

/** A button or arrow link. Leave either part blank and it doesn't show. */
export const button = (label = 'Button') =>
  fields.object(
    {
      label: text('Label', 30, { description: 'Sentence case, e.g. “Explore our pipeline”. Leave blank to hide the button.' }),
      link: fields.text({
        label: 'Link',
        description: 'A page on this site (e.g. /pipeline) or a full address (https://…).',
        validation: {
          pattern: {
            regex: /^$|^(\/|#|https?:\/\/|mailto:|tel:)\S*$/,
            message: 'Start with / for a page on this site, or https:// for another site. No spaces.',
          },
        },
      }),
    },
    { label, layout: [5, 7] },
  );

type ImageOptions = { shape: string; minSize: string; label?: string };

/**
 * An image plus its description, as two fields: `image` and `imageAlt`.
 * Files are stored in src/assets/pages/<folder> so the site can resize
 * them at build time, whatever size is uploaded.
 */
export const imageWithAlt = (folder: string, { shape, minSize, label = 'Image' }: ImageOptions) => ({
  image: fields.image({
    label,
    description: `JPG or PNG, ${shape}, at least ${minSize}. The site crops to fit and resizes automatically, so a large original is fine.`,
    directory: `src/assets/pages/${folder}`,
    publicPath: `../../assets/pages/${folder}/`,
    validation: { isRequired: true },
  }),
  imageAlt: text(`${label} description`, 150, {
    description: 'Describes the image for screen readers and search engines.',
    required: true,
  }),
});

type SectionParts = {
  /** Folder under src/assets/pages for this page's images. */
  folder: string;
  eyebrow?: number;
  heading: number;
  /** 'rich' for formatted paragraphs, or a character limit for plain text. */
  body?: 'rich' | number;
  /** Section-specific fields (stats, cards, a highlight line…), placed after the body. */
  extra?: Record<string, any>;
  image?: ImageOptions;
  button?: boolean;
  /** True for a section inside another section: it keeps the small label. */
  nested?: boolean;
};

/** The shared section field set: eyebrow, heading, body, extras, image, button. */
export function section(label: string, parts: SectionParts) {
  const sectionFields = {
    ...(parts.eyebrow ? { eyebrow: eyebrow(parts.eyebrow) } : {}),
    heading: heading(parts.heading),
    ...(parts.body === 'rich' ? { body: richText() } : {}),
    ...(typeof parts.body === 'number' ? { body: text('Body', parts.body, { multiline: true, description: MARKS_NOTE }) } : {}),
    ...(parts.extra ?? {}),
    ...(parts.image ? imageWithAlt(parts.folder, parts.image) : {}),
    ...(parts.button ? { button: button() } : {}),
  };
  return parts.nested ? fields.object(sectionFields, { label }) : group(label, sectionFields);
}

/** The band at the top of every page except Home: eyebrow, heading, intro paragraphs, optional image. */
export const intro = (folder: string, opts: { heading?: number; image?: ImageOptions } = {}) =>
  section('Page intro', { folder, eyebrow: 50, heading: opts.heading ?? 90, body: 'rich', image: opts.image });

/** A captioned photo slot: `image` + `imageAlt` under one label. */
export const photo = (folder: string, label: string, shape: string, minSize: string) =>
  fields.object(imageWithAlt(folder, { shape, minSize, label: 'Photo' }), { label });

/** The navy call-to-action band at the foot of a page. */
export const closing = ({ body = false, secondButton = false } = {}) =>
  group(
    'Closing call to action',
    {
      heading: heading(70),
      ...(body ? { body: text('Body', 160, { description: 'One short line under the heading. Leave blank to hide it.' }) } : {}),
      button: button(),
      ...(secondButton ? { secondButton: button('Second button') } : {}),
    },
    'The navy band at the foot of the page.',
  );

/** The company values cards (About and Careers): a name and a short description each. */
export const valueCards = () =>
  fields.array(
    fields.object({
      name: text('Name', 40, { required: true }),
      description: text('Description', 320, { multiline: true, required: true, description: MARKS_NOTE }),
    }),
    {
      label: 'Values',
      description: 'Two to six cards. The accent colour follows the position. Drag to reorder.',
      itemLabel: (props) => props.fields.name.value,
      validation: { length: { min: 2, max: 6 } },
    },
  );

/** Search and social-share details for a page. */
export const seo = (folder: string) =>
  group(
    'Search and sharing',
    {
      title: text('Page title', 60, {
        description: 'Shown in the browser tab and search results, followed by “· BiomEdit”.',
        required: true,
      }),
      description: text('Description', 200, {
        description: 'One or two sentences shown under the title in search results and link previews. Aim for about 160 characters.',
        multiline: true,
      }),
      image: fields.image({
        label: 'Share image (optional)',
        description: 'Shown when the page is shared on LinkedIn, Slack and similar. JPG or PNG, 1200 × 630 px. Leave blank to use the BiomEdit logo.',
        directory: `src/assets/pages/${folder}`,
        publicPath: `../../assets/pages/${folder}/`,
      }),
    },
    'How this page appears in search results and when its link is shared.',
  );
