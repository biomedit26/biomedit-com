# CMS build plan

Working plan for the Keystatic CMS build-out (scope: BiomEdit_Keystatic_CMS_Scope.md, December 2026).
Start each work session from this file; tick items off as they land.

## Principles

- **Editable within reason.** Editors add, remove, reorder and edit items in collections, and edit the existing text and images on top-level pages. Layout changes, new sections and new page types go through design and development.
- **Content lives in files the site already reads.** Each model replaces a hard-coded array or page copy with a file in `src/content/` that Keystatic edits. Rendering stays in the existing components, so the design doesn't change.
- **Nothing an editor saves can break the live site.** Edits land on the `content` branch, build on a free branch deploy, and reach `main` only after a successful build (see Publishing).
- **Stable addresses and references.** URL slugs and footnote IDs are set once and never derived live from editable text.
- **Blank means hidden.** Every optional field (button, image, LinkedIn link) hides cleanly when left empty.

## Publishing (phase 0)

| Piece | Where | Status |
|---|---|---|
| `content` branch, where editors save | GitHub | to do: create from `main` |
| Free branch deploy at `content--biomedit.netlify.app` | Netlify: Site configuration → Build & deploy → Branches and deploy contexts → Branch deploys → add `content` | to do (Netlify dashboard) |
| Publish workflow: hourly check; publishes after 2h of no saves, max 3/day, only if the site builds; also merges `main` into `content` after code pushes | `.github/workflows/publish-content.yml` | built |
| Editor page: what's waiting, when it goes live, "Publish now" | `/publish` (`src/pages/publish.astro`, `src/utils/publishing.ts`) | built; needs env vars |
| Netlify env vars `PUBLISH_PASSWORD` and `GITHUB_PUBLISH_TOKEN` | Netlify: Site configuration → Environment variables | to do |
| Fine-grained GitHub token: this repo only; Actions read/write, Contents read | GitHub: Settings → Developer settings → Fine-grained tokens | to do |
| Editors open Keystatic on `content` by default: make `content` the repo's default branch (Keystatic opens the default branch; Netlify's production branch stays `main`) | GitHub: repo Settings → General → Default branch | to do, after `content` exists |
| Keystatic preview links point at the `content` branch deploy | `keystatic.config.tsx` | built |

Cost: one production deploy (15 Netlify credits) per editing session, not per save. Branch deploys, failed deploys and checks with nothing to publish are free. GitHub Actions: the hourly check takes seconds; a publish run (with build check) takes about 2 to 3 minutes.

`preview` stays the design/development review branch (currently holding Pipeline Rev 1). It is never merged automatically.

## Phases

Priorities from the client: News, top-level pages, team members, pipeline.

### 1. News: move onto the publishing flow
- [x] Confirm Keystatic saves to `content` and the preview link works
- [x] Check every existing post renders (listing, filters, article pages, images, video embeds)
- [x] Document: drafts, categories, images, "Publish now"

### 2. People: leadership, team, board
- [x] Leadership: collection, one file per person (`src/content/leadership/`), replaces `src/data/leaders.ts`. Fields: name, job title, headshot + alt, LinkedIn (optional), bio (formatted text), display order. Slug set at creation and not changed when the name changes.
- [x] Team members: one list (Keystatic array, drag to reorder) replacing the array in `src/pages/team.astro`. Fields: name with credentials, job title, group (dropdown), headshot + alt, LinkedIn (optional).
- [x] Board: same pattern, replacing the array in `src/pages/board-of-directors.astro`. Fields: name, role and background line, headshot + alt, LinkedIn (optional).
- [x] Headshot guidance in field descriptions (recommended size, crop); images resized at build so large uploads don't slow pages.
- [ ] Admin save test, to run together with the phase 3 tests: reorder two team members and replace one headshot, save, and confirm the commit only touches `members.yaml` and that one photo.

How it's built (carry these into later phases):
- Files: `src/content/leadership/<slug>.md` (bio is the body), `src/content/team/members.yaml`, `src/content/board/members.yaml`. Schemas in `keystatic.config.tsx` and `src/content/config.ts` mirror each other.
- Headshots live in `src/assets/people/` (not `public/`) and render through `astro:assets`, which resizes them to WebP at build (640px, plus 1280px for high-density phones; see `src/utils/headshot.ts`). The Netlify adapter's Image CDN is switched off so this happens at build, not on request.
- In the two lists, each person's name is a name + "photo file name" pair. Keystatic files the photo under that name, so reordering the list never moves or re-uploads images.
- The team "Group" dropdown is one list in `src/data/teamGroups.ts`; adding a group is a one-line code change.
- Editors type ™ as a plain character; the site wraps it in `<sup>` to match hand-written copy (`src/utils/rehypeTrademarkSup.mjs` for leadership bios, `src/utils/richText.ts` for page content). ® is left as typed, as it is across the site. Scoped to leadership bios for now: widen its `include` list as phase 3 brings more CMS text in.
- Keystatic can't lock a slug. The leadership "Profile web address" field carries a don't-change warning; changing it would move the page with no redirect.

