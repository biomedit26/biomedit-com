# How to edit and publish the BiomEdit website

A guide for CMS authors. It explains where your edits go when you save, how to check them, when they go live, how to hold edits back until they are approved, and what each screen in the CMS is for.

## The short version

1. Edit in the CMS and press **Save**.
2. Check your change on the **preview site** a few minutes later.
3. Do nothing else. Your change goes live on its own, usually 2 to 3 hours after your last save.

If it can't wait, use the **Publish page** to send it live in about 5 minutes. If it needs approval first, **pause publishing** before you edit.

Saving is not publishing. A saved change is on the preview site only, until the next publish.

## Where things are

| What | Address | Who sees it |
|---|---|---|
| The CMS, where you edit | https://www.biomedit.com/keystatic | Authors (sign in with the account you were invited with) |
| Preview site, where saved changes appear | https://content--biomedit.netlify.app | Anyone who has the link. It isn't linked from anywhere, but it isn't private |
| Publish page, to see what's waiting or publish now | https://www.biomedit.com/publish | Authors (ask the web team for the password) |
| Live site | https://www.biomedit.com | Everyone |

## How it fits together

There are two copies of the website, and your edits move from one to the other.

```
You press Save            Preview site                 Live site
in the CMS       ──►      updates in a few    ──►      updates on its own after
                          minutes                      2 quiet hours, or when you
                                                       press "Publish now"
```

- **The preview copy** is where the CMS saves. Every save rebuilds the preview site, which takes a few minutes. It is a full copy of the website with all saved changes in it, yours and other authors'.
- **The live copy** is what visitors see. A publish moves everything on the preview copy to the live copy in one go.

The preview site has no password. Treat anything saved in the CMS as visible to someone who has the link, even before it is published. That includes drafts.

Before any publish, the site is test-built with the new changes in it. If the test fails, nothing goes live, the live site stays as it was, and the Publish page says so. You can't break the live site by saving.

## Make an edit

