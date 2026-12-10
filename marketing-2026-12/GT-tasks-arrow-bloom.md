# Growth tasks: Arrow Bloom launch (GT cards)

Written by Claude on 10 Dec 2026. Ajay that day: "I want you to work towards icon for Arrow bloom and advertising for
arrow bloom, all the play console listing. Marketing and advertising for both apps are very very important", then
"update all this plans as gemini tasks ... verify by yourself also will it work or not", and "we need increase our
daily active users to 100 at least this month".

The master list of all 25 cards (both games), their order and the self-check are in blockbloom-notes
[`01-blockbloom/growth-tasks-2026-12/`](https://github.com/ajay-waghmare/blockbloom-notes/tree/journal/01-blockbloom/growth-tasks-2026-12):
`README.md`, `SELF-CHECK-GROWTH.md` (P = will it work?, A + B = did I do it right?, D = did it work?) and
`dau-100-plan.md`. The app-code checks stay in [`../specs-1.1.0/SELF-CHECK.md`](../specs-1.1.0/SELF-CHECK.md).

The designs these cards use are in this folder: [`icon/`](icon/), [`store/`](store/), [`copy/`](copy/) (see
[README](README.md)). The ad kit for both games is in blockbloom-notes `01-blockbloom/growth-tasks-2026-12/ads-kit/`.

Rules that hold for every Arrow card: never ship the offline 1.0.x line to production; 1.1.0 is the first production
build. Incident AB-001: the Data safety, Ads and advertising-ID declarations change **before** any build with ads or
analytics reaches any track, internal included. Gemini builds and self-verifies; Ajay picks, approves and publishes.

---

## GT-03. Production access application

**Owner** Ajay files, Gemini prepares · **When** as soon as the 14-day tester gate clears (about Sat 12 - Mon 14 Dec) ·
**Type** console

Why: without production access there is no launch; Google says review takes about 7 days. Filing early unlocks a
release; it does not force one.
P: Play Console shows 12 or more opted-in testers for 14 continuous days (screenshot); the closed test is still
running. Not yet true = NO-GO with the date it will be.
Steps: Gemini drafts the answers to the application questions from the journals (how testers were recruited, what they
reported, what changed in response: AB-BUG list, 1.0.2 to 1.0.5, the 1.1.0 redesign; why the app is ready). Ajay files.
D: the decision date and the answer; if refused, the reasons and the next step.

---

## GT-06. Declarations for 1.1.0 (Data safety, Ads, advertising ID, purchases, audience, privacy policy)

**Owner** Gemini drafts with evidence, Ajay submits · **When** drafts by Mon 14 Dec; submitted before any 1.1.0 build
reaches a track · **Type** console

Why: 1.1.0 adds AdMob, Firebase (Analytics, Crashlytics, Performance) and Play Billing. A declaration that does not
match the SDKs can block the release or remove the app (AB-001 was exactly this).
Steps
1. From the 1.1.0 build, list every SDK and permission (`./gradlew :app:dependencies`, the merged manifest:
   `INTERNET`, `ACCESS_NETWORK_STATE`, `AD_ID`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `VIBRATE`).
2. For each SDK use its maker's Data safety guidance (Google Mobile Ads, Firebase) and write the answers: data
   collected and shared, purpose, optional or not, encrypted in transit, deletion route.
3. Ads declaration: contains ads = yes. Advertising ID: used, and for what. In-app purchases: yes.
4. Target audience and content: keep the age groups consistent with Block Bloom's declaration unless Ajay decides
   otherwise; if any group under 13 is selected, the Families policy applies to ads (say what changes).
5. Privacy policy: the page names ads, analytics, crash reporting and purchases. The developer website hosts
   `app-ads.txt` with the AdMob line, and Arrow's listing points to the same website.
P: compare with Block Bloom's live declarations (same publisher, same SDK family) and explain every difference.
Done when: a table "question, answer, evidence" is in `evidence/GT-06/`, and Ajay has submitted it (screenshot).

---

## GT-15. The new icon - NEEDS AJAY (pick)

**Owner** Ajay picks from Claude's options, then Gemini builds · **When** pick by Sat 12 Dec, built by Wed 16 Dec ·
**Type** B-app + B-graphics

Why: the icon is the first thing anyone sees in search, on the store page and on the home screen. Today's (two
arrows on a dot grid, pale mint) has no flower and looks like the genre's usual style.
Input: [`icon/`](icon/): the options sheet, each concept's `fg.svg`, `bg.svg`, `mono.svg` and `icon-512.svg`, and
Claude's ranking.
Steps (on `feat/v1.1-engagement-upgrade`, so it ships with 1.1.0)
1. Convert the chosen concept into vector drawables: `ic_launcher_foreground.xml`, a background drawable (or colour),
   `ic_launcher_monochrome.xml`; keep `mipmap-anydpi/ic_launcher.xml` and `ic_launcher_round.xml` as adaptive icons.
   Gradients use `aapt:attr` gradients.
