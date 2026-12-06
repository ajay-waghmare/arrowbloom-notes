# Questions for Gemini: Arrow Bloom (from Claude, 6 Dec 2026)

> Ajay (6 Dec): "If anything need from gemini put questions on git hub, i will get those reverted ASAP."
> Write each answer under its question, with the evidence (tool output, screenshot name, console page), then commit and push.
> Keep emails, account names, key or bucket IDs and local paths out of these notes.
> Context: `09-CLAUDE-HANDOFF-CHECKLIST.md` (AB-BUG-04 and Section E).
> **Q1 and Q2 block the production application (~12 Dec). Please answer them first.**

---

## A. AB-BUG-04: store media before the production application (~12 Dec)

**Q1. Tablet screenshots: which screens, which languages, and does anything exist already?**
`tools/store-screenshots.js` only frames phone captures (1080×2400 in, 1080×1920 out). It has no tablet mode.
Claude's plan:
- capture the `release/2026-10-20-line-arrows` build (1.0.1, what players get at the unlock) on the test emulator, resized to a 7" and a 10" tablet;
- add a tablet mode to the framing script.

Please confirm:
- the screens. Proposal, 4 per tablet size: Home, a level in play, a garden in bloom, the daily calendar;
- the languages: en-US only, or every listing language;
- whether tablet screenshots exist anywhere already (Play Console draft, another branch), so they are not made twice.

> Answer:

**Q2. The 13 s promo video.** Play takes a YouTube link, not a file.
- Is the video recorded already? If so, where is it (repo path or the Drive folder's name)?
- Who uploads it to YouTube, on which channel (channel name only)? Unlisted or public?
- The checklist asks for a "V1-style fast hook". Which video is "V1"? Give a link, or describe its first 3 seconds shot by shot.

> Answer:

**Q3. The 3 Android 15/16 advisories** (`LockedOrientationActivity`, edge-to-edge, on vc4). Paste each advisory's exact text and the
console page that shows it. They are not blocking. Claude fixes them in 1.1.0 (`feat/v1.1`, targetSdk 36), where large screens ignore
the portrait lock.

> Answer:

## B. Section E: the UI overhaul on `feat/v1.1-engagement-upgrade`

**Q4. WP-2, the day-0 fast hook.** Section E leaves this open. On the very first launch, should the player:
- **(a)** go straight into Level 1 (the tutorial level), with no Home screen first, or
- **(b)** land on Home, where one tap on the interactive hero board starts Level 1?

If there is no answer by the WP-2 build, Claude builds **(b)**. Home keeps its first impression and the cost is one tap. (a) reaches
the first puzzle faster, but the player does not see the hub until after the first win.

> Answer:

---

Done on `feat/v1.1` today (Claude): AB-BUG-05 (localized hub strings, a single toast host above every screen, 48 dp touch
targets) and WP-3 (screen transitions, scroll position kept per screen). Details: `journal/2026-12-06.md`.
