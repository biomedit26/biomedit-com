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

All in place and in use (checked 2026-12-20: `content` exists and is the default branch, its branch deploy is live, `/publish` shows the sign-in form, and content has been published to `main` twice).

| Piece | Where | Status |
|---|---|---|
| `content` branch, where editors save | GitHub | done |
| Free branch deploy at `content--biomedit.netlify.app` | Netlify: Site configuration → Build & deploy → Branches and deploy contexts → Branch deploys → add `content` | done |
| Publish workflow: hourly check; publishes after 2h of no saves, max 3/day, only if the site builds; also merges `main` into `content` after code pushes | `.github/workflows/publish-content.yml` | built |
| Editor page: what's waiting, when it goes live, "Publish now" | `/publish` (`src/pages/publish.astro`, `src/utils/publishing.ts`) | built |
| Netlify env vars `PUBLISH_PASSWORD` and `GITHUB_PUBLISH_TOKEN` | Netlify: Site configuration → Environment variables | done |
| Fine-grained GitHub token: this repo only; Actions read/write, Contents read | GitHub: Settings → Developer settings → Fine-grained tokens | done |
| Editors open Keystatic on `content` by default: make `content` the repo's default branch (Keystatic opens the default branch; Netlify's production branch stays `main`) | GitHub: repo Settings → General → Default branch | done |
| Keystatic preview links point at the `content` branch deploy | `keystatic.config.tsx` | built |

Holding edits for approval (decided 2026-12-20): a site-wide **Pause publishing** switch in the CMS (Publishing in the sidebar; `src/cms/publishing.ts`, saved to `src/content/publishing/settings.json`). While it is on, the workflow publishes nothing and the Publish page withholds "Publish now"; edits still build on the preview site for approval. Chosen over hold branches because authors must be able to do everything in Keystatic with no GitHub steps, and over a per-page hold because there are one or two authors who coordinate. A per-page hold would mean publishing by copying everything except held files, not by merging; add it only if the site-wide pause proves too blunt.

Cost: one production deploy (15 Netlify credits) per editing session, not per save. Branch deploys, failed deploys and checks with nothing to publish are free. GitHub Actions: the hourly check takes seconds; a publish run (with build check) takes about 2 to 3 minutes.

`preview` stays the design/development review branch, at `preview--biomedit.netlify.app`. It is never merged automatically. Pipeline Rev 1 was reviewed there and went to `main` on 2026-12-20.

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

  Not in this phase: Pipeline (phase 4, page copy included; done), News (phase 1), FAQ and legal pages (phase 5; done). The 3 future pages aren't defined yet, so they're out of scope until they are; each would follow the same pattern.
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

