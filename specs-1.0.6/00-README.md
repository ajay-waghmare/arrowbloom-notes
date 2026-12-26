# Arrow Bloom 1.0.6: build orders for Gemini (the testers' update)

Five work orders that fix what the experience audit of 26 Dec 2026 found
([`../audit-2026-12-26/README.md`](../audit-2026-12-26/README.md)), plus one for the public build:
[`../specs-1.1.0/S9-port-and-prove-the-public-build.md`](../specs-1.1.0/S9-port-and-prove-the-public-build.md).
Gemini writes all app code, tests and evidence. Claude wrote these and never edits the app. Ajay approves, uploads and releases.

## Approval

- **Ajay, 26 Dec 2026:** "Go ahead with the Arrow Bloom build orders."
- **Ajay, 26 Dec 2026, about 15:25 IST:** "Go with all the defaults." All twelve defaults in "Decisions" below are
  approved as written, the first-release countries (India, New Zealand, Ireland) among them. Gemini builds them; no
  further go is needed to start.
- **Still needs Ajay:** one thing only, the feedback address for decision 4. He gives it to Gemini directly; it is
  never written in these notes. Until then the "Send feedback" row stays hidden (the address is blank), and nothing
  else waits on it.

## Why now

Google turned down the first production application on 12 Dec ("requires more testing"), and Play shows no written
tester feedback. The plan ([blockbloom-notes January plan](https://github.com/ajay-waghmare/blockbloom-notes/blob/journal/01-blockbloom/revenue-plan-2027-01/README.md)):
testers get 1.0.6 by **Fri 1 Jan**, use it for a week, and Ajay files the second application on **Thu 7 Jan**.
Block Bloom 1.22.0 has Gemini's first call until Wed 30 Dec, so 1.0.6 is built 30 Dec–1 Jan.

## The work orders

| Spec | What changes for the player | Size |
|---|---|---|
| [U1](U1-one-saved-run-per-mode.md) | A half-finished level and a half-finished Daily Bloom are both kept, and every button opens the board its label names. | M |
| [U2](U2-streak-repair-you-can-trust.md) | After a missed day the main button says "Repair streak" and really repairs it, even after a restart or a closed app; today's board asks before it starts a new streak. | M |
| [U3](U3-celebration.md) | After a win no hidden button can be pressed and nothing is cut off on a small phone; the player is told when Daily Bloom opens and to come back tomorrow. | M |
| [U4](U4-fail-sheet-hearts-hints-restart.md) | Losing is honest and only offers what the player can take; three hearts, one hint number, no double charge for a hint, and a question before a board is wiped. | M |
| [U5](U5-gentle-levels-honest-counts-small-fixes.md) | Levels 2 and 3 become gentle, replays stop inflating coins and counts, testers can send feedback in one tap, and four small glitches are fixed. | M |
| [S9](../specs-1.1.0/S9-port-and-prove-the-public-build.md) | The public 1.1.0 gets everything the testers got, the five 10 Dec commits it is missing (the Shop crash fix among them), the events needed to judge levels, and a readiness checklist. | M |

## Pictures

- 22 pictures show the new states: `img/<name>.png`, with a gallery in [`img/README.md`](img/README.md). Each spec
  links its own pictures under the design subsection they belong to.
- **Where a picture and section 3 of a spec differ, section 3 wins.**
- The numbers in the pictures are examples, mostly one player (Daily Bloom #48, an 11-day streak, Level 47, 1,240 coins,
  7 saved hints); the Level 2, Level 3 and replay pictures show other values. The app shows the player's own data.
- Flowers grow on the board's rim, as in the app since 10 Dec 2026. In-cell blooms in the older 1.1.0 pictures are
  out of date; do not bring them back.

## Build order and the cut-off

One branch, `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (`f9e59dd`). One self-contained commit per spec,
so S9 can port them one by one.

1. **U1**, starting with its step 0 (the branch, `versionCode = 10`, `versionName = "1.0.6"` in a commit of its own).
2. **U2.**
3. **U3.**
4. **The feedback row from U5** (its section 3.7, build steps 11 and 12, its two strings, its test and its proof) as a
   small commit of its own, so testers have it in 1.0.6 even if the rest of U5 is late. It needs the address from Ajay;
   the row stays hidden while the address is blank.
5. **U4.**
6. **The rest of U5.**

**Cut-off:** whatever is built and has passed its self-check by **Fri 1 Jan** ships as 1.0.6. U1 to U3 are the
must-haves. Anything later goes into 1.1.0 through S9; there is no 1.0.7 unless Ajay asks. Each spec builds and ships
without the later ones.

## Rules

- **Offline build (AB-001):** no new dependency, no new permission, no SDK. The manifest keeps only VIBRATE. No
  build with SDKs goes to any Play track before Google grants production access and the declarations are updated.
- **Only what the audit names.** No new feature, setting, limit or cap. The one addition is the feedback row, which
  Ajay approved on 26 Dec (decision 3 below).
- **Self-check:** each spec ends with checks A1 to A13 of [`../specs-1.1.0/SELF-CHECK.md`](../specs-1.1.0/SELF-CHECK.md),
  with the branch changed and A9 (ads) not applicable. A5 means: compare the screenshots with section 3 and with the
  pictures; section 3 wins. The result goes to `reviews/<spec>-self-check.md` here and the
  evidence to `evidence/1.0.6/<spec>/` in the app repo. `tools/check-spec-strings.js` only reads S1–S8 file names, so
  section 6 of these specs is compared by hand.
- **When truly blocked**, write the question in [`../10-questions-for-gemini.md`](../10-questions-for-gemini.md).
- Then tell Ajay "Un done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.

## Decisions (all twelve approved by Ajay on 26 Dec 2026: "Go with all the defaults")

Each row is now the decision. A change to any of them needs Ajay's word, recorded here with its date.

| # | Spec | Question | Decision (approved 26 Dec) |
|---|---|---|---|
| 1 | U5 | Levels 2 and 3 get new, easier boards. This changes boards that a test pins, and a tester who is midway through one of those two boards starts it again. | **Yes.** |
| 2 | U5 | Praise lines per board. The approved sound spec says 3; 5 lets a slow, careful player hear every tier. | **Raise to 5.** |
| 3 | U5 | A "Send feedback" row in Settings that opens the phone's email app. | **Add it.** |
| 4 | U5 | Which address the feedback goes to. | **The developer contact address on the Play listing.** Ajay confirms it and gives it to Gemini; it is not written in these notes. |
| 5 | U5 | What a replay pays. | **Only the coin difference for new stars.** |
| 6 | U4 | Revive when nothing was cleared. | **Hidden, because Retry gives three hearts free.** |
| 7 | U4 | Words under the three dock icons, which the approved design does not have. | **Only with Larger text or a font scale of 1.3 and up.** |
| 8 | U3 | The Daily celebration's main button. | **Keep Share and add the line "Done today. See you tomorrow!".** |
| 9 | S9 | Play cannot stage an app's first production release. | **Release 1.1.0 itself first, in three countries (India, New Zealand, Ireland), then add the rest after two to three clean days.** |
| 10 | S9 | When the consent form shows, and an "Ad choices" row in Settings. | **On Home after 3 cleared boards or on the first ad tap, never on first launch; build the row.** |
| 11 | S9 | "Remove Ads" would remove only interstitials, which are off. | **Do not create that product for 1.1.0.** |
| 12 | S9 | A coin or hint pack bought outside the game's own flow is consumed but not granted (found while reading the billing code; not an audit finding). | **Do not activate the three packs until a fix is agreed.** So 1.1.0 launches with rewarded video only. |

## How these were checked

- Six writers each wrote one spec from the code at `f9e59dd` (S9: from `feat/v1.1-engagement-upgrade`).
- Three reviewers checked every spec against the code and against the other specs. All six were "safe after fixes":
  6 must-fix and 16 should-fix items, each with replacement wording. Six editors applied them and re-read the code.
- A script then compared every "Today in the code" row with the files: **223 of 223 quoted lines match** (S9 against its
  own branch; counted again after the changes listed below).
- **Not done:** the app was not built or run (only its level generator was, for the two boards of
  U5 3.1). Layout sizes at 360 × 640 dp, large text and other languages are estimates
  from the code; the section 9 proofs of each spec are where they get checked. The pictures of the new states
  (see "Pictures" above) are drawings, not screenshots of a build: they do not prove a layout.

## Changes after the pictures (26 Dec 2026)

Drawing the new states showed gaps in the specs. Claude settled them the same day, and each is written into its spec.
They are layout and wording details; none changes the twelve decisions above. Ajay can overrule any of them.
Rows marked *Confirmed* were filled in by the editors and confirmed by Claude after the review of the pictures.

| Spec, section | What was settled |
|---|---|
| All | Pictures are linked, and section 3 wins over a picture. |
| U2 3.2 | The streak pill at the top of Home stays hidden while a repair is open, as today. |
| U2 3.2 | "Repair streak" on the Daily card may take two lines. |
| U2 3.2 | "Play today instead" on the Daily card wraps to as many lines as it needs and is never cut. |
| U2 3.3 | "Repair streak" and "Play today instead" on the Calendar sit together as one block, with no extra gap. |
| U2 3.3 | Example added: a kept streak of 11 shows "Next milestone: 30 days". |
| U2 3.3 | The last week and the legend may need a scroll; the 48 dp day cells do not shrink. |
| U2 2 (Out) | The dashed repair day gets no legend entry and keeps its screen-reader text in 1.0.6. |
| U2 3.4 | The title and body of the "Start a new streak?" question are centred. |
| U2 3.4 | Its card keeps 20 dp free at each side and is at most 480 dp wide, so the platform's own dialog width does not decide it. *Confirmed.* |
| U2 3.5 | The chevron of the white pill stays before the text, as in 1.0.5. |
| U3 3 | The cleared board keeps its rim flowers. |
| U3 3.1, 3.3 | The chevron and the flame of the white pills stay before the text, in the pill's own colour. |
| U3 3.2 | The visible gap between card and footer is 4 dp larger when the card fills the space, because of the card's shadow. |
| U3 3.2 | The outer padding is measured from the safe area, as today, not from the screen's edge. *Confirmed.* |
| U3 3.2 | The next-milestone text may be up to 170 dp wide, so the English text stays on one line; with large text (font scale 1.3 and up) it goes under the streak line, without that limit. *Confirmed.* |
| U3 3.2 | The petals behind the word art take no height, at every screen size. The stars sit just under the word art, as in the approved S7 design, and the cleared board gets the room: about 135 dp on a 360 × 640 dp phone, where it would otherwise often not be shown. |
| U3 3.3 | The gaps inside the "Daily Bloom is open" block are given. |
| U3 11 | After U5, only a first clear can unlock the Daily Bloom. |
| U3 5 (step 4) and U5 5 (step 6) | A card without the coin row counts 28 dp as its fixed part, not 38 dp. |
| U4 3.1 | Fail sheet: 44 dp of space at the top in every band, and the middle of the word art on the sheet's top edge at every size. |
| U4 3.1 | Fail sheet: a single filled revive button has an 18 sp label; every other revive button has 14 sp, also two stacked ones (1.1.0). *Confirmed.* |
| U4 3.1 | Fail sheet: the coin in a revive button is 17 dp, 8 dp from the label when filled and 5 dp when outlined. *Confirmed.* |
| U4 3.1 | Fail sheet: "Keep your progress with a revive" shows only when the board was nearly done. |
| U4 3.1 | Fail sheet: the coin balance is written as on Home ("1,240"). |
| U4 3.3 | The "3 free" tag has a 2 dp white ring, and it is not drawn while the fail sheet or the Restart question is up. |
| U4 3.5 | The Restart question's title uses the system font, 20 sp Black; its body may take one or two lines at the sheet's full width. *Confirmed.* |
| U4 3.6 | With words, the three dock buttons sit in equal columns (104 dp each on a phone), and the word is 12 dp under the circle. |
| U4 3.7 | The hint offer's title stays 22 sp, as in the code. *Confirmed.* |
| U4 3.7 | With no coin or ad button, "Not now" sits 18 dp under the text. |
| U4 11 | Corrected: a new player sees "2" on the bulb, not "0". |
| U5 3.1 | The boards of Levels 2 and 3 are given arrow by arrow, from a run of the app's own generator. A test checks them; a difference is reported, not tuned away. |
| U5 3.3 | The Settings section is called "Help and more" (it said "Help & more"). |
| S9 3.1 | A line points to the pictures of the 1.0.6 states. |
| S9 5 (step B.8) | The fail sheet with the ad revive button fits 360 × 640 dp at normal text size; with Larger text it may scroll. *Confirmed.* |
