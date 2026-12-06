# S0 · AB-BUG-04: store media for the 1.0.1 production application

> **For Gemini.** Do this first. It needs no app code.
> - **Branch:** `release/2026-10-20-line-arrows`, changing only `tools/` and `store/`.
> - **Deadline:** done before about 11 Dec. The 12 testers × 14 days gate clears about 12 Dec.
> - **Size:** S.
> - **Approved:** the design PDF (v3, now v4 in UI direction A; Ajay, 6 Dec 2026) leaves 1.0.1 unchanged (D10). This spec covers the store listing only.

## 1. Why

When the production application goes in, the listing should look finished on every device:
- tablet screenshots, so tablet players do not see stretched phone images;
- a 13-second video that shows the core loop in the first 3 seconds;
- a clear note on the three Android 15/16 advisories, so they surprise nobody during the application.

The images and the video show **only what 1.0.1 really does**. Play's policy requires this, and our own rule says the same: no mock-ups and no 1.1.0 screens.

## 2. Scope

| | |
|---|---|
| In | a tablet mode for the framing script; 7-inch and 10-inch captures (4 screens each, en-US); a tablet upload in the images tool; the 13 s video (capture, edit, export, shot list); the advisory note; Ajay's checklist |
| Out | any change under `app/`, any Gradle file or the manifest (Incident AB-001: 1.0.1 stays VIBRATE-only with zero SDKs); the advisory fixes (S8, in 1.1.0); tablet images per language (later); the 1.1.0 store refresh with design A (after 1.1.0 ships) |
| You own | `tools/store-screenshots.js` (tablet mode); `tools/emulator/store-shots-tablet.sh` (new, or a `--tablet` pass in `store-shots.sh`); `tools/play-images-upload.js` (tablet image types, `--only`); new folders `store/screenshots-7in/` and `store/screenshots-10in/` (with `src/` inside); `store/video/README.md` (new) |
| Do not touch | `app/`, `build.gradle.kts`, `AndroidManifest.xml`, the icon, the feature graphic, the phone screenshots except `01-board` and `06-home` (reviews 1 and 2) |
| Never upload | a new build. No app bundle goes to any track in S0. |

## 3. The design

### 3.1 Tablet screenshots: 4 per size, en-US only

These follow Gemini's Q1 answer: en-US only, and the other listing languages inherit it. Use the same four screens and the same captions as the phone set, so the listing reads as one story.

| # | Screen (phone source name) | Caption | Sub-caption | Accent | Tint |
|---|---|---|---|---|---|
| 01 | a level in play (`01-board`) | Tap. Slide. Bloom. | Every arrow leaves along its own line | `#3049D8` | `#E9EDF8` |
| 02 | a shaped board in bloom (`03-shapes`) | Boards that bloom into shapes | Hearts, flowers, diamonds and circles | `#237A4B` | `#E6F4E9` |
| 03 | the Daily Bloom calendar (`05-daily`) | One Daily Bloom for everyone | Keep your streak, share a spoiler-free result | `#C23468` | `#FCE6EF` |
| 04 | Home (`06-home`) | 2,000 levels, then Infinite Bloom | Calm, offline, and always solvable | `#3049D8` | `#E9EDF8` |

Row 04 corrected on 6 Dec (review 1): 1.0.1 has 2,000 levels in 100 gardens, then Infinite Bloom; "Five gardens" was
the October build. The phone set's `06-home` gets the same caption ([review 1](reviews/S0-review-1.md), item 4).
Review 2 (6 Dec): phone `01-board` and `06-home` were captured on 1.0.0 and show "Infinite Bloom · Level 101", so both
are re-captured on 1.0.1; phone `02` to `05` stay byte-identical ([review 2](reviews/S0-review-2.md), item 10).

**Captures.** Run the 1.0.1 debug build on the test AVD (`bloomtest`), held in **portrait**, and resize the display for each size:

| Size | Display commands | Logical size | Raw capture |
|---|---|---|---|
| 7-inch | `adb shell wm size 1200x1920` + `adb shell wm density 320` | 600 × 960 dp | 1200 × 1920 px |
| 10-inch | `adb shell wm size 1600x2560` + `adb shell wm density 320` | 800 × 1280 dp | 1600 × 2560 px |

- Afterwards run `adb shell wm size reset` and `adb shell wm density reset`.
- The coordinate hooks in `common.sh` work only at 1080 × 2400. Re-read them for each size from a UI dump (`node tools/emulator/uitap.js ui.xml`) and keep each size's coordinates in the new script.
- Write the raw captures to `store/screenshots-7in/src/` and `store/screenshots-10in/src/`, using the file names above (`01-board.png`, and so on).

**Framing.** Add `--tablet 7` and `--tablet 10` to `tools/store-screenshots.js`. Phone mode stays the default and its output must not change.

| | 7-inch output | 10-inch output |
|---|---|---|
| Canvas | 1080 × 1920 px (9:16) | 1440 × 2560 px (9:16) |
| Caption top | 96 px | 128 px |
| Title / sub-caption | 60 px / 31 px, the phone styles | 80 px / 41 px |
| Device | 900 × 1440 px at top 400 | 1200 × 1920 px at top 540 |
| Device frame | radius 40 px, 6 px white border, the phone's shadow | radius 52 px, 8 px white border, the same shadow |

