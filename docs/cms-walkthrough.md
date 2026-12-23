# CMS walkthrough: a 90-minute session for authors

A plan for the person running the training. The authors' own reference is [cms-how-to.md](cms-how-to.md); this session walks through it on the real CMS, and the exercises double as the save tests still open in [cms-plan.md](cms-plan.md).

## Before the session

- Each author can sign in at https://www.biomedit.com/keystatic and has the Publish page password.
- Have a sample PDF and a sample headshot (landscape, 1200 × 800 px or larger) ready to upload.
- Open three tabs: the CMS, the preview site (https://content--biomedit.netlify.app) and the Publish page (https://www.biomedit.com/publish).
- Check the Publish page shows nothing waiting. If something is, publish it or agree to hold it before you start.

Every exercise changes real content, so the session runs with **publishing paused**, and everything saved during it is discarded before the pause is released. Nothing from the session should reach the live site.

## Agenda

| Time | Part | What the authors do |
|---|---|---|
| 0:00 | **1. How it works** (10 min) | Nothing yet. Show the three tabs and the picture in the guide: save, preview, publish. Make the point that saving is not publishing. |
| 0:10 | **2. Pause publishing** (5 min) | Publishing → Pause publishing: tick, add a note (“Training session”), save. Open the Publish page and see the pause banner. |
| 0:15 | **3. A first edit** (15 min) | Pages → Home: change a heading, a formatted paragraph and one image. Save, wait, open the preview link. Then look at the rules that apply everywhere: blank means hidden, character limits, links, ™. |
| 0:30 | **4. Lists** (15 min) | People → Team members: drag two people to swap them, replace one headshot. Pages → About: add a milestone and see it land in the right year. Pages → Investors & Partners: reorder two logos and see Home follow. |
| 0:45 | **5. Pipeline** (10 min) | Pages → Pipeline: open a card, change its **Stage column**, save, and see it move on the preview. Blank one card's **Name on the Home page** and see it leave Home. |
| 0:55 | **6. News and publications** (10 min) | News: add a post with **Draft** ticked and find it on the preview, marked Draft. Then untick it. Open a board member, change the name and press **Cancel** to show nothing changed. Publications: add a paper with today's date and see it become the featured one. |
| 1:05 | **7. Site-wide and legal** (10 min) | Site-wide → Footnotes: read the list, then type a marker into a field on About and see the number and the footnote appear. Site-wide → Alert bar: change the message and its Message ID, limit it to two pages. Legal pages → Compliance: add a meeting with the sample PDF. |
| 1:15 | **8. Clear the session** (10 min) | Discard what was saved (see below), then confirm the preview site matches the live site. |
| 1:25 | **9. Questions** (5 min) | Show “Publish now” on the Publish page and where the guide is. |

## Clear the session

**The quick way (web team).** Reset the `content` branch to the live site. This drops every save made during the session, the pause included, in one step:

```
git fetch origin
git push --force-with-lease origin origin/main:content
```

Run it only if the Publish page showed nothing waiting before the session started: it discards everything on `content` that isn't live. Afterwards the Publish page should say everything is live and show no pause.

**By hand (no web team).** Undo each change in the CMS, then untick Pause publishing and save. Deleting test entries is easy; putting back a replaced image needs the original file, so in a session that will be cleared by hand, upload images only to test entries.

- [ ] Home: the heading and paragraph are as before
- [ ] Team members: order restored
- [ ] About: the test milestone is deleted, and the footnote marker is removed
- [ ] Investors & Partners: logo order restored
- [ ] Pipeline: the card is back in its column, and its Name on the Home page is back
- [ ] News: the test post is deleted
- [ ] Publications: the test paper is deleted
- [ ] Alert bar: message, Message ID and “Every page” restored
- [ ] Compliance: the test meeting is deleted
- [ ] Pause publishing: unticked, note cleared

The Publish page will then list the session's saves as waiting. That is expected: they cancel each other out, and the publish that follows changes nothing visible.

## What to check as you go

These are the open save tests from the plan. Tick them there once the session has covered them.

- Each save changes only the screen that was saved (the web team can confirm from the commit list).
- A reordered list does not re-upload its photos or logos.
- Home's logo grid and pipeline rows follow the pages they read from.
- A new paper with the newest date becomes the featured one.
- A milestone lands in the right year and month without being placed by hand.
- The pause banner appears on the Publish page, and “Publish now” is withheld while paused.

## Points authors usually need twice

- Saving is not publishing. The preview site shows saved work; the live site changes two to three hours after the last save.
- “Publish now” sends everything that is waiting, from every author.
- The preview site has no password. Don't save anything there that must stay confidential.
- Regulatory and legal wording (Products, Pipeline, the legal pages, footnotes) needs approval before it is changed.
- A web address, once live, is never changed: news posts, leadership profiles, footnote IDs.
