import { config, fields, collection, singleton } from '@keystatic/core';
import { teamGroups } from './src/data/teamGroups';
import { PREVIEW, cardHeading, draft, sortedBy } from './src/cms/fields';
import { home } from './src/cms/home';
import { about } from './src/cms/about';
import { teamPage, boardPage } from './src/cms/teamPage';
import { science } from './src/cms/science';
import { publications, publicationsPage } from './src/cms/publications';
import { pipeline } from './src/cms/pipeline';
import { products } from './src/cms/products';
import { publishing } from './src/cms/publishing';
import { faqs } from './src/cms/faqs';
import { legal, privacyPolicy, compliance } from './src/cms/legalPages';
import { alertBar, footnotes } from './src/cms/siteWide';
import { investors } from './src/cms/investors';
import { careers, contact } from './src/cms/careersContact';

// CMS for News, People, pages and site-wide content, backed by Keystatic Cloud: editors log in at
// the /keystatic route on the live site (https://biomedit.netlify.app for
// now, until DNS cuts over to biomedit.com) and edits are committed to
// GitHub on their behalf via the Keystatic GitHub App — no local dev
// server or git access needed on their end.
//
// Each schema mirrors its collection in src/content/config.ts
// field-for-field — keep the two in sync if either changes.
const newsCategories = [
  { label: 'Press Release', value: 'press-release' },
  { label: 'Article', value: 'article' },
  { label: 'Event', value: 'event' },
  { label: 'In the News', value: 'in-the-news' },
  { label: 'Videos & Podcasts', value: 'videos-podcasts' },
];

// --- People ---------------------------------------------------------------
// Headshots are stored in src/assets/people (not public/) so the site can
// resize them at build time — editors can upload a large original without
// slowing the page down. `shape` is the crop the page applies.
const headshot = (folder: string, shape: string, minSize: string) =>
  fields.image({
    label: 'Headshot',
    description: `JPG or PNG, ${shape}, at least ${minSize}. Keep the face centered with a little room around it: the site crops to fit and resizes automatically, so a large original is fine.`,
    directory: `src/assets/people/${folder}`,
    publicPath: `../../assets/people/${folder}/`,
    validation: { isRequired: true },
  });

const headshotAlt = (fallback: string) =>
  fields.text({
    label: 'Headshot description (optional)',
    description: `Read aloud by screen readers. Leave blank to use "${fallback} [name]".`,
  });

const linkedin = fields.url({
  label: 'LinkedIn profile (optional)',
  description: 'Full address, e.g. https://www.linkedin.com/in/name/. Leave blank to hide the LinkedIn link.',
});

// Inside a list, Keystatic files each person's photo under this short
// name, which is what lets the list be reordered without touching photos.
const photoFileName = {
  label: 'Photo file name',
  description: 'Filled in from the name. Leave as is; it only needs to be different for each person.',
};

