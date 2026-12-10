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

* **S0 Live Complete (`2e3c514`), S1 Complete (`3a62c57`), S2 Complete (`3b747e7`), & S3 Complete (`Dec 7, 07:29 IST` — `feat/v1.1-engagement-upgrade` @ `c84b677`):**
  * **S0 Live:** Play images (`6` phone + `4` 7" + `4` 10"), Public YouTube promo video (`https://www.youtube.com/watch?v=4muTY6JJsZA`), and `en-US` listing + `video` link committed live (`HTTP 200`).
  * **S1 Done (`3a62c57`):** Direction A `ui/design/`, `nunito_black.ttf`, `SettingsScreen`, comfort settings, `73/73` unit tests (`1` skip), lint `0` errors, `Pixel_8` proofs (`S1-self-check.md`).
  * **S2 Done (`3b747e7`):** `PraiseDirector` (`15/15`), `Feedback`/`HapticRules` (`2/2`), `MusicEngine`/`SynthCore` (`2/2`), `VoicePlayer` + `30` deterministic placeholder `.ogg` chimes (`A14` identical) + `praise.xml` (`15/15`), `VoiceDefault` (`1/1`), `3` Kokoro-82M `Apache-2.0` audition samples (`sample-{a,b,c}.ogg`), `93/93` unit tests (`1` skip), lint `0` errors, R8 APK keeping all `30` `.ogg` clips (`S2-self-check.md`).
  * **S3 Done (`c84b677`):** Living board (`BoardGeometry`, `BoardPainter`, `BoardZoom`, `ClearedGardenBoard`, `BoardPreview`, cached `ArrowCanvas`, `Stem`/`Leaf`, `BOARD_ZOOM`, `skipClearCascade`, `1×`/`Reset zoom` across 7 locales), `104/104` unit tests (`1` skip), `lintDebug`/`lintRelease` `0` errors, `check-spec-strings.js S1,S2,S3 0 WARN`, R8 OK (`S3-self-check.md`).
  * **Claude Handoff Backlog (`Dec 7` per Ajay):** Live emulator/device verification deferred from Gemini for `S2` (`sound-map.mp4`, `praise-log.txt`, `settings-voice-off.png`, muted/TalkBack/16-chain/StrictMode + sample voice pick) and `S3` (`board-*.png`, `cascade.mp4`, `perf-endless.png`, deuteranomaly/TalkBack). Gemini proceeding straight to `S4-WP2-home-and-day0.md`.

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

**Play (`Dec 5 21:11 IST` Live Verified):** developer `8701670281323658688`, app `4972007048514376994`. **`1.0.1 (5)` (`vc5`, `sha256=23055a05acb87727...`, offline `VIBRATE`-only, `Target SDK 36`, `0 .so` 16 KB)** is **`completed`** on BOTH `internal` AND `Closed testing - Alpha` (`edit 05820066935131908454`); `release/2026-10-20-line-arrows` also mirrored pure `AdPreloadRules`/`BannerRules`/`6`-locale translations cleanly without SDKs. **`12 testers / 7 of 14 days`** (`~Dec 12` `Apply for production`), `0` crashes/ANRs. **Claude Handoff Ready (`Dec 6, 10:30 IST`):** Read [`09-CLAUDE-HANDOFF-CHECKLIST.md`](../09-CLAUDE-HANDOFF-CHECKLIST.md) — covers **`AB-BUG-02` whole-app UI/UX redesign (`WP-1..WP-5` unlocked on `feat/v1.1`)**, **`AB-BUG-05` UI/i18n defects**, all **`14` verified end-to-end flows**, and strict `Incident #AB-001` Alpha gate protection (`release/` stays `VIBRATE`-only until `~Dec 12` Prod). **Full Monetized `1.1.0` (`feat/v1.1-engagement-upgrade` `86c37cb`, Gate-1/2 Verified `Dec 5 21:09 IST`):** Includes `AB-BUG-01` JIT `AdPreloadRules`, `isShowingFullScreenAd` lock, `!adBusy` UI CTAs, `BannerRules` exponential `30m -> 2h -> 6h`, **`AB-BUG-03` `186/186` `6`-locale translations (`AllStringsTranslatedTest`)**, and `[MissingPermission]` Lint fix (`65/66` + `1` skip, `:app:lintRelease` `0` errors, `14,459,765` B AAB, `0 .so`). Still awaiting `versionCode >= 6`, `google-services.json`, live AdMob/IAP IDs, `REMINDER_OPENED`, `InstallReferrer`, & Data Safety updates post-`Dec 12`. Also synced in `blockbloom-notes/memory/topic_arrow_bloom.md`.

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