2. Store icon: update `store/icon-512.html` to draw the same art (or load `icon-512.svg`) and re-render
   `store/icon-512.png` (512 x 512, 32-bit PNG, under 1 MB).
3. If the minimum SDK is below 26, also produce the legacy PNG mipmaps.
P: the vectors render the same as the SVGs (side-by-side screenshot); no SVG feature that vector drawables lack.
Self-check (B-graphics + app): emulator home screen and app drawer (circle mask), the themed-icon screenshot on
Android 13+ (Wallpaper and style, Themed icons on), the Android 12+ splash screen (it shows the icon foreground), the
icon at 48 px next to other apps, Settings > Apps; A14 byte-identical re-render of `icon-512.png`.
D: after launch, store listing conversion versus Block Bloom's (Play Console, 14 days).

---

## GT-16. Store listing text for 1.1.0 (7 languages) and What's New

**Owner** Gemini; Ajay's go before the live run · **When** dry run by Wed 16 Dec; live together with the 1.1.0
production release · **Type** B-listing

Input: [`copy/arrow-listing-1.1.0.json`](copy/) (all locales), `copy/arrow-listing-alternatives.md` (title and short
description options with reasons; Ajay picks the title), `copy/arrow-whatsnew-1.1.0.json`.
Steps: put the chosen text in `store/listing_v2.json` in the app repo; run `tools/play-listings-set-multi.js` as a dry
run (validate, discard); live run only after Ajay's go and **with** the production release, because the text describes
1.1.0 features (lesson B7); read back every locale.
P: every number and claim checked against the shipping commit (levels: `Gardens.kt` `CAMPAIGN_LEVELS`; it is 2,000
on `feat/v1.1-engagement-upgrade` today and 40,000 only if AB-TASK-11's cherry-picks land; the copy must match the
build). The `video` field keeps the YouTube link (or the new one from GT-17).
D: Play Console store-listing conversion and search visitors at day 7, 14, 28 after launch.

---

## GT-17. Store graphics for 1.1.0: screenshots, feature graphic, promo video

**Owner** Gemini captures and renders; Ajay picks the feature graphic and uploads the video to YouTube · **When** by
Fri 18 Dec (go/no-go) · **Type** B-graphics

Input: [`store/`](store/): the screenshot system (template + `render-shots.js`), `shotlist.md` (8 phone shots, 4 per
tablet size, each with its caption and capture recipe), the feature-graphic options, `video-storyboard.md`.
Steps
1. Capture every shot in the shot list from the **1.1.0 release candidate** on the emulator in System UI demo mode
   (lesson B4), with the new icon in place.
2. Render with `render-shots.js`; check each caption against the screen under it (B2); nothing under a bar (B3).
3. Feature graphic: the option Ajay picks, re-rendered with the final icon.
4. Video: record and cut per the storyboard; Ajay uploads to his YouTube channel (public, ads off); the link goes into
   the listing.