- The capture keeps its own 10:16 shape inside the frame. Never stretch it.
- The background is the same gradient as the phone set: the tint at the top, fading to white at 62%.

**Play's limits.** The uploader checks these before it opens an edit, and fails closed (it checks the phone set the same way today):
- PNG, 8 MB or less, aspect 2:1 or less;
- 7-inch: each side 320–3840 px; 10-inch: each side 1080–7680 px;
- 1 to 8 images per type.

Check the console's help text on the day, and change the limits in code if Play has changed them.

### 3.2 The 13-second video

Format: 1920 × 1080, 16:9, 60 fps, MP4 (H.264, AAC).
- **Sound:** the game's own sound only. No voice-over and no music track: the synth is ours, so there is nothing to license.
- **Look:** use Block Bloom's V1 layout, which is our own. The live phone capture sits in the centre with a caption panel on each side, on a warm light paper ground with Lagoon and Meadow tints (03 doc).
- **No** title card, black fade-in, menu or loading screen, and no word "free" (AB-BUG-R02).

Panels, in white cards with navy text:
- **left:** `NO TIMER` · `CALM PUZZLES`;
- **right:** `DAILY BLOOM` · `PLAYS OFFLINE` · `GOOGLE PLAY`.
- Any extra line on a panel must be true of 1.0.1: 2,000 levels in 100 gardens, then Infinite Bloom; no timer; offline.

Shot list. Every shot is real 1.0.1 gameplay. If a moment below does not happen in 1.0.1, drop it; never fake one.

| Time | Shot |
|---|---|
| 0.0 s | Already mid-solve on a shaped board (a heart or flower level, a multiple of 5), with several arrows gone. |
| 0.4–0.8 s | Tap an outer arrow. It flies out along its line, its bloom appears, and the pluck plays. |
| 1.2–3.0 s | Three quick escapes in a row, on the climbing notes. |
| 3.0–6.0 s | A blocked tap: the arrow bumps back and a heart breaks. Then Hint lights a free arrow, and that arrow is tapped. |
| 6.0–9.0 s | The last arrows go and the board clears; the outcome shows its stars. |
| 9.0–11.0 s | The Daily Bloom calendar with a streak. |
| 11.0–13.0 s | Home, ending still on the Arrow Bloom name as Home shows it. |

**Capture:**
- `adb emu screenrecord start --time-limit 60 <file>.webm` from the emulator console; or
- `adb shell screenrecord --bit-rate 20000000 /sdcard/v.mp4` on the phone AVD.

Edit it with ffmpeg or any editor. Record several takes and cut the best moments together. Cuts are fine, but speeding up gameplay is not.

**Storage:** keep the video and the edit project **out of git** (large binaries). Commit only `store/video/README.md`, with:
- the shot list;
- the tools and commands used;
- the export settings;
- where the master file lives, described in words only, with no machine path.

**Upload (Ajay):**
1. Upload to his YouTube channel, the one that holds Block Bloom's V1. Make it Public, not age-restricted, with embedding allowed and ads off.
2. Paste the link into the en-US main store listing, under Video.

### 3.3 The three Android 15/16 advisories

These are the texts in Gemini's Q3 answer: edge-to-edge, the deprecated edge-to-edge APIs, and the orientation lock.

- They are **advisories, not blockers**. Nothing changes in 1.0.1 (D10, AB-001).
- 1.1.0 fixes them in **S8**:
  - S8 handles insets with `enableEdgeToEdge()`;
  - S8 removes our own status-bar and navigation-bar colour calls;
  - S8 removes the portrait lock, with layouts that adapt.
- If anyone asks during the application, the answer is: "known, fixed in the next release (1.1.0)".
- Record this in the journal entry for S0.

## 4. Today in the code (release branch)

| Fact | path:line | Quoted line |
|---|---|---|
| The framing script is phone-only | `tools/store-screenshots.js:1` | `// Frames the raw emulator captures in store/screenshots/src/*.png (1080x2400) as 1080x1920 (9:16) Play` |
| Fixed phone canvas | `tools/store-screenshots.js:25` | `html,body{margin:0;width:1080px;height:1920px;overflow:hidden;font-family:"Segoe UI",Roboto,Arial,sans-serif;background:#FFFFFF}` |
| The AVD the hooks assume | `tools/emulator/common.sh:3` | `# Needs: a running emulator (AVD "bloomtest", 1080x2400, 420 dpi), Node.js, Android SDK platform-tools.` |
| The hooks must be re-read on other sizes | `tools/emulator/common.sh:4` | `# Coordinates below are for that AVD; on another size, re-read them from a dump (node uitap.js ui.xml).` |
| The uploader's plan has no tablet types | `tools/play-images-upload.js:18` | `{type:'phoneScreenshots',files:fs.existsSync(SHOTS)?fs.readdirSync(SHOTS).filter(f=>/^\d\d-.*\.png$/.test(f)).sort().map(f=>path.join(SHOTS,f)):[]},` |
| The count check is by index | `tools/play-images-upload.js:39` | ``const n=PLAN[2].files.length;if(n<2\|\|n>8){console.log(`✗ phoneScreenshots count ${n} (Play needs 2–8)`);bad=true;}`` |
| Every type in the plan is deleted first | `tools/play-images-upload.js:52` | ``const del=await req({method:'DELETE',hostname:H,path:`${base}/${id}/listings/${LANG}/${p.type}`,headers:A});`` |
| The portrait lock (advisory 3) | `app/src/main/AndroidManifest.xml:22` | `android:screenOrientation="portrait"` |
| The build that applies | `app/build.gradle.kts:27` | `versionCode = 5` |

