// Drafts: a news post or publication with "Draft" ticked in the CMS.
//
// A draft never reaches the live site: no page, no place in a listing,
// nothing in the sitemap. On the preview site (the Netlify deploy of the
// `content` branch, where the CMS saves) and on a local dev server it is
// built and marked "Draft", so an author can check it before unticking.
//
// Netlify sets CONTEXT on every build: "production" for the live site,
// "branch-deploy" or "deploy-preview" for everything else. The test build
// that runs before a publish (.github/workflows/publish-content.yml) has no
// CONTEXT. Drafts show only where the build says it is a preview, so a
// missing or unexpected value hides them.
const context = process.env.CONTEXT;

/** True on preview deploys and the dev server; false on the live site. */
export const IS_PREVIEW_SITE = import.meta.env.DEV || context === 'branch-deploy' || context === 'deploy-preview';

/** Whether an entry with a `draft` tick box is built into this site. */
export const isShown = ({ data }: { data: { draft?: boolean } }) => IS_PREVIEW_SITE || !data.draft;