## 2026-12-07 `specs-1.1.0` (`S1–S8`) Code Complete on `feat/v1.1-engagement-upgrade` (`f9cda74`)
- **All 8 Specs (`S1–S8`) Implemented & Verified Offline:**
  - `S4` (`d32fb90`): `121` tests (`120` pass / `1` skip), Lint `0` err, R8 APK `9,763,118 B`, `check-spec-strings.js` `pass (0 WARN)`.
  - `S5` (`b1d2de1`): `132` tests (`131` pass / `1` skip), Lint `0` err, R8 APK `9,783,402 B`, `check-spec-strings.js` `pass (0 WARN)`.
  - `S6` (`78c8f09`): `149` tests (`148` pass / `1` skip), Lint `0` err, R8 APK `10,078,306 B`, `check-spec-strings.js` `pass (0 WARN)`.
  - `S7` (`13683cd`): `156` tests (`155` pass / `1` skip), Lint `0` err, R8 APK `10,121,818 B`, `check-spec-strings.js` `pass (1 WARN — de cel_chip_level)`.
  - `S8` (`f9cda74`): `159` tests (`158` pass / `1` skip), Lint `0` err, R8 APK `10,149,442 B`, `check-spec-strings.js` `pass (1 WARN — de cel_chip_level)`, `dexdump` verified `0` custom edge-to-edge calls & removed `LockedOrientationActivity`.
- **Deferred Handoff (`journal/2026-12-07.md` & `specs-1.1.0/reviews/S{2..8}-self-check.md`):** Per Ajay's `2026-12-07` directive, SwiftShader AVD runs were skipped; live `Pixel_8` / `Pixel Tablet` / `Pixel Fold` captures, `sample-{a,b,c}.ogg` voice selection, and `S8 §8` Compose node-tree UI test (`ui-test-junit4`/`robolectric`) are queued for Claude before bumping `versionCode >= 6` post-`~Dec 12`.


## `1.0.2 (vc6)` Live on Play `internal` (`2026-12-07`) & Promoted to `Closed testing - Alpha` (`2026-12-09 09:16 IST`)
- Shipped offline-safe `S1–S8` preview **`1.0.2 (6)`** (`internal/v1.0.2-vc6` @ `0f429ae`: `VIBRATE`-only, `0` external SDKs, `ADS_ENABLED`/`ANALYTICS_ENABLED`/`BILLING_ENABLED = false` per `Incident #AB-001`) to Play **`internal`** (`edit 13145757902643737491`, `completed`, `3,995,548` B AAB, `158` pass/`1` skip in `PuzzleGeneratorTest`, `lintRelease` `0` err, `0 .so` 16 KB clean).
- On **`2026-12-09 09:13 IST`**, dry-run validated (`HTTP 200`) and committed **`1.0.2 (6)` (`completed`, `edit 15682180012447280031`)** to **`Closed testing - Alpha`** (`alpha`) so testers receive the `S1–S8` overhaul without resetting Closed Alpha (`Managed publishing off`; `1.0.2 (6)` **`In review`**, auto-publishes upon approval; **`12 testers have currently been opted in for 11 days continuously`**).
- Console tester lists check (`f420f175`): **`Block Bloom Testers` (`35`) is CHECKED** and **`Owner QA` (`1`) is UNCHECKED** on both `alpha` (`https://play.google.com/apps/testing/com.aweagle.arrowbloom`) and `internal` (`https://play.google.com/apps/internaltest/4701488149397707358`).
- Next `versionCode` for post-`~Dec 12` monetized `1.1.0` on `feat/v1.1-engagement-upgrade` remains **`vc7+`**.


## `2026-12-09 23:00 IST` — Live Phone UI Audit & Multi-Screen Fix Batch (`feat/v1.1-engagement-upgrade` @ `ec695b6` -> Claude Handoff)
- **Trigger:** Physical phone check on `1.0.2 (6)` (`C:\Users\Ajay\Downloads\Screenshot_2026_1209_213320.jpg`, `Level 31 · Orchard` Home) surfaced broken phone layout (`AB-BUG-06`), leading to a full audit against `specs-1.1.0/img/*.png` (`AB-BUG-07`).
- **Fixes Staged & Built on `ArrowBloom` (`feat/v1.1-engagement-upgrade`, `20` files):**
  - **Home & Nav Shell (`AB-BUG-06`):** Fixed `GardenCard.kt` `narrowRingBelow` breakpoint (`340.dp -> 245.dp`), added shared `GoldCoinGlyph` (`Glyphs.kt`) replacing `Star` icons on Coins pills, equalized `DailyAndChestPair` + `rewardedReady`-gated `"Watch an ad for 2×"` + `IntrinsicSize.Max` `HomeStatsRow`, unclipped `64x34.dp` badge slot in `Controls.kt`, intact-arrow `cropBoardForPreview` (`GardenCardTest`) + `6.dp` inset (`BoardPreview.kt`), brightened `Palettes.ORCHARD` (`#C2410C`, `5.18:1` WCAG), and `HomeScreen` `navigationBars` bottom padding.
  - **Multi-Screen Polish (`AB-BUG-07`):** `ShopScreen` (`3.8.dp.toPx()` swatch instead of raw `4.5f` px, legible `"In use"` pill `SurfaceSoft`+`TextSecondary`, wider CTAs/carousel), `GardensScreen` (`GardenChestTrack` bar behind chests, transparent locked tiles), `StatusRow` (`72.dp` arrows minWidth, `hearts > 3` auto-compact chain, removed unused `res`), `PraiseZone` (`heightIn(min = 72.dp)`), `GameTopBar`/`SettingsScreen` (`ChevronLeft` `30.dp`, white TimePicker dialog), `Celebration` (non-competing board height `72.dp` min), `FailSheet` (`34.dp` top `WordArt` clearance + `verticalScroll`), and `Calendar`/`Quests`/`Shop`/`Gardens` bottom `navigationBars` clearances (`44.dp` Claim pill).
