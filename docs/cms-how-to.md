# How to edit and publish the BiomEdit website

A guide for CMS authors. It explains where your edits go when you save, how to check them, when they go live, and how to hold edits back until they are approved.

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

The preview site has no password. Treat anything saved in the CMS as visible to someone who has the link, even before it is published.

Before any publish, the site is test-built with the new changes in it. If the test fails, nothing goes live, the live site stays as it was, and the Publish page says so. You can't break the live site by saving.

## Make an edit

1. Open the CMS and choose what to edit from the sidebar: a page under **Pages**, or an entry under **News**, **Publications** or **People**.
2. Make your change. Each field says what it is for and how long the text can be.
3. Press **Save** (top right). A save covers the whole screen you're on.

A few rules apply everywhere:

- **Blank means hidden.** Leave a button's label or link empty, or an optional line empty, and it disappears from the page.
- **Images are resized for you.** Upload a large original; follow the shape noted on the field.
- **Type ™ as a normal character.** The site raises it automatically.
- **Sections are fixed.** You can change the text and images in a section, and add, remove or reorder items in a list. Adding a new section or page is a job for the web team.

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

- **A news post that isn't ready.** Tick **Draft (hide from site)** on the post. It is stored but hidden everywhere, including the preview site, until you untick it. The same box takes a live post down.
- **No scheduling.** There is no way to set a change to go live at a date and time. To publish on a particular day, pause, and release that morning.

## If something looks wrong

| What you see | What to do |
|---|---|
| "I saved, but the live site hasn't changed." | Expected. Check the Publish page: it shows what's waiting and when it will go live. |
| Nothing has gone live for a long time. | Publishing is probably paused. The Publish page says so. To resume, untick **Pause publishing** in the CMS and save. |
| The preview site doesn't show my change. | Wait a few minutes and refresh. The preview rebuilds after every save. |
| The Publish page says the last publish was stopped. | A saved change stopped the site from building. Nothing broken went live. Contact the web team. |
| Saving fails with a message such as "Expected branch to point to…". | The site was updated while your screen was open. Copy any text you've typed, reload the page, and make the edit again. |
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

### Known gap

The preview sites carry a canonical link to the live site but no `noindex`. Add a `noindex` robots tag on every deploy that isn't production (Netlify sets `CONTEXT` at build time).
