// Content-side mirror of the CMS building blocks in src/cms/fields.ts —
// keep the two in sync. Text fields the CMS leaves blank arrive as ''
// (or missing in hand-written files), so everything optional accepts both.
import { z, type SchemaContext } from 'astro:content';

type Image = SchemaContext['image'];

export const optionalText = z.string().nullish();

export const button = z.object({ label: optionalText, link: optionalText }).default({});

/** Formatted text, stored as markdown. */
export const richText = z.string().default('');

export const imageWithAlt = (image: Image) => ({ image: image(), imageAlt: z.string() });

/** Mirrors intro() in src/cms/fields.ts; pass `image` only for pages whose intro has one. */
export const intro = (image?: Image) =>
  z.object({ eyebrow: optionalText, heading: z.string(), body: richText, ...(image ? imageWithAlt(image) : {}) });

export const photo = (image: Image) => z.object(imageWithAlt(image));

export const closing = z.object({ heading: z.string(), body: optionalText, button, secondButton: button });

export const seo = (image: Image) =>
  z.object({ title: z.string(), description: optionalText, image: image().nullish() });
