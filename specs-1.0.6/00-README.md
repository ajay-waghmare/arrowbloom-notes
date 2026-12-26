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
- **Only what the audit names.** No new feature, setting, limit or cap. The one addition is the feedback row, and it
  is a decision for Ajay.
- **Self-check:** each spec ends with checks A1 to A13 of [`../specs-1.1.0/SELF-CHECK.md`](../specs-1.1.0/SELF-CHECK.md),
  with the branch changed and A9 (ads) not applicable. The result goes to `reviews/<spec>-self-check.md` here and the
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
- A script then compared every "Today in the code" row with the files: **189 of 189 quoted lines match** (S9 against its
  own branch).
- **Not done:** nothing was built or run. Layout sizes at 360 × 640 dp, large text and other languages are estimates
  from the code; the section 9 proofs of each spec are where they get checked. Mock-ups for the new states (the repair
  button, the low-progress fail sheet, the Restart question, the Daily-open card) follow from Claude; each spec's
  section 3 is exact enough to build from until then.