### 3. Top-level pages
- [x] Foundation: a shared section field set (eyebrow, heading, body, image + alt, button label + link) with character limits that match the design, plus page-specific fields (stats, pull quotes, card lists) where a section needs them. Sections can't be added or removed.
- [x] Pattern page first (Home), end to end, then review before rolling out. Reviewed and confirmed in the admin; the split between editable and left-in-code (below) is approved.
- [x] Remaining pages, moved in one at a time and checked against the live build (text, links, metadata identical; only image files differ):
  - [x] About (`src/cms/about.ts`): intro, mission, vision, values, milestones, closing band. Milestones are a flat list; the page sorts and groups them.
  - [x] Our Team and Board of Directors (`src/cms/teamPage.ts`): intro, section headings, closing band. The people lists stay under People.
  - [x] Our Platform (`src/cms/science.ts`): intro, focus areas, lifecycle stages, platform in action, Guided Biotics, closing band.
  - [x] Publications and Patents (`src/cms/publications.ts`): papers are a collection (one entry each, sorted by date, newest featured); page text and patents are a singleton.
  - [x] Products (`src/cms/products.ts`): every section, including the fact list, quote, other-products cards and the legal disclaimer.
  - [x] Investors & Partners (`src/cms/investors.ts`): the three logo groups, quote, numbered points, awards and grants, partnering section, trademark note. Home's logo grid reads the same logos.
  - [x] Careers and Contact us (`src/cms/careersContact.ts`): copy, values, images, addresses. The LinkedIn buttons, map and form stay in code.

  Not in this phase: Pipeline (phase 4, page copy included), News (phase 1), FAQ and legal pages (phase 5). The 3 future pages aren't defined yet, so they're out of scope until they are; each would follow the same pattern.
- [x] Page metadata (title, description, share image) on every page above; leadership profiles have an optional search description.
- [ ] Admin save tests, to run together (with the phase 2 test above):
  - Home: edit a heading, a formatted body and one image; the commit should touch only `src/content/home/page.yaml` and that image.
  - Investors & Partners: add a logo and reorder two; only `page.yaml` and the new logo file should change, and Home's logo grid should follow.
  - Publications: add a paper with a newer date; it should become the featured one.
  - About: add a milestone; it should land in the right year and month without reordering by hand.

How it's built (the pattern every remaining page follows):
- CMS side: `src/cms/fields.ts` holds the shared parts (`section()`, `richText()`, `button()`, `imageWithAlt()`, `seo()`, `text()` with a character limit). Each page is one file, `src/cms/<page>.ts`, exporting a singleton that `keystatic.config.tsx` lists under Pages.
- Content side: one YAML file per page, `src/content/<page>/page.yaml`, with a matching schema in `src/content/config.ts` built from `src/content/pageSchema.ts`.
- Rendering stays in the existing page and module components. `src/utils/richText.ts` turns CMS text into what they already accept: `richParagraphs()` gives one HTML string per paragraph (the modules' `paragraphs` shape), `inlineText()` handles plain fields. Both raise ™ and open off-site links in a new tab.
- Images are stored in `src/assets/pages/<page>/` and resized at build (`src/utils/images.ts`).
- Blank means hidden: a button with a blank label or link, a blank eyebrow or a blank highlight line is left out of the page.
- Character limits are the current copy length plus roughly a third to a half, rounded. Adjust per field in `src/cms/<page>.ts` if a limit proves too tight or too loose.

Left in code, on purpose:
- Home's pipeline rows under the lead program: they come from the Pipeline content model in phase 4.
- Icons, section order, colours, background artwork, and Home's news list (always the three most recent posts).
- The LinkedIn buttons, the Contact page's map and form.
- Footnote text (`src/data/footnotes.ts`) until phase 5. In CMS text a footnote number is typed as `[^1]`; phase 5 should replace the number with a stable ID.

Notes for later phases:
- Two addresses (Careers, Contact) and two trademark notes (Home, Investors & Partners) are edited separately. If they drift in practice, share them the way the stats are shared.
- The original photos are still in `public/images/` as well as `src/assets/pages/`. Nothing on the converted pages uses the `public/` copies; they're kept so old links and the style guide keep working, and can be pruned later.
- `[^1]`-style markers and automatic ™ work in every CMS text field on these pages, not in News posts.

Decided: one set of stats for the site. They're edited under Home → Team and experience, and the Team page reads the same four.

### 4. Pipeline (built on Rev 1)
- [ ] Stages: 6 fixed columns, label + name editable.
- [ ] Cards: product code/name, focus area (dropdown), species (dropdown), mechanism, column (Stage 1 to 6), status note, description, optional link, order within column.
- [ ] Built against the uncommitted Rev 1 design. Rev 1 isn't approved, so this phase is developed on `preview` (or locally) and ships with Rev 1, never to `main` before approval.

### 5. Remaining scope
- [ ] FAQ (question, short answer, further paragraphs, optional item list, button, order)
- [ ] Legal/utility pages (title, last updated, body). Excludes the Cookie Policy, which comes from Termly.
- [ ] Footnotes with stable IDs; the displayed number comes from order.
- [ ] Alert bar: on/off, message, link, pages, version ID (maps onto `AnnouncementBar.astro`).
- [ ] QA pass in the admin, launch checks.
- [ ] Editor guide + 90-minute walkthrough.

## Working notes (Claude Code)

- Model: Fable 5.2 for design-heavy steps (phase 0, content-model decisions, the first page of each pattern). Opus 5.5 for repeat work (moving pages and collections in once the pattern exists). Effort: high.
- One phase per session; `/clear` between phases and restart from this file. Check `/usage` at the end of each phase.
- No subagents unless asked; build checks and quick click-throughs rather than heavy browser testing.
- Never commit `src/pages/pipeline.astro` or `src/components/modules/PipelineTracker.astro` to `main` until Rev 1 is approved.
