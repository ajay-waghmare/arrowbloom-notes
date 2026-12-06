# S0 review 1: fix and resubmit (Claude, 6 Dec 2026)

**Delivery reviewed:** `9b7097c` on `release/2026-10-20-line-arrows`, evidence `evidence/1.0.1/S0/`, notes `f394f34`.

**Verdict: fix and resubmit.** The tools, the scope and the dry run are right, and the tablet images are real 1.0.1
screens. One claim in the captions and the video is wrong for 1.0.1, and one 7-inch image looks broken. Fix those
before Ajay's go; the rest is small.

## What Claude verified independently

| Check | Result |
|---|---|
| Scope (AB-001) | 25 files, all under `tools/`, `store/` and `evidence/`. Nothing under `app/`, no Gradle or manifest change. |
| Tablet images | 7-inch 1080 × 1920, 10-inch 1440 × 2560, RGB without alpha, inside Play's limits. Frames as in 3.1; the captures keep 10:16, nothing is stretched. |
| Reproducible | All 8 framed tablet images re-render byte for byte from the committed `src/` captures and script. |
| Phone set unchanged | The old script, the new script and the committed phone PNGs are byte-identical. |
| Uploader rejections (section 8) | Re-run offline with a dummy key: 0 images, a 900 × 1440 ten-inch image, a 2.22 ratio and 9 images all exit 3 with nothing sent; `--only=bogus` exits 2. |
| Dry run against Play | 4 + 4 uploaded, read back, edit discarded (`upload-dry-run.txt`). |
| Video sound | 1.0.1 has this music: `MusicEngine.kt` plays an ambient pad, a bass pulse and a pentatonic arpeggio, on by default. The re-rendered track is the game's own synth. |
| Questionnaire counts | 14 achievements, 6 arrow styles, 6 translations, 5 tabs, 2,000 levels in 100 gardens plus Infinite Bloom (101): all match the code. |
| Journals | Entries in both repos; the notes entry has no paths or ids. |

## Must fix before Ajay's go

1. **The `04-home` caption is wrong for 1.0.1.** "Five gardens, then Infinite Bloom" describes the October build.
   1.0.1 has 2,000 levels in 100 gardens of 20, then Infinite Bloom from level 2,001 (`Gardens.kt`:
   `CAMPAIGN_LEVELS = 2000`; the Infinite garden starts at `CAMPAIGN_LEVELS + 1`). The spec copied the phone caption:
   Claude's mistake, now corrected in S0 section 3.1. New caption for `04-home` in both tablet sets:
   **"2,000 levels, then Infinite Bloom"**. The sub-caption stays.
2. **The video's right panel says "Five botanical gardens and Infinite Bloom after Stage 100."** Same error, and the
   spec did not ask for that line. Change it to "2,000 levels, then Infinite Bloom." or drop it, re-export, and
   refresh `video-frames.png`.
3. **The 7-inch `04-home` looks broken.** The stat tiles are cut off, and "How to play" shows under the bottom
   navigation bar. Take another real Home moment where no text sits under the bar, for example scrolled so a gap
   between cards sits there. If none is clean, upload the 7-inch set with three images (section 11).

## Defaults: do these unless Ajay says no (he sees them on the contact sheet before his go)

4. **Phone `06-home` has the same wrong caption.** Give it the same text and re-render the phone set: only
   `06-home.png` may change; show that the other five are byte-identical. Upload phone and tablets in one run with
   `--only=phoneScreenshots,sevenInchScreenshots,tenInchScreenshots`. The icon and the feature graphic stay out.
5. **The en-US full description has the same claim:** "🌿 A journey through gardens: Meadow, Orchard, Lagoon, Dusk
   and Aurora, then Infinite Bloom". Change it in `store/listing_v1.json` to "🌿 2,000 levels through a journey of
   gardens: Meadow, Orchard, Lagoon, Dusk, Aurora and more, then Infinite Bloom". en-US only; the other languages
   change with the 1.1.0 store refresh. Dry-run it with `tools/play-listings-set-multi.js` and paste the output.

## Small fixes

6. **Uploader: reject unknown flags.** Today a typo such as `--onIy=` or `--dryrun` is ignored, so a live run could
   reach the icon, the feature graphic and the phone set, or publish when a dry run was meant. Exit 2 on any flag that
   is not in the usage line, and add that case to the rejection tests.
7. **`store/video/README.md`:** 1.0.1's clear card says "Bloom cleared!" (`bloom_cleared`), not "Level 20
   Complete!". The spec says the YouTube video is **Public**, not Unlisted. Make both match.
8. **Questionnaire draft** (Ajay edits and submits; facts only):
   - "Testers confirmed core puzzle rules … without crashes": no source is recorded. Use only feedback actually
     received, or drop the line.
   - "Completed Play Store media upgrades": true only after the live upload and the video link. Until then, say they
     are being added.
   - "Prepared the … 1.1.0 upgrade … for immediate rollout": only the specs exist. Say "designed and specified; build
     started".
   - Check the tester count and the 14 days in Play Console before pasting.
9. **Optional polish:** add `text-wrap: balance` to the caption title so a two-line caption breaks evenly ("2,000
   levels, then / Infinite Bloom") instead of leaving "Bloom" alone. One-line captions do not change; prove it with
   the byte check in item 4.

## Not verified by Claude

- The MP4 itself: there is no ffmpeg on this machine, and the master is outside git. Ajay watches it once before
  uploading: it starts mid-solve, has no "free", the clear card says "Bloom cleared!", and the panel line is fixed.

## Resubmit

Push the fixes to the release branch with new contact sheets (plus `contact-phone.png` if item 4 runs), then tell
Claude: "S0 fixes ready for Claude's review". After Claude's check, Ajay says go. Then the live upload,
`upload-list-after.txt` (phone 6, 7-inch 4 or 3, 10-inch 4), the video link on the listing, and S0 is done. S1 starts
after that.