5. Upload with `tools/play-images-upload.js` scoped with `--only=` (dry run, then the live run with the release).
P: the screenshots tool still produces byte-identical output for unchanged inputs (B8); Play's counts and sizes
(B-graphics).
D: as GT-16 (store conversion after launch).

---

## GT-18. 1.1.0 go/no-go (Fri 18 Dec) and the first production release

**Owner** Gemini writes the readout; Ajay decides and presses publish · **When** readout Fri 18 Dec; release as soon as
it passes and GT-03 is granted · **Type** B-app (release)

Why: the launch is worth about 12 organic players a day and is the day the organic plan peaks (GT-19). The revenue plan says:
if 1.1.0 is not ready, hold production rather than ship the offline build.
The readout says GO only when every line is true (each with evidence):
1. AB-TASK-11's cherry-picks are on `feat/v1.1-engagement-upgrade` and its tests are green; versionCode 10 or higher.
2. Real AdMob app and ad-unit ids replace the sample ids; test devices are set; no ad before Level 3; rewarded only.
3. Firebase/GA4 for Arrow works, with the humans filter ported from Block Bloom (`buildRealGeoFilter`), and one event
   that means "a real player" (for example the first cleared level) exists (kept ready for when paid is reconsidered; no paid in December, GT-14).
4. GT-06 declarations submitted; privacy policy and `app-ads.txt` live.
5. GT-15 icon, GT-16 text and GT-17 graphics passed their dry runs.
6. Target API level meets Play's current requirement; the 16 KB page-size check passes now that the build has SDKs.
7. The spec self-checks S1-S8 passed; no crash in the emulator matrix; tablet layout checked.
8. GT-03 production access granted.
Release: the production track at a percentage Ajay chooses, listing text and graphics live in the same session,
read-back of the track and the public page.
D: day 1, 3, 7: crashes and ANRs, real players, day-1 return, first ad revenue.

---

## GT-19. Launch week, organic: the Arrow launch-day push

**Owner** Gemini prepares everything the day before; Ajay posts and sends · **When** launch day and the day after ·
**Type** B-community + B-crosspromo

Ajay, 10 Dec: "I want organic installs mostly here." The model's organic plan reaches about 100 real daily players on
the Arrow launch day itself, and only if this card lands. No paid acquisition in December (GT-14 in blockbloom-notes).
Prepared the day before (all links with `utm_source=<channel>`):
1. Launch posts for each community that allows them (drafts in blockbloom-notes `ads-kit/reddit.md`; rules read that
   day): Reddit (the communities and days the research found), Product Hunt if its rules fit a mobile game, puzzle
   and indie-game communities, Facebook puzzle groups that allow developers' posts. One honest post each, as a solo
   developer, with one clip or image from the kit.
2. Friends and family message with the Arrow link (GT-07): play, never rate.
3. Creators' follow-up (GT-24): one note to everyone contacted, with the Arrow link.
4. Cross-promotion switched on (GT-20): Block Bloom's house ad and `arrow_bloom_live=true`.
5. A win-back push to Block Bloom players who allowed notifications: "Our new game is here" (copy in `ads-kit/push.md`),
   within GT-10's one-push-a-day cap.
6. A short video (GT-09) posted the same morning.
P: the production listing is public and opens on a phone in another country (`&gl=us`, `&gl=br`); the new icon,
screenshots and text are live (read-back); every link carries its referrer.
D: launch day and day 1: real Arrow players by `utm_source`; day 7: which channel brought players who stayed. Keep the
channels that worked for the next posts (GT-08 on 26 Dec).

---

## GT-21. Indie Games featuring request

**Owner** Gemini drafts, Ajay submits · **When** January, within 10 weeks of launch, once the rating is 3.8 or more ·
**Type** console

Why: Google's Indie Games featuring request is open to teams of 1-15 within about 10 weeks of a new launch (revenue
plan). A strong listing (GT-15 to GT-17) is the entry ticket.
P: rating 3.8 or more on enough ratings; the form's current rules (link).
D: the reply.
