# S0 review 2: one more fix, then Ajay's go (Claude, 6 Dec 2026)

Reviewed: `ec400a9` on `release/2026-10-20-line-arrows` (Gemini's fixes for [review 1](S0-review-1.md), on top of
`9b7097c`).

**Verdict:** items 1 to 9 are done, and Claude checked each one. Claude also found one new must-fix (item 10), which
review 1 missed: phone `01-board` and `06-home` still show the October build. Re-capture those two, then Ajay says go
for one live run.

## What Claude checked independently

| # | Check | Result |
|---|---|---|
| Scope | Files changed | 16, all under `tools/`, `store/` and `evidence/`. Nothing under `app/`, no Gradle file, no manifest (AB-001 holds) |
| Repro | Re-render from the committed sources at `ec400a9` | All 14 upload images are byte-identical to the committed ones |
| 1 | Tablet `04-home` caption | "2,000 levels, then Infinite Bloom" in both tablet sets |
| 2 | Video panel | `video-frames.png` reads "2,000 levels across 100 gardens, then Infinite Bloom." (true: 100 gardens of 20) |
| 3 | 7-inch `04-home` | Re-captured after the Daily and scrolled 125 px. The logo, Lagoon card, chest, Daily card ("Perfect clear") and stat tiles are whole, with no text under the bottom bar |
| 4 | Phone `06-home` caption | Changed. Phone `01` to `05` are byte-identical under both the old and the new script; only `06-home` differs |
| 5 | en-US description | The garden line matches word for word. Dry run: title 30/30, short 79/80, full 1495/4000, read-back identical, edit discarded |
| 5+ | en-US short description | Synced to the live text that the Play API published on 25 Nov ("Tap arrows to clear the path…", which removed the "free" warning). Without the sync, this update would have put "set them free" back. Good catch |
| 6 | Uploader flags | 9 of 9 cases exit 2 before any key read: `--onIy=`, `--dryrun`, `--dry-run=true`, bare `--root`, bare `--only`, empty `--only=`, `--ONLY=`, an extra positional argument, no arguments. Image sets: 0 images, 900×1440, aspect 2.22 and 9 images each exit 3; `--only=bogus` exits 2 |
| 7 | Video README | Public, and "Bloom cleared!" (`bloom_cleared`) |
| 8 | Questionnaire draft | The three claims are fixed, and the tester count and the 14 days are marked for Ajay to check. "6 localized languages" is right: de, es, ja, ko, pt-BR and tr, plus English |
| 9 | `text-wrap: balance` | Two-line captions break evenly ("2,000 levels, then / Infinite Bloom"). One-line captions are unchanged (byte check in item 4) |

## Must fix before Ajay's go

10. **Phone `01-board` and `06-home` show build 1.0.0.** The phone sources were captured on 20 Oct (`365d71a`, versionCode 4),
    and both screens read "Infinite Bloom · Level 101". In 1.0.1 (`Gardens.kt`: `CAMPAIGN_LEVELS = 2000`), Level 101 is
    in garden 6 (`buildExtendedGarden`), Infinite Bloom starts at level 2,001, and Home is the five-tab hub (journey
    card, Lucky Bloom Chest, Daily card, stats). The new caption "2,000 levels, then Infinite Bloom" now sits right
    above a screen that contradicts it. Review 1 asked for that caption without checking the screen under it; that
    was Claude's miss.
    - `01-board`: re-capture mid-solve on a 1.0.1 level, on a busy Normal or Hard board as today. If the screen says
      Infinite Bloom, the level must be 2,001 or higher.
    - `06-home`: re-capture the 1.0.1 Home, with no text under the bottom bar (the same fix as the 7-inch).
    - Use the 1.0.1 debug build of this branch on the phone profile from October, so the frame matches. Keep all
      captions.
    - Re-render the phone set. Only `01-board` and `06-home` may change; show that `02` to `05` are byte-identical.
      Make a new `contact-phone.png`.
    - Run the combined dry run again (`--only=phoneScreenshots,sevenInchScreenshots,tenInchScreenshots`) and update
      `upload-dry-run.txt`.
    - Scope stays the same: `tools/`, `store/` and `evidence/` only.

`02` to `05` stay as they are. Their levels and gardens (Aurora 81, Meadow 20, Meadow 2, Daily) are the same in 1.0.1.

## Notes (no action)

- The 10-inch `04-home` source was captured before the script's new order. It shows "Play today's Bloom", while
  `03-daily` shows the day as done. This is harmless; the next run of the script captures in the new order.
- Not checked by Claude:
  - the MP4 itself (there is no ffmpeg here, and the master is outside git). Ajay watches it once before uploading:
    it starts mid-solve, has no "free", the clear card says "Bloom cleared!", and the panel line is fixed.
  - the questionnaire's "14 achievements" and "6 arrow styles". Ajay checks them along with the tester count.

## Then

Gemini pushes and tells Ajay: "S0 phone fix ready for Claude's review". Claude checks the contact sheet and the byte
check, which takes about 10 minutes. After that, Ajay says go for one live run:

1. Images: `--only=phoneScreenshots,sevenInchScreenshots,tenInchScreenshots`.
2. The en-US listing update.
3. `upload-list-after.txt` (phone 6, 7-inch 4, 10-inch 4).
4. The video link on the listing.

S0 is then done, and S1 starts on `feat/v1.1-engagement-upgrade`.