export default config({
  storage: { kind: 'cloud' },
  cloud: { project: 'biomedit-web/biomedit-com' },
  ui: {
    navigation: {
      // Site navigation order.
      Pages: ['home', 'about', 'teamPage', 'boardPage', 'science', 'publicationsPage', 'pipeline', 'products', 'investors', 'careers', 'contact', 'faqs'],
      'Legal pages': ['legal', 'privacyPolicy', 'compliance'],
      News: ['news'],
      Publications: ['publications'],
      People: ['leadership', 'team', 'board'],
      'Site-wide': ['alertBar', 'footnotes'],
      Publishing: ['publishing'],
    },
  },
  collections: {
    // News posts. Every field is in one column, grouped into cards in the
    // order an author fills them in. The list opens newest first.
    news: sortedBy(
      collection({
        label: 'News',
        slugField: 'title',
        path: 'src/content/news/*',
        format: { contentField: 'content' },
        columns: ['date', 'draft'],
        // Puts a "Preview" link in the entry editor pointed at the Netlify
        // branch deploy for the `content` branch, where editors save (see
        // .github/workflows/publish-content.yml). Hardcoded to that one
        // branch rather than using Keystatic's {branch} token — Netlify
        // doesn't serve a matching `main--biomedit.netlify.app` alias for
        // the production branch, so a {branch}-templated URL would 404 the
        // moment someone previews from `main`. A draft has a page there
        // too (src/utils/drafts.ts).
        previewUrl: `${PREVIEW}/news/{slug}`,
        schema: {
          _status: cardHeading('Status'),
          draft: draft('post'),
          _post: cardHeading('Post', { fields: 6 }),
          title: fields.slug({
            name: { label: 'Title', validation: { isRequired: true } },
            slug: {
              label: 'Web address',
              description: 'The end of the post’s address (biomedit.com/news/…), filled in from the title. Don’t change it once the post is live: links to it would break.',
            },
          }),
          date: fields.date({
            label: 'Date',
            description: 'Shown on the post. The News page lists posts newest first.',
            defaultValue: { kind: 'today' },
          }),
          category: fields.select({
            label: 'Category',
            description: 'Its filter on the News page.',
            options: newsCategories,
            defaultValue: 'article',
          }),
          secondaryCategory: fields.select({
            label: 'Second category (optional)',
            description: 'Also lists the post under a second filter.',
            options: [{ label: 'None', value: '' }, ...newsCategories],
            defaultValue: '',
          }),
          source: fields.text({
            label: 'Source (optional)',
            description: 'For coverage from another outlet, e.g. “Feedstuffs (Informa Markets)”. Shown above the title in place of the category.',
          }),
          lead: fields.text({
            label: 'Summary',
            description: 'One or two sentences, shown beside the image at the top of the post.',
            multiline: true,
            validation: { isRequired: true },
          }),
          _body: cardHeading('Body'),
          content: fields.markdoc({
            label: 'Body',
            extension: 'md',
            // Inline images dropped into the body need an absolute /images/...
            // path (matching the hero `image` field below) — this collection
            // is flat one-file-per-post (no per-entry folder), so a relative
            // path Astro would try to resolve as a build-time import doesn't
            // have anywhere valid to resolve *from*, and breaks the entire
            // site build the moment one is inserted. An absolute path is
            // passed through as a literal URL instead, sidestepping that.
            options: {
              image: {
                directory: 'public/images/news',
                publicPath: '/images/news/',
              },
            },
          }),
          _media: cardHeading('Image or video', { fields: 4 }),
          image: fields.image({
            label: 'Image (optional)',
            description: 'Shown at the top of the post and on its card on the News page. Leave blank to use the video’s thumbnail, or a plain placeholder if there is no video.',
            directory: 'public/images/news',
            publicPath: '/images/news/',
          }),
          imageAlt: fields.text({
            label: 'Image description (optional)',
            description: 'Read aloud by screen readers. Leave blank to use the title.',
          }),
          imageCaption: fields.text({
            label: 'Image caption (optional)',
            description: 'Shown below the image at the top of the post.',
            multiline: true,
          }),
          videoUrl: fields.text({
            label: 'Video link (optional)',
            description: 'A YouTube link or a direct video file. When set, the post shows a player in place of the image.',
          }),
          _search: cardHeading('Search and sharing', { fields: 2 }),
          metaTitle: fields.text({
            label: 'Search title (optional)',
            description: 'Shown in the browser tab and in search results. Leave blank to use the title.',
          }),
          metaDescription: fields.text({
            label: 'Search description (optional)',
            description: 'Shown under the title in search results and link previews. Leave blank to use the summary.',
            multiline: true,
          }),
        },
      }),
      'date',
    ),
    // One entry per paper; see src/cms/publications.ts.
    publications,
    leadership: collection({
      label: 'Executive leadership',
      slugField: 'name',
      path: 'src/content/leadership/*',
      format: { contentField: 'bio' },
      columns: ['jobTitle', 'order'],
      previewUrl: `${PREVIEW}/leadership/{slug}`,
      schema: {
        _profile: cardHeading('Profile', { fields: 2 }),
        name: fields.slug({
          name: { label: 'Name', validation: { isRequired: true } },
          slug: {
            label: 'Profile web address',
            description: 'The end of this person’s page address (biomedit.com/leadership/…). Set once when the profile is created. Don’t change it afterwards, even if the name changes: links to the profile would break.',
          },
        }),
        jobTitle: fields.text({ label: 'Job title', validation: { isRequired: true } }),
        _photo: cardHeading('Photo', { fields: 2 }),
        headshot: headshot('leadership', 'landscape (3:2)', '1200 × 800 px'),
        headshotAlt: headshotAlt('Portrait of'),
        _placement: cardHeading('LinkedIn and position', { fields: 2 }),
        linkedin,
        order: fields.integer({
          label: 'Display order',
          description: 'Position on the Team page. 1 comes first.',
          validation: { isRequired: true, min: 1 },
        }),
        _search: cardHeading('Search and sharing'),
        metaDescription: fields.text({
          label: 'Search description (optional)',
          description: 'One sentence shown under the name in search results and link previews. Leave blank to use “[Name], [job title] at BiomEdit.”',
          multiline: true,
          validation: { length: { max: 200 } },
        }),
        _bio: cardHeading('Bio'),
        bio: fields.markdoc({
          label: 'Bio',
          description: 'Shown on the person’s profile page. Leave a blank line between paragraphs. Type ™ as a normal character; the site raises it automatically.',
          extension: 'md',
          // Paragraphs with bold, italic and links only: the profile page
          // has no design for headings, lists, images or tables.
          options: {
            heading: false,
            blockquote: false,
            orderedList: false,
            unorderedList: false,
            table: false,
            image: false,
            divider: false,
            codeBlock: false,
            code: false,
            strikethrough: false,
          },
        }),
      },
    }),
  },
  singletons: {
    // Top-level pages: one file per page in src/cms, built from the
    // shared section fields in src/cms/fields.ts.
    home,
    about,
    teamPage,
    boardPage,
    science,
    publicationsPage,
    pipeline,
    products,
    investors,
    careers,
    contact,
    faqs,
    // The long-form legal pages; the Cookie Policy comes from Termly.
    legal,
    privacyPolicy,
    compliance,
    // Site-wide: the alert bar and the footnotes every page shares.
    alertBar,
    footnotes,
    publishing,
    team: singleton({
      label: 'Team members',
      path: 'src/content/team/members',
      format: { data: 'yaml' },
      previewUrl: `${PREVIEW}/team`,
      schema: {
        members: fields.array(
          fields.object({
            name: fields.slug({
              name: {
                label: 'Name with credentials',
                description: 'As it should appear on the card, e.g. “Amy McMillan, PhD”.',
                validation: { isRequired: true },
              },
              slug: photoFileName,
            }),
            jobTitle: fields.text({ label: 'Job title', validation: { isRequired: true } }),
            group: fields.select({
              label: 'Group',
              description: 'Shown above the name on the card.',
              options: [...teamGroups],
              defaultValue: 'research',
            }),
            headshot: headshot('team', 'landscape (3:2)', '800 × 533 px'),
            headshotAlt: headshotAlt('Headshot of'),
            linkedin,
          }),
          {
            label: 'Team members',
            description: 'Shown on the Team page in this order (currently alphabetical by first name). Drag to reorder.',
            slugField: 'name',
            itemLabel: (props) => `${props.fields.name.value.name} · ${props.fields.jobTitle.value}`,
          },
        ),
      },
    }),
    board: singleton({
      label: 'Board of directors',
      path: 'src/content/board/members',
      format: { data: 'yaml' },
      previewUrl: `${PREVIEW}/board-of-directors`,
      schema: {
        members: fields.array(
          fields.object({
            name: fields.slug({
              name: { label: 'Name', validation: { isRequired: true } },
              slug: photoFileName,
            }),
            role: fields.text({
              label: 'Role and background',
              description: 'One or two short sentences under the name, e.g. “Chairman. Former Chairman and CEO of Micronutrients at The Heritage Group.”',
              multiline: true,
              validation: { isRequired: true },
            }),
            headshot: headshot('board', 'square', '600 × 600 px'),
            headshotAlt: headshotAlt('Headshot of'),
            linkedin,
          }),
          {
            label: 'Board members',
            description: 'Shown on the Board of Directors page in this order. Drag to reorder.',
            slugField: 'name',
            itemLabel: (props) => props.fields.name.value.name,
          },
        ),
      },
    }),
  },
});
