// Top-level pages — one collection per page, each a single YAML file
// (src/content/<page>/page.yaml) edited in the CMS. A page's sections are
// fixed; these schemas mirror src/cms/<page>.ts field for field. Images
// live in src/assets/pages/<page> and are resized at build.
import { defineCollection, z } from 'astro:content';
import { button, closing, imageWithAlt, intro, optionalText, photo, richText, seo } from './pageSchema';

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

const valueCards = z.array(z.object({ name: z.string(), description: z.string() }));

const about = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      intro: intro(),
      mission: z.object({ eyebrow: optionalText, heading: z.string(), body: richText, photoOne: photo(image), photoTwo: photo(image) }),
      vision: z.object({ eyebrow: optionalText, heading: z.string() }),
      values: z.object({ eyebrow: optionalText, intro: optionalText, items: valueCards, button }),
      milestones: z.object({
        eyebrow: optionalText,
        heading: z.string(),
        items: z.array(z.object({ year: z.string(), month: optionalText, text: z.string() })),
      }),
      closing,
    }),
});

const teamPage = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({ seo: seo(image), intro: intro(image), leadershipHeading: z.string(), membersHeading: z.string(), closing }),
});

const boardPage = defineCollection({
  type: 'data',
  schema: ({ image }) => z.object({ seo: seo(image), intro: intro(), closing }),
});

const science = defineCollection({
  type: 'data',
  schema: ({ image }) => {
    const focusCard = z.object({ title: z.string(), description: z.string() });
    return z.object({
      seo: seo(image),
      intro: intro(),
      focus: z.object({ heading: z.string(), body: richText, infectious: focusCard, chronic: focusCard, sustainability: focusCard }),
      lifecycle: z.object({
        heading: z.string(),
        body: richText,
        stages: z.array(z.object({ heading: z.string(), body: richText })),
        ...imageWithAlt(image),
        button,
      }),
      platformAction: z.object({ eyebrow: optionalText, heading: z.string(), body: richText, ...imageWithAlt(image), button }),
      guidedBiotics: z.object({ heading: z.string(), body: richText, ...imageWithAlt(image) }),
      closing,
    });
  },
});

const quote = (image: Parameters<typeof photo>[0]) =>
  z.object({ text: z.string(), attribution: optionalText, photoOne: photo(image), photoTwo: photo(image) });

const products = defineCollection({
  type: 'data',
  schema: ({ image }) => {
    const productCard = z.object({ heading: z.string(), body: richText, ...imageWithAlt(image) });
    return z.object({
      seo: seo(image),
      intro: intro(),
      problem: z.object({ eyebrow: optionalText, stat: z.string(), body: richText }),
      solution: z.object({ eyebrow: optionalText, lead: richText, highlight: richText, factNumber: optionalText, factText: optionalText }),
      production: z.object({
        heading: z.string(),
        facts: z.array(z.object({ label: z.string(), body: richText })),
        ...imageWithAlt(image),
      }),
      administration: z.object({ heading: z.string(), body: richText, ...imageWithAlt(image) }),
      quote: quote(image),
      otherProducts: z.object({ heading: z.string(), cardOne: productCard, cardTwo: productCard, button }),
      disclaimer: richText,
      closing,
    });
  },
});

// Publications: one YAML file per paper in src/content/publications
// (a CMS collection), plus the page's own text in publications-page.
const publications = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      journal: z.string(),
      date: z.coerce.date(),
      description: optionalText,
      link: z.string(),
      image: image(),
    }),
});

const publicationsPage = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      intro: intro(),
      publications: z.object({ heading: z.string(), featuredEyebrow: optionalText, featuredLinkLabel: optionalText }),
      patents: z.object({
        heading: z.string(),
        body: richText,
        items: z.array(z.object({ number: z.string(), title: z.string() })).default([]),
        coverageHeading: optionalText,
        coverage: z.array(z.string()).default([]),
      }),
      closing,
    }),
});

const investorsPartners = defineCollection({
  type: 'data',
  schema: ({ image }) => {
    // Logos are plain files in public/images/investor-partner (SVGs and
    // small PNGs), so `logo` is a URL, not a resized image.
    const logoGroup = z.object({
      heading: z.string(),
      items: z
        .array(
          z.object({
            name: z.object({ name: z.string(), slug: z.string() }),
            logo: z.string(),
            link: optionalText,
            small: z.boolean().optional(),
          }),
        )
        .default([]),
    });
    const entries = z.array(z.object({ title: z.string(), description: optionalText })).default([]);
    return z.object({
      seo: seo(image),
      intro: intro(),
      investors: logoGroup,
      partnerships: logoGroup,
      launchPartners: logoGroup,
      quote: quote(image),
      newCategory: z.object({
        heading: z.string(),
        points: z.array(z.object({ heading: z.string(), body: richText })),
        ...imageWithAlt(image),
      }),
      recognition: z.object({
        heading: z.string(),
        awardsLabel: z.string(),
        awards: entries,
        grantsLabel: z.string(),
        grants: entries,
        button,
      }),
      partnering: z.object({ heading: z.string(), body: richText, ...imageWithAlt(image), button }),
      closing,
      trademarkNote: optionalText,
    });
  },
});

const careers = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      intro: intro(),
      vision: z.object({ eyebrow: optionalText, statement: z.string() }),
      values: z.object({ eyebrow: optionalText, items: valueCards, ...imageWithAlt(image) }),
      cta: z.object({ heading: z.string(), body: richText, ...imageWithAlt(image), button }),
      address: optionalText,
    }),
});

const contact = defineCollection({
  type: 'data',
  schema: ({ image }) =>
    z.object({
      seo: seo(image),
      intro: intro(),
      location: z.object({ heading: z.string(), body: optionalText }),
      address: z.object({ heading: z.string(), lines: optionalText }),
      formHeading: z.string(),
    }),
});

export const pageCollections = {
  careers,
  contact,
  'investors-partners': investorsPartners,
  home,
  about,
  'team-page': teamPage,
  'board-page': boardPage,
  science,
  products,
  publications,
  'publications-page': publicationsPage,
};