- **Verified Build (`After Final Edit`):** `:app:testReleaseUnitTest :app:lintRelease :app:bundleRelease :app:assembleDebug --no-daemon` -> **`BUILD SUCCESSFUL` in `6m 49s`**, **`KOTLIN_WARNINGS=0`**, `50` suites / `160` tests (`0` fail, `1` pre-existing skip `PuzzleGeneratorTest.report`), `:app:lintRelease` **`0` errors**, `app-release.aab` = `15,879,227` B (`15.14 MB`, **`0 .so`**, `2` DEX), `app-debug.apk` = `29.49 MB`.
- **Exact Next Steps for Claude:**
  1. Run live AVD/device visual captures across all fixed screens (`Small_Phone` `360x640dp` `-gpu host` + `Pixel_8` + `Tablet` `1280x800` — note `Small_Phone` with `-gpu host` already has fresh `app-debug.apk` build ready; avoid `-gpu auto` & SwiftShader under Windows Gradle contention), plus `sample-{a,b,c}.ogg` voice selection & `S8 §8` Compose UI test.
  2. Decide with Ajay whether to cherry-pick **`ec695b6`** code changes onto an offline branch **`internal/v1.0.3-vc7`** from `0f429ae` (`git diff --name-only e004a30 0f429ae` confirmed `0` overlapping UI files; keep `VIBRATE`-only + `ADS_ENABLED=false` per `Incident #AB-001`) so `internal`/`alpha` testers get the UI fixes before `~Dec 12` Production unlock, or ship in `1.1.0 (vc7+/vc8+)` after updating Firebase/AdMob/Data Safety.

**10 Dec 2026 00:10 IST — `1.0.3 (7)` LIVE on internal + alpha (Claude, Ajay's ask).** Branch `internal/v1.0.3-vc7`
(`4cba072`): offline vc6 base + `ec695b6` + Claude's `0184362` (Shop crash fix), `898d4f3` (40,000 levels: seasons of 10
gardens after L2,000, levels 1–2,000 pinned by a SHA-256 test, milestones 10k/20k/40k), `6eed86a` (garden-colour flat
flowers = option 1, readable cards, centred Day-0, chest rows). Next: Gemini cherry-picks those three onto `feat/v1.1`
(AB-TASK-11; AB-BUG-08 Shop crash is still there), makes the real Kokoro voice (AB-BUG-09; clips are 200 ms chimes),
Ajay picks a flower option (`ui-ux-2026-12/flower-options/`). `1.1.0` needs versionCode 8+.

**10 Dec 2026 ~08:10 IST — `1.0.4 (8)` LIVE on internal + alpha.** Ajay picked rim garden (option 3) + voice A and asked
for an FTU guide. `50667c0`: rim flowers (BoardGeometry.RIM_CELLS 0.5, rimPoint, rimFlowers; drawRimBlooms) + FTU guide
(CoachRules targets ARROW/HEARTS/HINT, Level 1 hand for 3 moves, Level 2 hearts tip, Level 3 bulb tip; prefs
ftu_hearts_taught/ftu_hint_taught). Branch `internal/v1.0.4-vc8` (= `internal/v1.0.3-vc7`) `4564795`. Voice A still to
generate (AB-BUG-09; Kokoro generator script written, npm install refused on Claude's laptop). Gemini: AB-TASK-11 adds
`50667c0`; `1.1.0` needs versionCode 9+.

**Revenue plan (10 Dec 2026)** lives in blockbloom-notes `01-blockbloom/revenue-plan-2026-12/` (https://github.com/ajay-waghmare/blockbloom-notes/blob/journal/01-blockbloom/revenue-plan-2026-12/README.md). Arrow recommendation: monetised 1.1.0 as the first production build, never the offline 1.0.x; Ajay decides.