1. Open the CMS and choose what to edit from the sidebar. [What's in the CMS](#whats-in-the-cms) lists every screen.
2. Make your change. Each field says what it is for and how long the text can be.
3. Press **Save** (top right). A save covers the whole screen you're on.

Each screen is a stack of cards, in the same order as the sections on the page. The first card, **Search and sharing**, is the page's title and description in search results and link previews.

A few rules apply everywhere:

- **Blank means hidden.** Leave a button's label or link empty, or an optional line empty, and it disappears from the page.
- **Sections are fixed.** You can change the text and images in a section, and add, remove or reorder items in a list. Adding a new section or page is a job for the web team.
- **Lists.** Press **Add** for a new item, click an item to edit it, drag the handle on its left to reorder, and use the bin to remove it. An item opens in its own box: press **Done** to keep what you changed in it, or **Cancel** to close it and put the item back as it was. Then press **Save** on the screen.
- **Character limits.** The limit is shown under each field. The screen won't save while a field is over its limit or a required field (marked with a red asterisk) is empty.
- **Formatting.** A text box with a toolbar takes bold, italic and links, and a blank line starts a new paragraph. The legal pages also take section headings and bulleted lists. A box without a toolbar is plain text.
- **Links.** For a page on this site, type its address from the slash, such as `/pipeline`. For another site, type the full address starting with `https://`. Links to other sites and to PDFs open in a new tab on their own.
- **Buttons** use sentence case: “Explore our pipeline”, not “Explore Our Pipeline”.
- **Images are resized for you.** Upload a large original and follow the shape noted on the field. Fill in the image description: screen readers and search engines read it.
- **Type ™ as a normal character.** The site raises it automatically. ® stays as typed.
- **Footnote numbers.** Type the footnote's marker, such as `[^usda-license]`, where the number belongs. See [Footnotes](#footnotes).

## Check it on the preview site

Wait a few minutes after saving, then either:

- press the **preview link** button at the top right of the CMS screen (the box with an arrow), which opens that page on the preview site, or
- open https://content--biomedit.netlify.app and browse to the page.

If you don't see your change, the preview is probably still building. Wait two or three minutes and refresh.

## Going live

### Automatically

You don't need to do anything. The site checks once an hour for saved changes and publishes them when both of these are true:

- **Nobody has saved for 2 hours.** This keeps a whole editing session together as one publish, so half-finished work doesn't go out while you're still editing.
- **Fewer than 3 automatic publishes have happened in the last 24 hours.** After that, changes wait for the next day, or for "Publish now".

In practice a change goes live 2 to 3 hours after the last save by any author. Each new save restarts the 2 hours.

### Right away

1. Open https://www.biomedit.com/publish and enter the password.
2. The page lists every change that is waiting, who made it and when. Check the list: **Publish now sends all of them live, not only yours.**
3. Press **Publish now**. The live site updates in about 5 minutes.

The same page tells you when everything you've saved is already live, and when the last publish happened.

## Holding edits for approval

Sometimes an edit needs sign-off before visitors see it. For that, pause publishing. While publishing is paused, you can save and preview as usual, but nothing goes live.

1. **Pause.** In the CMS sidebar, under **Publishing**, open **Pause publishing**. Tick the box, add a short note saying why and who is approving, and press **Save**.
2. **Edit.** Make your changes and save them as usual. They appear on the preview site within a few minutes.
3. **Get approval.** Send the approver the preview link for the page, for example `https://content--biomedit.netlify.app/pipeline`.
4. **Release.** When it's approved, open **Pause publishing** again, untick the box and save. Everything waiting goes live on its own 2 to 3 hours later, or right away if you press "Publish now" on the Publish page.

Good to know:

- **Pause first, then edit.** If you saved an edit before pausing, it is still held as long as you pause within 2 hours of that save and nobody presses "Publish now" in between.
- **The pause covers everything.** Every page, every entry and every author's changes wait together. Tell the other author when you pause and when you release.
- **Releasing publishes whatever is saved at that moment.** If an edit was not approved, change it back before you untick the box.
- **"Publish now" is switched off while paused.** The Publish page shows that publishing is paused, your note, and when the pause was set.
- **An urgent fix can't jump the queue.** If something else must go live during a pause, either release everything, or change the held edit back, release, and redo it later.
- **Remember to release.** While the box is ticked nothing goes live, including news posts. If the site isn't updating, check here first.

Two related tools:

- **A news post or publication that isn't ready.** Tick **Draft** on it. A draft stays off the live site until you untick the box, however many times the site is published. It does show on the preview site, marked “Draft”, so you can check it. The same box takes a live post or paper down. See [Drafts](#drafts).
- **No scheduling.** There is no way to set a change to go live at a date and time. To publish on a particular day, pause, and release that morning.

## What's in the CMS

The sidebar has seven groups.

| Group | What's in it |
|---|---|
| **Pages** | The text and images of each main page, and the FAQs |
| **Legal pages** | Legal, Privacy Policy and Compliance |
| **News** | News posts |
| **Publications** | The scientific papers listed on Publications and Patents |
| **People** | Executive leadership, team members and the board |
| **Site-wide** | The alert bar and the footnotes |
| **Publishing** | The pause switch (see [Holding edits for approval](#holding-edits-for-approval)) |

### Pages

One screen per page. Some content appears on more than one page but is edited in one place:

| To change | Edit it under |
|---|---|
| The four statistics on Home and Our Team | Pages → Home → **Team and experience** |
| The partner logos on Home | Pages → Investors & Partners (the three logo groups) |
| The program names in Home's pipeline section | Pages → Pipeline → each card's **Name on the Home page** |
| The news list on Home | Nothing to edit: it always shows the three newest posts |
| The people on Our Team and Board of Directors | People |
| The papers on Publications and Patents | Publications |

Notes on particular pages:

- **About.** Add milestones in any order. The page sorts them by year and month.
- **Pipeline.** The six stage columns are fixed; you can rename them. Each program has one card per region, so a program at different stages in two regions has two cards. To move a program along, open its card and change **Stage column**. Within a column, cards appear in list order.
- **Products.** Much of this page is regulatory language. Change it only with approval.
- **Careers and Contact us.** The office address is on both screens. Change it in both, and tell the web team: the map on Contact us is fixed.
- **FAQs.** One list of questions, shown in list order. Each has an **Answer** that always shows. **More** and **List** are optional and sit behind “Show more” on the page. **Link** adds an arrow link under the answer.

### Legal pages

Legal, Privacy Policy and Compliance each have a page heading, an optional **Last updated** date and one **Body**. These are legal texts: change them only with approval.

- In the body, use **Heading 2** for a section heading and **Heading 3** for a sub-heading. Don't use bold in place of a heading.
- Update **Last updated** whenever you change the Privacy Policy. Leave the date blank to hide the line.
- Type `{year}` where the current year belongs, as in the copyright line on Legal. It updates itself each January.
- **Legal** ends with a list of every footnote on the site. The list fills itself in from Site-wide → Footnotes.
- The **Cookie Policy** isn't in the CMS. It comes from Termly and is managed there.

**To post IBC meeting minutes:** open Legal pages → Compliance and scroll to **IBC meeting minutes**. Press **Add**, type the link text (the meeting date written out, such as “Thursday, March 12, 2026”), pick the meeting date, upload the PDF, press **Done**, then **Save**. The page sorts meetings by date and groups them by year. Leave **File name** as it is filled in.

### News

One entry per post. The list opens with the newest post at the top and shows each post's date and whether it is a draft; click a column heading to sort by it. To add a post, press **Add**. Everything is in one column, in five cards:

| Card | Field | What to enter |
|---|---|---|
| **Status** | **Draft** | Tick to keep the post off the live site until it is ready. See [Drafts](#drafts). |
| **Post** | **Title** | The headline. |
| | **Web address** | Filled in from the title when you create the post. Don't change it after the post is live: links to it would break. |
| | **Date** | The publication date. Posts are listed newest first. |
| | **Category**, **Second category** | Which filter on the News page the post appears under. Use the second only when a post belongs under two. |
| | **Source** | Only for coverage from another publication, such as “Feedstuffs”. |
| | **Summary** | One or two sentences shown at the top of the post, and in search results unless you fill in a search description. |
| **Body** | **Body** | The article. |
| **Image or video** | **Image**, **Image description**, **Image caption** | Optional. Without an image, the post uses its video thumbnail or a placeholder. |
| | **Video link** | A YouTube link or a video file address. The post then shows a player. |
| **Search and sharing** | **Search title**, **Search description** | Optional. They replace the title and summary in search results. |

Footnote markers and automatic ™ don't work in news posts.

### Publications

One entry per paper: title, journal, publication date, summary, link and a journal cover or logo. The page orders papers by date and features the newest at the top, so adding a paper with a newer date changes the featured one. The summary shows only while a paper is the featured one. The list in the CMS opens in the same order, newest first.

Tick **Draft** to keep a paper off the live site until it is ready. See [Drafts](#drafts).

The page's own headings and the patents list are under Pages → Publications and Patents.

### Drafts

News posts and publications each have a **Draft** box.

- **On the live site, a draft doesn't exist.** It has no page, it isn't listed, and search engines can't find it. Publishing doesn't change that: a draft stays hidden until you untick the box and save.
- **On the preview site, a draft is shown and marked “Draft”.** A draft post is listed on the News page and has its own page with a note at the top. A draft paper is listed on the Publications page. Use the preview link at the top right of the entry to check it.
- **A draft is hidden, not private.** The preview site has no password, so anyone who has its address can read a draft there. Don't save anything that must stay confidential until the day it can be public.
- **To publish a draft,** untick **Draft** and save. It goes live with the next publish.
- **A draft paper with the newest date** takes the featured place on the preview site. On the live site the featured paper doesn't change until the draft is published.

### People

- **Executive leadership.** One entry per person: name, job title, headshot, LinkedIn, display order and bio. Each has a profile page. Its **Profile web address** is set when the entry is created. Don't change it afterwards, even if the name changes.
- **Team members** and **Board of directors.** One list each, shown in list order. Drag to reorder.
- **Headshots.** Follow the shape and size noted on the field and keep the face centred. To replace a photo, open the person and choose a new file.
- **Photo file name** fills itself in from the name. Leave it as it is.
- A blank **LinkedIn profile** hides the LinkedIn link.

### Site-wide

#### Alert bar

The navy strip across the top of the site. Visitors can close it, and it stays closed for the rest of their visit.

- **Show the alert bar** turns it on and off. The message is kept while it is off.
- **Badge** is the small amber label before the message, such as “New”. Leave it blank for none.
- **Message** is one sentence. **Link** adds a link after it.
- **Show on** is either every page, or only the pages you tick.
- **Message ID** is a short label for the message, such as `series-c-close`. Change it each time you post a new message, so that visitors who closed the previous one see the new one. Leave it alone when you are only fixing a typo.

#### Footnotes

The numbered notes at the foot of a page, such as the USDA conditional license note. They are kept in one list so the wording is the same everywhere.

- **To use a footnote,** type its marker in any text field on a page: `[^usda-license]`. The site shows the footnote's number there and adds the footnote at the foot of that page. Each footnote's marker is shown beside its name in the list.
- **The number is the footnote's position in the list,** and it is the same on every page. Dragging a footnote to a new position renumbers it everywhere.
- **To add a footnote,** press **Add** and give it a name (for the list only), a short **Marker ID** and the text. Set the Marker ID once. Changing it later breaks every marker that uses it.
- **Before deleting a footnote,** remove its marker from the pages that use it.
- **If a marker shows on the page as you typed it,** its ID doesn't match any footnote. Check the spelling against the list.
- A marker counts toward a field's character limit.

## If something looks wrong

| What you see | What to do |
|---|---|
| "I saved, but the live site hasn't changed." | Expected. Check the Publish page: it shows what's waiting and when it will go live. |
| Nothing has gone live for a long time. | Publishing is probably paused. The Publish page says so. To resume, untick **Pause publishing** in the CMS and save. |
| The preview site doesn't show my change. | Wait a few minutes and refresh. The preview rebuilds after every save. |
| The Publish page says the last publish was stopped. | A saved change stopped the site from building. Nothing broken went live. Contact the web team. |
| Saving fails with a message such as "Expected branch to point to…". | The site was updated while your screen was open. Copy any text you've typed, reload the page, and make the edit again. |
| A footnote marker such as `[^usda-licence]` shows on the page as typed. | The ID doesn't match a footnote. Check the spelling against Site-wide → Footnotes. |
| The screen won't save and a field is outlined in red. | That field is over its character limit, or it is required and empty. |
| I changed the alert bar, but it doesn't reappear for people who closed it. | Give it a new **Message ID** and save. |
| Someone else's changes are in the waiting list. | That's normal: publishing sends everything waiting. If theirs isn't ready, don't press "Publish now"; check with them first. |
| I published something by mistake. | Edit it back and publish again, or contact the web team, who can restore the previous version. |

## For the web team

How the pieces map to the repository:

| Branch | What it is | Deploys to |
|---|---|---|
| `main` | The live site. Code is pushed here directly. | https://www.biomedit.com (production deploy) |
| `content` | Where the CMS saves. It is the repository's default branch, so Keystatic opens it by default. | https://content--biomedit.netlify.app (branch deploy) |
| `preview` | Design and development work held for client review. Never merged automatically. | https://preview--biomedit.netlify.app |

- **Pausing** is one file, `src/content/publishing/settings.json`, saved by the CMS on `content` (`src/cms/publishing.ts`). While it says `"paused": true`, the workflow publishes nothing, "Publish now" included, and the Publish page withholds its button. The live site never reads the file.
- **Publishing** is `.github/workflows/publish-content.yml`. Hourly, it merges `content` into `main` if there are unpublished edits, no save in the last `QUIET_HOURS` (2), fewer than `DAILY_CAP` (3) publishes in 24 hours, and `npm run build` passes with the edits in. "Publish now" runs the same workflow and skips the quiet period and the cap, never the build.
- **Code flows the other way.** A push to `main` triggers the same workflow to merge `main` into `content`, so the preview site and the CMS always have the current code. If that merge conflicts, the run fails and GitHub emails the repository owner.
- **The Publish page** is `src/pages/publish.astro` with `src/utils/publishing.ts`. It needs the Netlify environment variables `PUBLISH_PASSWORD` and `GITHUB_PUBLISH_TOKEN`.
- **Cost.** One production deploy per publish, not per save. Branch deploys and checks with nothing to publish are free.
- **Where content lives.** Each CMS screen is defined in `src/cms/` and saves to one file under `src/content/`. Pages are `src/content/<page>/page.yaml`. Footnotes are `src/content/footnotes/list.json`, the alert bar is `src/content/alert-bar/settings.yaml`, and uploaded IBC minutes go to `public/resources/ibc-minutes/`.
- **Things only code can change.** Character limits (`src/cms/`), the pages the alert bar can be limited to (`src/data/alertPages.ts`), pipeline focus areas and species (`src/data/pipelineOptions.ts`), team groups (`src/data/teamGroups.ts`), and anything about layout.

- **Drafts and the preview sites.** `src/utils/drafts.ts` decides what counts as a preview site from Netlify's `CONTEXT` (`branch-deploy` or `deploy-preview`). Only there are drafts built, and every page carries a `noindex` robots tag. Any other value, a missing one included, is treated as the live site, so the production deploy and the test build before a publish never contain a draft.
- **Changes to Keystatic's own screens.** `src/cms/keystaticPatches.mjs` adjusts Keystatic's code as the site is built: the opening sort order of the News and Publications lists, “Yes” in their Draft column, and the Cancel button in a list item's box. It is written for one Keystatic version and stops the build if that version changes, so check it when upgrading Keystatic.

### Preview password (not set up)

The preview sites (`content--…` and `preview--…`) are public to anyone who has the address. During the beta they are deliberately left without a password. To add one later, set the Netlify project's **Project visibility** to **Password** with the scope **Previews only**, so the live site stays open, then update this guide: the preview site would no longer be public, and approvers would need the password.
