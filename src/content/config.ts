import { defineCollection, z } from 'astro:content';
import { teamGroups } from '../data/teamGroups';
import { button, imageWithAlt, optionalText, richText, seo } from './pageSchema';

// Point your Obsidian vault at src/content/notes.
// Every markdown file you save there needs this frontmatter:
//
// ---
// title: "Some title"
// date: 2026-07-08
// summary: "One line, optional"
// ---

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    summary: z.string().optional(),
  }),
});

// News & Insights posts — one markdown file per post in src/content/news.
// `category` drives the pill filter on /news (press-release | article |
// event | in-the-news | videos-podcasts — `event` is defined but currently
// unused by any post; the Events top-level nav item is deferred, see
// design_handoff_field_notes). `secondaryCategory` lets one post also
// surface under a second filter pill (e.g. a podcast episode that's both
// Videos & Podcasts and In the News) without duplicating the file.
// `source` is only set for third-party reposts (e.g. "Feedstuffs (Informa
// Markets)") and is shown in place of the category label in the article
// hero. `image`/`imageAlt` are optional — posts without an assigned image
// fall back to a video-derived thumbnail (see videoUrl) or a plain
// placeholder. `imageCaption` is optional text shown under the lead image
// (image posts only). `videoUrl` accepts a YouTube URL (any common format) or a
// direct video file URL; when set, the article page embeds a real player
// instead of a text link. `metaTitle`/`metaDescription` are optional SEO
// overrides — metaTitle feeds the <title> tag (can be tighter than the
// on-page <h1>), metaDescription feeds <meta name="description"> and the
// Open Graph tags, falling back to `lead` when omitted.
const newsCategories = ['press-release', 'article', 'event', 'in-the-news', 'videos-podcasts'] as const;
const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(newsCategories),
    // Embargoed/unpublished posts — set true to keep a post fully out of
    // the site (no listing entry, no generated page, no sitemap entry)
    // until it's ready to go live. Remove the field (or set false) and
    // deploy to publish.
    draft: z.boolean().optional(),
    // The Keystatic CMS's secondary-category select uses '' to represent
    // "none" (a plain select can't omit itself from frontmatter the way an
    // optional field can) — accepted here alongside undefined for
    // hand-authored files that simply omit the key. Downstream code
    // (news.astro) already treats both as falsy via `.filter(Boolean)`.
    secondaryCategory: z.union([z.enum(newsCategories), z.literal('')]).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    lead: z.string(),
    source: z.string().optional(),
    videoUrl: z.string().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// People — edited in the CMS (keystatic.config.tsx; keep the two schemas
// in sync). Headshots live in src/assets/people and go through `image()`
// so Astro resizes them at build time, whatever size an editor uploads.
// `headshotAlt` and `linkedin` are optional: a blank alt falls back to
// "Portrait of / Headshot of <name>" and a blank LinkedIn hides the link.

// Executive leadership — one markdown file per person in
// src/content/leadership; the body is the bio shown on /leadership/<slug>.
// The filename is the URL slug, so it stays put when a name changes.
// `order` sets the position in the grid on /team (lowest first).
const leadership = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      jobTitle: z.string(),
      headshot: image(),
      headshotAlt: z.string().optional(),
      linkedin: z.string().nullish(),
      order: z.number(),
    }),
});

// Team members (/team) and board (/board-of-directors) — each is one YAML
// file holding a list, shown in list order. `name` is a { name, slug }
// pair because Keystatic files each person's photo under their slug, so
// reordering the list doesn't move any images.
const personName = z.object({ name: z.string(), slug: z.string() });
const teamGroupValues = teamGroups.map((g) => g.value) as [string, ...string[]];

const team = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      members: z.array(
        z.object({
          name: personName,
          jobTitle: z.string(),
          group: z.enum(teamGroupValues),
          headshot: image(),
          headshotAlt: z.string().optional(),
          linkedin: z.string().nullish(),
        }),
      ),
    }),
});

const board = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      members: z.array(
        z.object({
          name: personName,
          role: z.string(),
          headshot: image(),
          headshotAlt: z.string().optional(),
          linkedin: z.string().nullish(),
        }),
      ),
    }),
});

// Top-level pages — one collection per page, each a single YAML file
// (src/content/<page>/page.yaml) edited in the CMS. The page's sections
// are fixed; these schemas mirror src/cms/<page>.ts. Images live in
// src/assets/pages/<page> and are resized at build.
const home = defineCollection({
  type: 'data',
  schema: ({ image }) => {
    const card = z.object({ heading: z.string(), body: richText });
    const photo = z.object(imageWithAlt(image));
    return z.object({
      seo: seo(image),
      hero: z.object({ eyebrow: optionalText, heading: z.string(), body: optionalText, button }),
      whoWeAre: z.object({ heading: z.string(), body: richText, ...imageWithAlt(image), button }),
      whatWeDo: z.object({ heading: z.string(), body: richText, cardOne: card, cardTwo: card, cardThree: card, button }),
      pipeline: z.object({
        heading: z.string(),
        subheading: optionalText,
        leadProgram: z.object({
          eyebrow: optionalText,
          heading: z.string(),
          body: richText,
          highlight: optionalText,
          ...imageWithAlt(image),
          button,
        }),
        button,
      }),
      quote: z.object({ text: z.string(), attribution: optionalText, photoOne: photo, photoTwo: photo }),
      partners: z.object({ heading: z.string(), body: richText, button }),
      team: z.object({
        heading: z.string(),
        body: richText,
        stats: z.array(z.object({ value: z.string(), label: z.string() })),
        button,
      }),
      news: z.object({ heading: z.string(), button }),
      closing: z.object({ heading: z.string(), button }),
      trademarkNote: optionalText,
    });
  },
});

export const collections = { notes, news, leadership, team, board, home };