How the CMS screens are laid out (approved 2026-12-20; use it for every new screen):
- Three levels: a page section is a white card with a large title; smaller groups inside it (a button, a card) keep Keystatic's smaller label; then the fields.
- `group(label, fields, description?)` in `src/cms/fields.ts` makes a section card. `section()`, `intro()`, `closing()` and `seo()` already use it. Pass `nested: true` to `section()` for a section inside another section.
- `cardHeading(title, { fields: n })` draws a card around the next n fields that aren't in a group: a lone field at the foot of a page, or the fields of a collection entry (leadership, publications).
- Both are display-only fields in `src/cms/sectionHeading.tsx`: they store nothing, so content files are unchanged (checked with real saves of Home and a leadership profile). Their keys start with an underscore.
- The cards rely on how Keystatic nests fields. If a Keystatic update changes that, the cards disappear and the headings stay. `@keystar/ui` (Keystatic's design library) is pinned to the version Keystatic uses.
- Not restyled: News entries (they use Keystatic's content layout, with fields in a side panel) and the Team members and Board lists (one list each).
- The first save of a page from the CMS re-wraps long lines in its YAML file. The values don't change; the diff is just larger than the edit.

Left in code, on purpose:
- Icons, section order, colours, background artwork, and Home's news list (always the three most recent posts).
- The LinkedIn buttons, the Contact page's map and form.
- Nothing else: footnote text moved into the CMS in phase 5 (Site-wide → Footnotes).

Notes for later phases:
- Two addresses (Careers, Contact) and two trademark notes (Home, Investors & Partners) are edited separately. If they drift in practice, share them the way the stats are shared.
- The original photos are still in `public/images/` as well as `src/assets/pages/`. Nothing on the converted pages uses the `public/` copies; they're kept so old links and the style guide keep working, and can be pruned later.
- Footnote markers (`[^id]`) and automatic ™ work in every CMS text field on these pages, not in News posts.

Decided: one set of stats for the site. They're edited under Home → Team and experience, and the Team page reads the same four.

### 4. Pipeline (built on Rev 1)
- [x] Stages: 6 fixed columns, label + name editable.
- [x] Cards: program name, region, focus area (dropdown), species (dropdown), stage column (1 to 6), mechanism, status line, description, optional link, name on Home. One card per program and region; order within a column is the order of the list.
- [x] Page copy and metadata: intro and its two buttons, featured-program spotlight (facts, photo, link), focus-area text, key below the grid, species line, closing band.
- [x] Home's pipeline rows read the same cards: a card is listed on Home when it has a "Name on the Home page", once per name, in card order.
- [ ] Admin save test: open a card, change its stage column and save; it should move columns on the preview and the commit should touch only `src/content/pipeline/page.yaml`. Then blank one card's "Name on the Home page" and confirm it leaves Home.

How it's built:
- CMS: `src/cms/pipeline.ts` (Pages → Pipeline). Content: `src/content/pipeline/page.yaml`, schema in `src/content/pages.ts`. The page (`src/pages/pipeline.astro`) maps the cards onto the props `PipelineTracker.astro` already took.
- Focus areas, species and the column count are one list in `src/data/pipelineOptions.ts`, read by the CMS dropdowns, the page's filters and Home. Adding one is a code change (each needs a colour or a filter rule).
- Checked against the previous build: the Pipeline page is pixel-identical apart from the spotlight photo, which is now resized (667 KB PNG to a 46 KB WebP). The three bold links in the focus-area text are now link-then-bold in the markup, which is how Keystatic saves them; they look the same.
- One visible change on Home: the infectious-disease row now follows the Pipeline order (CPerf LLV*, BEX1, BE-119, BE-118; it was CPerf LLV*, BE-118, BE-119, BEX1).
- `page.yaml` is stored exactly as Keystatic writes it, so an editor's first save changes only what they edited.

Open content questions (not code):
- Home still lists "BE-119". Rev 1 split it into BE-119-S and BE-119-D, and added BE-101 for Brazil & ROW. Each is now a "Name on the Home page" field on its card.
- The FAQ answer on BE-119 and the pipeline footnote (below) predate Rev 1.

### 5. Remaining scope (built 2026-12-20)
- [x] FAQ (`src/cms/faqs.ts`, Pages → FAQs): one list of questions in page order. Each has an answer that always shows, optional further paragraphs and a bulleted list behind “Show more”, and an optional link.
- [x] Legal pages (`src/cms/legalPages.ts`, Legal pages in the sidebar): Legal, Privacy Policy and Compliance, each a heading, an optional “last updated” date and one body with section headings and bulleted lists. Legal ends with the full footnote list. Compliance has the IBC meeting minutes as a list with PDF upload. The Cookie Policy stays with Termly.
- [x] Footnotes with stable IDs (`src/cms/siteWide.ts`, Site-wide → Footnotes). A marker such as `[^usda-license]` in any CMS text shows the footnote's number; the number is the footnote's position in the list, the same on every page.
- [x] Alert bar (Site-wide → Alert bar): on/off, badge, message, link, every page or chosen pages, and a Message ID that keys the visitor's “closed it” cookie.
- [x] QA pass: see “Checks run” below.
- [x] Editor guide: `docs/cms-how-to.md` now covers every screen. The 90-minute walkthrough is planned in `docs/cms-walkthrough.md`; its exercises double as the open save tests.
- [ ] Admin save tests in the live CMS (can be run in the walkthrough):
  - FAQs: add a question with a “More” paragraph and a link; reorder two; only `src/content/faqs/page.yaml` should change.
  - Compliance: add a meeting with a PDF; the commit should add one file under `public/resources/ibc-minutes/` and change `src/content/compliance/page.yaml`.
  - Footnotes: add a footnote, type its marker on a page, and check the number and the list on the preview; then drag it to the top and check the numbers follow on Products, Pipeline, Our Platform and Legal.
  - Alert bar: change the message and Message ID; limit it to two pages; switch it off and on.
- [ ] Run the walkthrough with the authors.

How it's built:
- Footnotes live in `src/content/footnotes/list.json` (JSON so `src/utils/footnotes.ts` can import it directly; the text helpers need the numbers synchronously). `src/utils/richText.ts` turns a `[^id]` marker into the number. Every CMS page ends with `<FootnoteList items={footnotesIn(page)} />`, which lists the footnotes that page's content refers to and renders nothing when there are none. So a number can't appear without its footnote, on any page.
- A marker whose ID matches no footnote is left as typed. That is deliberate: it is obvious on the preview site, and it doesn't stop the build (which would block every other publish until someone fixed it).
- The old `[^1]` and `[^2]` markers in Products, Pipeline and Our Platform were switched to IDs (`usda-license`, `experimental`, `pipeline-stages`). The “Our pipeline” label above the grid, which carried footnote 3 in code, is now a field (Pipeline → Programs → Label above the grid).
- Legal pages share `src/components/LegalPage.astro`. Their body is one formatted field (`richText(..., { blocks: true })`: headings 2 and 3, bulleted lists), rendered by `richBlocks()` in `src/utils/richText.ts`. `{year}` in a body becomes the current year. ™ is left as typed on these pages, as it always was.
- IBC minutes: Keystatic files an upload at `<directory>/<field path>/<item file name>/<field key>.<ext>`, so the list's key (`ibc-minutes`) and the file field's key (`minutes`) are chosen to give `/resources/ibc-minutes/<meeting>/minutes.pdf`. The two existing PDFs were copied there. The originals stay in `public/resources/` so old links keep working.
- The alert bar is `src/content/alert-bar/settings.yaml`, read by `FieldNotesLayout.astro`. The pages it can be limited to are one list in `src/data/alertPages.ts` (a page matches its address and anything under it, so News covers every article).
- Links to PDFs now open in a new tab from any CMS link (`linkAttrs()`), as off-site links already did.
- All new content files are stored exactly as Keystatic writes them (checked with real saves in local mode), so an editor's first save changes only what they edited.

Checks run (2026-12-20), against a build of the previous commit:
- All 80 built pages have the same visible text. The only markup differences are a wrapper `<div>` around each legal page's body, and the two IBC links' new addresses.
- 20 pages compared pixel for pixel at desktop width and 8 at phone width, including every page touched: identical.
- Every content file passes the Keystatic schema (all 20 singletons and 3 collections).
- Each new screen was opened, saved and re-saved in local mode; the files came back unchanged.
- Footnotes: reordering renumbers every page; a marker on a page with no footnotes adds the list; a mistyped marker shows as typed.
- Alert bar: on, off, and limited to chosen pages (News covered its articles).

Launch checks still to do, none of them code in this phase:
- The save tests above and in phases 2 to 4, in the live CMS.
- Preview deploys had no `noindex`. Fixed in the beta revisions below.
- The alert bar's message contains “CPerf LLV*”, and the asterisk footnote is added only when the page body contains it. On pages that don't otherwise mention the product, the bar shows the asterisk without its footnote. This predates the CMS.

Open content questions (not code; nothing was reworded in this phase):
- FAQ: the BE-119 answer predates Rev 1, and “chronic” is italic in the platform answer, which looks unintended.
- The pipeline footnote covers only Stages 1-3 and the FDA/USDA, which leaves out the Brazil and ROW cards at Stages 4 and 5.
- Legal: the “R&D Pipeline Disclaimer” section and footnote 2 say nearly the same thing in different words.

### 6. Beta revisions (built 2026-12-23)

Requested after the first walkthrough with the client.

- **News screen in one column.** Every field is in the main column, grouped into cards: Status, Post, Body, Image or video, Search and sharing. Some labels were made plainer (Summary, Web address, Search title). Nothing about the stored fields changed; a post saved in the CMS has its fields rewritten in the new order.
- **Lists open newest first.** News and Publications open sorted by date, newest at the top, with a Draft column. Other lists are unchanged.
- **Draft on Publications.** Same tick box as News.
- **Drafts can be previewed.** A draft is built on the preview site, marked “Draft”, and never on the live site (`src/utils/drafts.ts`). Before this, a draft was left out of the preview site too, so the preview link of a draft post led to a missing page.
- **Preview sites are kept out of search.** Every page on a preview deploy carries `noindex`.
- **Cancel in a list item's box.** Beside Done; it puts the item back as it was when the box opened.
- **How the Keystatic changes are made.** Keystatic has no setting for the opening sort order or the Cancel button, so `src/cms/keystaticPatches.mjs` adjusts its code as the site is built. It is tied to the installed Keystatic version and stops the build if that changes.
- **No preview password during the beta** (the client's decision, 2026-12-23). Drafts on the preview site are therefore readable by anyone who has its address; the author guide says so.

Checks run (2026-12-23), against a build of the previous commit:
- Live-site build: 83 of 85 built files identical. News differs by one space inside each card; Publications gains an unused style rule. Neither is visible.
- With a test draft post and a test draft paper in place, a build as the live site (`CONTEXT=production`, and with no `CONTEXT`) contained neither. A build as the preview site (`CONTEXT=branch-deploy`) had both, marked Draft, and `noindex` on every page.
- In local mode: both lists open newest first and Leadership still opens by name; Draft was ticked, saved, and unticked on a post and on a paper; Cancel restored an edited board member and left the screen unmarked as changed; Done kept the edit; the Add box is unchanged.
- The three Keystatic changes are present in the built CMS bundle.

Still to check in the live CMS: the same list order, Cancel and Draft behaviour once deployed, and a draft post's preview link on the preview site.

## Working notes (Claude Code)

- Model: Fable 5.2 for design-heavy steps (phase 0, content-model decisions, the first page of each pattern). Opus 5.5 for repeat work (moving pages and collections in once the pattern exists). Effort: high.
- One phase per session by default; `/clear` between phases and restart from this file. More than one is fine when the session is going well (the user's call). Check `/usage` at the end of each phase.
- No subagents unless asked; build checks and quick click-throughs rather than heavy browser testing.
- To look at the CMS locally without signing in, switch `storage` in `keystatic.config.tsx` to `{ kind: 'local' }` and run a dev server. Saves then write to local files. Switch it back to `cloud` before any commit: local mode must never reach `main`.
- Don't run a code formatter over the repo: it has no formatter config, and one restyles every file it touches.
