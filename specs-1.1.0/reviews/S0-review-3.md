# S0 review 3: passed, ready for Ajay's go (Claude, 6 Dec 2026)

Reviewed: `d0a90f1` on `release/2026-10-20-line-arrows` (Gemini's fix for item 10 of [review 2](S0-review-2.md), on
top of `ec400a9`).

**Verdict:** passed. Phone `01-board` and `06-home` now show 1.0.1, everything else is unchanged, and the dry run is
clean. Ajay can say go for the one live run below.

## What Claude checked independently

| Check | Result |
|---|---|
| Scope | 7 files, all under `store/` and `evidence/`. Nothing under `app/` or `tools/`, no Gradle file, no manifest (AB-001 holds) |
| Repro | Claude re-rendered all 14 upload images from the committed sources at `d0a90f1`. Each is byte-identical to the committed one |
| Only 01 and 06 changed | Against `ec400a9`, phone `02-hint`, `03-shapes`, `04-hearts` and `05-daily` re-render byte-identical and their sources are unchanged. The 7-inch and 10-inch sets are untouched |
| Phone profile | All six phone sources are 1080 × 2400, as in October |
| `01-board` | "Level 41 · Lagoon · 1/20", mid-solve: 13 arrows left, three hearts, "Combo ×3", "Hard". True for 1.0.1: Lagoon is the third garden (levels 41–60), and 1.0.1 rates a board by its solve depth (7 to 9 rounds is Hard), not by its level number |
| `06-home` | The 1.0.1 five-tab Home: the logo and hero board, the "Journey · Tier 1" Lagoon card (Level 41, 0/100★), the Lucky Bloom Chest ("Next chest in 60m"), "Daily Bloom #48" with five stars (right for 6 Dec: Daily #1 was 20 Oct), and Home · Gardens · Calendar · Quests · Shop. No text under the bottom bar |
| Build | The pixels cannot name the build, and they do not need to: on these two screens the 1.0.1 and 1.1 code draw the same thing. The Home code differs only when the Lucky chest can be claimed, and the game screen code is identical. Both images show exactly what 1.0.1 shows |
| Captions | Unchanged ("Tap. Slide. Bloom." and "2,000 levels, then Infinite Bloom"). `06` no longer contradicts its caption |
| `contact-phone.png` | Rebuilt, and shows the six current images |
| Dry run | Phone 6/6, 7-inch 4/4 and 10-inch 4/4 uploaded with HTTP 200 and read back. The edit was discarded (HTTP 204), and nothing was published |

## Notes (no action for 1.0.1)

- **The status bars differ.** `01` and `06` show "7:34" with mobile-signal icons; `02` to `05` show "12:12" with Wi-Fi.
  It shows only when the six sit side by side. For the 1.1.0 store refresh, capture every screenshot in Android's
  System UI demo mode (one fixed clock, full bars, no notification icons), so the whole set matches.
- **The edges of Home's three stat cards** show in the gesture area under the bottom bar (no text). That is how 1.0.1
  draws Home at this scroll position; S8's insets pass fixes it in 1.1.0.
- **Still for Ajay before the go** (from review 2): watch the MP4 once (it starts mid-solve, has no "free", the clear
  card says "Bloom cleared!", and the panel line is fixed), and check the questionnaire's tester count, "14
  achievements" and "6 arrow styles".
- The S0 spec's "Done when" now expects 6 + 4 + 4 on the listing: reviews 1 and 2 changed the phone set too.

## Then: Ajay's go for one live run

Gemini runs it once, after Ajay says go (S0, build step 5):

1. Images: `--only=phoneScreenshots,sevenInchScreenshots,tenInchScreenshots`.
2. The en-US listing update.
3. `--list`, saved as `upload-list-after.txt` (phone 6, 7-inch 4, 10-inch 4).
4. The video link on the listing.

Gemini commits the output to `evidence/1.0.1/S0/` and tells Ajay. S0 is then done, and S1 starts on
`feat/v1.1-engagement-upgrade` (direction A: `S1-design-system-a-and-comfort.md`).
