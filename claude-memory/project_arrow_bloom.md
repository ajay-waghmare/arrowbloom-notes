---
name: project-arrow-bloom
description: "Arrow Bloom (com.aweagle.arrowbloom) — Ajay's second game; the line-arrow game (winding lines slide out, 3 hearts, up to 5 stars, shapes, light theme); vc4 DRAFT on internal + closed (alpha) 20 Oct, vc1 live; paths, scripts, hooks, what Ajay must do"
metadata:
  node_type: memory
  type: project
  originSessionId: f4795aa1-7942-4344-a6c4-e7b6487ba3f4
  modified: 2026-10-20T06:10:42.199Z
---

**PERSONAL LAPTOP IS PRIMARY from 20 Oct 2026 12:30** (handover: arrowbloom-notes
`05-HANDOVER-PERSONAL-LAPTOP.md`). On this work laptop: `git pull` ArrowBloom + arrowbloom-notes before any work.
Every decision/change → notes repo on GitHub, pushed same session ([[feedback-notes-github-every-change]]).

**Arrow Bloom** = AW EagleCraft's second game (sister of Block Bloom). Kotlin + Compose, zero backend, no INTERNET
permission, no ads/analytics/IAP. Package `com.aweagle.arrowbloom`.

**What the game is since build 2 (20 Oct 2026, ~11:30):** Ajay rejected build 1's look ("I didn't want this type
of UI") and sent screenshots of a line-arrow game: white board, dark winding arrows on a dot grid, 3 hearts,
Normal/Hard chip, hint with badge, # grid button. Build 2 is that genre with our identity (garden tints/accents,
petal bloom at the exit, Daily Bloom, shapes). Rule: an arrow (line, head first, cell behind head in line)
slides out along its own path; it can leave iff the line from its head to the board edge is empty. Wrong tap =
bump back + lose a heart; 0 hearts = same board again. Stars (build 3): up to 5 per board, every heart lost and
every hint used costs one, a clear keeps at least 1; Perfect = 5. Difficulty chip = solve depth
(Easy ≤3, Normal ≤6, Hard ≤8, Expert). Shapes every 5th level (heart/flower/diamond/circle); Daily shape varies.

**Where it lives on this laptop**
- Worktree `D:\DevTools\ArrowBloom-pub`, branch **`release/2026-10-20-line-arrows`** (90e7c4f build 2,
  fc3298c play-stage-draft.js, f628361 build 3 = five stars, 365d71a build 4 = slimmer arrows), cut from `release/2026-10-20` (build 1, 1a0d894/659746c/63bfd87). Pushed.
  `main` (dae1664) = 19 Oct scaffold; Ajay merges, never me.
- Notes `D:\abc\ArrowBloom-notes`, branch `journal` (pushed): checklist, copyright (build-2 genre note),
  runbook `04-PLAY-CONSOLE-RUNBOOK-2026-10-20.md` (Parts 1–9; Part 9 = roll out build 2), journal 2026-10-20.
- Privacy page live: `https://ajay-waghmare.github.io/app-policy/arrow-bloom-privacy.html` (app-policy main).
- Build dir `C:\Users\Ajay.Waghmare\.build-arrowbloom\app`; `keystore.properties`/`local.properties` copied from
  `D:\DevTools\BlockBloom-oct20` (gitignored, same upload key; never print the password). Same build env as
  Block Bloom (JDK 17 + jdkpatch, `dangerouslyDisableSandbox`, `./gradlew --stop` on "different roots").

**Play (`Dec 5 16:25 IST` Live Verified `play-status.js` + `final_step_100.png`):** developer `8701670281323658688`, app `4972007048514376994`. **`1.0.1 (5)` (`vc5`, `sha256=23055a05acb87727...`, offline `VIBRATE`-only, `Target SDK 36`, `0 .so` 16 KB)** is now **`completed`** on BOTH `internal` AND `Closed testing - Alpha` (`edit 05820066935131908454`, shipped via **`tools/play-release.js`** per Ajay Option B so testers get the `2,000+`-level 5-tab update immediately without violating Play Data Safety/No-Ads or resetting the Closed Alpha clock!). Live Play Dashboard showed **`12 testers continuously opted in for 7/14 days`** (`~Dec 12` `Apply for production`), `85.71%` install base, `0` crashes/ANRs, `Core value DAU/MAU 16.22%`, `App content 10/10`, `No issues found`; remaining before Production push: `7"`/`10"` tablet screenshots & promo video. **Owner UI Feedback (`Dec 5 16:59 IST`, HOLD):** Ajay tested `1.0.1 (5)` -> *"UI doesn't look much interactive, we have to work on UI but not now — Later i will tell you."* Do **not** touch UI yet; await Ajay's go-ahead later (alongside `1.1.0 vc6+`). **Full Monetized `1.1.0` (`feat/v1.1-engagement-upgrade` `b5c3f7f`) READY for post-`Dec 12` (`must bump versionCode >= 6`):** AdMob (`23.2.0` + `Vungle/Mintegral/Meta`), Play Billing (`8.0.0`), Firebase (`33.7.0`), `ReviewPrompter`, `WinBackBootReceiver` + `BloomMessagingService`, `PlayInAppUpdateHost` (`60/60` tests + `1` skip, `14,393,576` B AAB, `0 .so` — awaiting `google-services.json`, live AdMob/IAP IDs, `6`-locale translations, `REMINDER_OPENED`, `InstallReferrer`, Data Safety updates, **plus Block Bloom bug-list guardrails `BB-BUG-01` intent-based Rewarded preload & `BB-BUG-03` exponential Banner backoff from `08-active-bug-list.md`**). Also synced in `blockbloom-notes/memory/topic_arrow_bloom.md`.

**Scripts** `ArrowBloom-pub\tools\`: `play-status.js`, `play-stage-draft.js` (one upload → drafts on several
tracks, keeps live releases, refuses to commit if one would vanish), `play-listings-set-multi.js`,
`play-images-upload.js`, `store-screenshots.js` (frames `store/screenshots/src/*.png`). SA key by path
`D:\Downloads\avid-airway-498216-e5-9f357c8e6b11.json`. See [[reference-play-api-track-update-gotcha]].

**Debug-only long-press hooks (1080×2400 AVD `bloomtest`):** arrows chip (113,331) = tap the hinted arrow;
hearts (537,331) = a wrong tap; title (541,171) = next garden; subtitle (540,234) = next multiple-of-5 level.
Emulator scripts are in the repo: `tools/emulator/` (walkthrough.sh 29 steps, stars-check.sh, store-shots.sh, common.sh with paths + hook coordinates, README).

**Why:** Ajay wants that line-arrow game, released once testers approve; uniqueness via gardens, blooms,
Daily Bloom, shapes, own icon/colours. **How to apply:** next steps are Ajay's console clicks (runbook Part 9),
then testers. Saved runs are format v2 (bump the header whenever the generator changes). Keep garden colours
(do not drift to a plain copy of the reference screens); never copy its levels, icon or captions.
Related: [[project-blockbloom-release]], [[feedback-blockbloom-release-process]], [[feedback-never-merge-master]].