## 5. Build steps

1. **Framing (`tools/store-screenshots.js`).**
   - Parse `--tablet 7|10`. Pick the canvas and device box from the table in 3.1.
   - Read from `store/screenshots-<n>in/src/` and write to `store/screenshots-<n>in/NN-*.png`.
   - Keep the phone run byte-for-byte the same. Prove it: rebuild the phone set and confirm `git status` shows no changed phone PNGs.
2. **Captures (`tools/emulator/store-shots-tablet.sh`).**
   - Source `common.sh`, set the display size, re-read the hook coordinates, and capture the four screens in order.
   - Reset the display at the end, also on failure (`trap`), and run `crashcheck end`.
3. **Uploader (`tools/play-images-upload.js`).**
   - Add `sevenInchScreenshots` (from `store/screenshots-7in/`) and `tenInchScreenshots` (from `store/screenshots-10in/`), with the limits from 3.1.
   - Add `--only=<type,type>`. A tablet run must be `--only=sevenInchScreenshots,tenInchScreenshots`. The delete-all on line 52 must never reach the icon, the feature graphic or the phone set in that run.
   - Replace the `PLAN[2]` count check with a check per type that looks the type up by name.
4. **Dry run.** Run `--dry-run --only=…` and paste the output: 4 + 4 uploaded, read back, edit deleted.
5. **Real upload.** Run it only after Ajay says go on the contact sheet. Then run `--list` and paste the counts.
6. **Video.** Make it as in 3.2, write `store/video/README.md`, and hand the MP4 to Ajay.
7. **Journal and push.** Add a journal entry in the app repo and in the notes repo: what was made, the counts, the dry-run output and the advisory note. Push the release branch.

## 6. Strings

None. The captions are store graphics in English (en-US listing only).

## 7. Settings, Remote Config and analytics

None. 1.0.1 has no SDKs.

## 8. Tests

- `node tools/store-screenshots.js` (phone) leaves every phone PNG unchanged.
- The uploader's `--dry-run` rejects, without opening an edit:
  - a 10-inch image narrower than 1080 px;
  - an aspect over 2:1;
  - 0 images or 9 images.

  Make a broken copy in a temporary folder to show each rejection.

## 9. Prove it

Save under `evidence/1.0.1/S0/` in the app repo (release branch):
- `contact-7in.png` and `contact-10in.png`: the four framed images of each size side by side;
- `upload-dry-run.txt`, `upload-list-after.txt`;
- `video-frames.png`: frames at 0.0, 0.8, 3.0, 6.5, 10 and 12.5 s.

Accessibility and honesty check, each image and frame against the real 1.0.1 build:
- no element that 1.0.1 does not have;
- captions readable at thumbnail size, title 60 px or more on the 1080 canvas.

## 10. Done when

- [ ] The six reviewed phone images, 4 seven-inch and 4 ten-inch images are on the en-US listing (`--list` shows 6 + 4 + 4), the en-US text is the reviewed one, and the icon and feature graphic are unchanged (reviews 1 to 3).
- [ ] The 13 s video meets 3.2, its README is committed, and Ajay has the MP4.
- [ ] No file under `app/` and no Gradle or manifest file changed: `git diff --stat` on the release branch shows only `tools/`, `store/` and `evidence/`.
- [ ] A journal entry is in both repos, with the advisory note, and everything is pushed.
- [ ] You told Ajay: "S0 ready for Claude's review", with the contact sheets attached.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Question or risk | Decision |
|---|---|
| A screen looks wrong at 800 dp wide in 1.0.1, for example a huge board or wide empty margins. | **Pick another real screen of the same kind (another level, another garden). Never fix 1.0.1 code. If none looks right, upload the 7-inch set only and tell Ajay.** |
| Time runs short before about 12 Dec. | **Order: tablet screenshots, then the video. The application does not wait for the video.** |
| On Android 16 the display could come up in landscape, because targetSdk 36 apps ignore the lock on large screens. | **Hold the emulator in portrait for every capture. Landscape belongs to 1.1.0 (S8).** |
| Captions in other languages. | **en-US only now (Q1). Per-language tablet sets come with the 1.1.0 store refresh.** |
| The production questionnaire. | **Gemini drafts the answers from facts only: tester count, days, the feedback received and what changed in response. Ajay edits and submits.** |
