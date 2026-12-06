# S7 · WP-5: the celebration, the fail sheet and the hint offer

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A. Pages 9–10 (F3, F4), 11
>   (F6), 19 (clear, fail, garden complete) and 26 (build changes). Screens: `img/outcome.png`, `img/firstWin.png`,
>   `img/fail.png`, `img/gardenDone.png`.
> - **Changed 6 Dec (evening):** redrawn for direction A: the clear is one centred column with a single white card (the
>   cleared board in flowers, coins, New best, the chest bar); 2× coins, Replay and Home sit under the Next pill.
> - **Decisions:** D6 (mercy hint), D7 (2× coins becomes a small chip; no ad buttons before Level 3; never the biggest
>   button).
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S6.
> - **Size:** L.

## 1. Why

The moment after a board decides whether the player taps "Next". Today the outcome is a white card on top of the board:
stars pop, then "Watch Ad · 2× Coins" sits above "Next level" at the same size (F4: "swap them"). A fail says "Out of
hearts" and offers an ad as the primary button. Nothing marks a finished garden.

The approved design turns the clear into a full-screen moment in the garden's colour: word art, five stars landing one
by one on rising chimes, one white card holding the cleared board in flowers, the coins counting up and the chest bar,
and one big "Next" button. A fail becomes "So close!" with the progress kept in view and a kind way back. Flows: F3 (last heart, fail
twice), F4 (outcome and next), F6 (garden complete), F5 (the Daily clear). Section E WP-5.

## 2. Scope

**In**
- The celebration screen and its choreography, with four variants: level, first win, Daily, garden complete.
- The fail sheet ("So close!") with revive, retry, home and the mercy hint.
- The hint offer when the player is out of hints.
- The move to the next board; what happens when a celebration closes (review prompt, notification ask).

**Out**
- Which praise line and voice play: S2 (`outcome.praiseText`, `praiseVoiceAtMs`, `failPraise`).
- The board clear cascade before the celebration: S3.
- The game screen under the sheet: S5. The review and permission rules: S6.

**Files you own**
- `ui/screens/Dialogs.kt`. Split it into `ui/overlays/Celebration.kt`, `ui/overlays/GardenComplete.kt`,
  `ui/overlays/FailSheet.kt` and `ui/overlays/HintOffer.kt`. `HowToPlayDialog` stays (restyle with `BloomCard`).

**Files you touch**
- `ui/GameViewModel.kt`: `Outcome` fields, the mercy hint, the garden-complete check, closing actions.
- `data/Prefs.kt`, `analytics/Analytics.kt`, `res/values*/strings.xml`.

**From earlier specs**
- S1: `CelebrationBackground`, `PetalSprinkle`, `WordArt` (`WordArtRim`), `StarArc`, `ChestIcon`, `WhitePill`,
  `OutlineOnColour`, `TextAction`, `SoftPill`, `GhostButton`, `BloomProgressBar`, `ProgressRing`, `NunitoBlack`,
  `LocalGardenTheme` (`celebrationTop`, `celebrationDeep`).
- S2: `starChime(i)`, `coinTick()`, `coinClink()`, `bloomMotif()`, `flameWhoosh()`, `fanfare()`, `failNotes()`,
  `chestPop()`, the praise lines and `VoicePlayer`.
- S3: `ClearedGardenBoard`. S4: `state.reveal.adOffers`. S5: `heartGlow`, the global toast.
- S6: `vm.onDailyCelebrationClosed()`, `ReviewRules`.

## 3. The design

### 3.1 The celebration (`img/outcome.png`, 360 × 780 dp reference)

A full-screen layer over the game screen (not a new `Screen`). Background: vertical gradient `celebrationTop` (0%) →
accent (40%) → `celebrationDeep` (100%), with `CelebrationBackground(center = (180, 330))`. White text with a soft
shadow (0, 1, 2 dp, `#051428` at 35%). Status bar icons turn light while it shows.

Everything sits in one centred column: 14 dp side margins, from 44 dp below the top of the screen to 28 dp above the
navigation inset. From top to bottom:

| Element | Gap above | Spec |
|---|---|---|
| Chip | top of the column | `.chip3`: 32 dp high, 16 dp radius, `#081C5C` at 20%, 1 dp white 28% border; text only: `cel_chip_level` "Lagoon · Level 47" (14 sp Bold). Daily: `daily_number`. |
| Word art | 4 dp | `WordArt(outcome.praiseText, maxSize = 58.dp)` with S1's defaults (orange fill, `WordArtRim`). "Fabulous!" → 55 dp. |
| Stars | −14 dp (tucked under the word art) | `StarArc(filled = stars, landed = n, scale = 0.8f)`: 27, 34, 40, 34, 27 dp. |
| Check line | 10 dp | 16 sp SemiBold: up to two checks, in this order, joined by " · ": `check_first_bloom` "First bloom" (first clear ever), `no_hearts_lost` "No hearts lost" (existing key), `check_no_hints` "No hints". Each check stays its own string, so no language needs grammar between them. No check: no line, and the card moves up. |
| White card | 12 dp | Full column width, 26 dp radius, white, padding 12 / 16 / 16 dp, shadow 16 dp `#081C3C` at 30%. Inside, top to bottom: **(1)** `ClearedGardenBoard(board, bloomRadius = 0.36f)` (S3: the flat `#F1F4FB` panel), centred, with the cell `min(36 dp, 276 dp / cols, 236 dp / rows)`, so the panel fits a 300 × 260 dp box (a 7 × 9 board: cell 26 dp, panel 206 × 258 dp); **(2)** 10 dp lower, a centred row with 10 dp gaps: coin icon 30 dp, the amount `+54` (`NunitoBlack` 30 sp, `#8A5A00`) and, when `isNewBest`, the `new_best` pill (28 dp high, 14 dp radius, `#E3F4E8`, a check icon 14 dp and the text in `#237A4B`, 13 sp ExtraBold); **(3)** 10 dp lower, a row with 8 dp gaps: `ChestIcon(22.dp)`, `chest_to_garden` "1★ to the Lagoon chest" (14 sp Bold, Ink, takes the free width) and "29/30★" (14 sp Bold, `TextSecondary`); **(4)** 8 dp lower, `BloomProgressBar` in the accent. |
| Next | pinned to the bottom of the column | `WhitePill`, full column width: 56 dp, 28 dp radius, accent text 19 sp ExtraBold, chevron 22 dp, shadow 22 dp `#081C3C` at 30%. Text: `next_level` (exists); first win: `level_n` "Level 2". |
| Bottom row | 12 dp | 46 dp high, centred, 18 dp gaps: the 2× chip (3.2) when it shows, then two `TextAction`s, `replay` and `nav_home` (white 16 sp Bold, icons 18 dp, 48 dp touch targets). |

On phones taller or shorter than 780 dp, keep the order and the gaps, and keep Next and the bottom row pinned to the
bottom of the column. The free space sits between the white card and Next; when there is none, the cleared board in
the card shrinks to fit.

**Choreography** (a tap anywhere outside the buttons jumps to the end; the buttons work from the first frame):

| Time (ms) | What |
|---|---|
| 0 | The background fades in over 250 ms; the petals burst (`CelebrationBackground`). |
| 150 | The chip drops in (8 dp, fade). |
| 200 | The word art springs in (scale 0.6 → 1, `bloomSpring()`), with `PetalSprinkle`. The voice starts at `praiseVoiceAtMs` (S2). |
| 450, then every 120 | Each filled star lands (scale 1.4 → 1, fade in) with `starChime(i)` and a haptic tick. Empty stars are there from the start at 35% white. |
| after the last star + 100 | The check line fades in; the white card rises 16 dp with a fade (300 ms). |
| + 200 | The amount counts up from 0 over 600 ms (`coinTick()` at most 12 times, then `coinClink()`); the chest bar fills from the old to the new stars (500 ms). |
| + 300 | The Next pill and the bottom row fade in. |

Reduce motion: everything appears at once after a 150 ms fade; one chime; the amount shows its final value.

### 3.2 The 2× coins chip (D7, F4)

- Shown only when `reveal.adOffers` (Level 3 and up), ads are on, a rewarded ad is ready (or loading), the coins earned
  are above 0 and not yet doubled.
- `OutlineOnColour` (S1), first in the bottom row under Next: 44 dp high with a 48 dp touch target, 22 dp radius, 2 dp
  white 85% border, no fill, white 16 sp Bold, an ad icon 18 dp, `x2_coins_chip` "2× coins". It is never as big as the
  Next pill.
- Tap: `vm.watchAdToDoubleWinCoins()` (unchanged). On success the amount in the white card counts up again to the
  doubled value and the chip fades out; Replay and Home stay centred. This replaces the full-width button above Next
  (`Dialogs.kt:160`).

### 3.3 Variants

**First win** (`img/firstWin.png`): the first clear ever (S2 `firstClearEver`). Word art "You did it!", chip "Meadow ·
Level 1", checks "First bloom" · "No hints", no "New best", no 2× chip, chest row "10★ to the Meadow chest" 5/15, Next
"Level 2".

**Daily clear:** chip `daily_number`; word art "Brilliant!" (S2) with `bloomMotif()`; the chest row of the white card
shows a flame (22 dp) with `streak_days` (plurals) and `streak_next_milestone` (S6) instead of the chest. At a milestone (7,
30, 100) the flame does one whoosh (`flameWhoosh()`, scale 1 → 1.3 → 1) and the line reads `streak_milestone` "%1$d
days! A new milestone." The Next pill becomes `share` with a share icon (shares `outcome.shareText`, S6 format); the
bottom row's `TextAction`s are `nav_calendar` and `nav_home`. When the shield was used, keep today's `shield_used` line under the checks.
On close, call `vm.onDailyCelebrationClosed()` (S6's permission ask).

**Repair clear** (S6): as Daily, with the word art "Streak saved!" (`praise_streak_saved`, word art, not translated)
and no share. `finishBoard` sets this `praiseText` itself and plays no voice; S2's `PraiseDirector` is not asked for a
repair clear.

**Garden complete** (`img/gardenDone.png`): replaces the level celebration when the cleared level is the last of its
garden and the garden was not complete before (`highestCleared` crosses `garden.lastLevel`).

| Element | Top (dp) | Spec |
|---|---|---|
| Chip | 46 | `.chip3` as in 3.1, with a white `MiniFlower(16.dp)` (gold core) before `garden_label` (S4) "Garden %1$d · %2$s" |
| Word art | 78 | "Full bloom!" (S2), size 52, with S1's defaults (orange fill, `WordArtRim`) |
| Line | 160 | `garden_complete_line` "%1$d of %2$d levels · %3$d/%4$d★" (16 sp SemiBold) |
| Garden bed | 196 | A white card (24 dp radius, 8 dp padding, shadow 40 dp `#081C3C` at 40%) with a 5 × 4 bed of 20 flowers (cell 46 dp), one per level, on the garden tint: stem `Stem` (3.4 dp), one `Leaf` per flower, the flower radius 14 dp × (0.6 + 0.08 × stars) in three pinks (`#FF8FB1`, `#FF6E9D`, `#FFB3CA`) with gold cores. |
| Chest card | 410 | A white card (12 dp side margins, 22 dp radius, padding 6 / 14 / 12 dp, no border, shadow 14 dp `#081C3C` at 25%) with `ChestIcon(42.dp, open = true)`, `chest_opened` "%1$d★ chest opened" and `reward_coins_hints` "+%1$d coins · +%2$d hints" (`NunitoBlack` 22 sp), both in `#8A5A00` with no text shadow. Every chest of this garden that is claimable now is claimed here (`vm.claimStarChest` for each, one summed line, `chestPop()`); the card names the highest one. No claimable chest: no card. |
| Next garden | 498 | White card (22 dp radius, 12 dp margins): an 84 dp header in the **next** garden's tint (135° to its petal colour) with two deco flowers, `.k2` `next_garden` "Next garden" and the next garden's name (`NunitoBlack` 28 sp, its accent); below, `next_garden_line` "Levels %1$d–%2$d · new colours, new board shapes" (14 sp `TextSecondary`). |
| Next | 652 | `WhitePill` as in 3.1 (56 dp, 24 dp side margins) with `enter_garden` "Enter %1$s" in the next garden's accent; starts its first level. |
| Share · Home | 719 | Two `TextAction`s in two equal halves (white 16 sp Bold, icons 20 dp): `share` (a short English text: "🌸 I filled the %s garden in Arrow Bloom!" + the store link) and `nav_home`. |

Sound: `fanfare()` (S2; never blocks input). After level 2,000 (endless) there is no next garden: the card says
`garden_endless_next` "Endless garden: one more board, always." and Next reads `next_level`.

### 3.4 Leaving the celebration

- **Next:** the celebration slides down 24 dp and fades (280 ms) while the next board is already laid out underneath
  (S5: no screen change); the board scales 0.96 → 1 with a fade (220 ms). Reduce motion: a 150 ms fade.
- **Replay:** the same, with the same level.
- **Home:** S5's GAME → hub transition.
- **System back:** as today (`Dialogs.kt:113`): next level for levels, Home for the Daily.
- On every close, in this order: (1) S6's review rule (move today's call out of `finishBoard`, `GameViewModel.kt:693`,
  so the review sheet never covers the celebration); (2) for a Daily, `onDailyCelebrationClosed()`.

### 3.5 The fail sheet: "So close!" (`img/fail.png`, F3)

Over the game screen (S5's board and HUD stay visible, hearts all empty), a scrim (Ink at 50%) and a bottom-anchored
sheet: 16 dp side margins, 32 dp radius, padding 18 / 20 / 16 dp, top at 196 dp on the reference phone (on other
heights: anchored 24 dp above the navigation inset, content-sized). It springs up (`bloomSpring()`; Reduce motion:
fade). Sound: `failNotes()`; S2's soft "So close!" voice line.

| Part | Spec |
|---|---|
| Word art | `WordArt(failPraise ?: "So close!", maxSize = 50.dp)` with a pink fill (vertical `#FFD0DE` → `#E0457B`) and `WordArtRim` (S1); it overlaps the sheet's top edge by 54 dp. |
| Ring | `ProgressRing(cleared / total, size = 112.dp, label = "11/13")` in the accent. |
| Lines | `fail_cleared_of` "You cleared %1$d of %2$d arrows" (16 sp Bold); when a revive is possible, `fail_keep_progress` "Keep your progress with a revive" (14 sp `TextSecondary`). |
| Revive row | Two **equal** buttons, 56 dp, gap 10 dp: ad: ad icon + `revive_ad_short` "Revive +2" + a heart; coins: coin icon + `revive_coins_short` "%1$d · Revive" (150). The ad button shows only when `reveal.adOffers` and ads are on; then the coin button fills the row. The coin button is disabled with `revive_need_coins` "Need %1$d coins" when the player has too few. The row hides when `revivesUsed >= maxRevivesPerBoard()`. |
| Retry | `SoftPill` (accent at 8%, Ink text) `fail_retry` "Retry the board", full width. Free, as today (`vm.restart()`). |
| Home | `GhostButton` `nav_home`. |
| Footer | `revives_left` "Revives left on this board: %1$d" (12 sp), only while revives remain. |

After a revive: the sheet slides away, the hearts come back with S5's gold glow (`heartGlow`), and today's
`revived_toast` shows.

### 3.6 The mercy hint (D6, F3 "fail twice")

- Count fails per board in prefs: `fail_key` ("L47", or "D" + the Daily date) and `fail_count`. A different key resets
  the count; a clear of that key resets it.
- When a board starts with `fail_count >= 2` for its key, set `mercyHintReady = true` for that run.
- While it is ready, the Hint button's badge reads `hint_free_badge` "Free" and its content description is
  `tip_mercy` "Your first hint here is free." Direction A shows no tip on the board (S5, 3.5).
- The first hint on that run is free: it uses neither a board hint nor the bank. It still counts as a hint for the stars
  (the "No hints" check and a 5★ clear stay honest). Log `mercy_hint_used`.
- Once per board start: a second retry after another fail gets a new free hint (the count is now 3 or more).

### 3.7 The hint offer (F3 "empty: ad (+2) or 80 coins (+1)")

Shown when the player taps Hint with no board hints and an empty bank (today's flow, `GameViewModel.kt:730`). A bottom
sheet like the fail sheet, without word art:
- bulb icon 40 dp in the accent; `need_hints_title` and `need_hints_body` (exist);
- two **equal** buttons: `watch_ad_hints` (only when `reveal.adOffers`) and `buy_hint_coins` (80 coins, exists);
  today the ad is the primary button (`Dialogs.kt:234`–`240`);
- a `GhostButton` `not_now` "Not now".

## 4. Today in the code (`85682bc`)

| What | Where | Line today |
|---|---|---|
| Back on the outcome | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:113` | `OverlayCard(onBack = { if (outcome.mode == RunMode.LEVEL) vm.nextLevel() else vm.goHome() }) {` |
| Stars today | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:128` | `PoppingStars(outcome.stars, reduceMotion)` |
| 2× as a full-width button above Next | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:160` | `SoftButton(stringResource(R.string.double_coins_ad, outcome.coinsEarned), enabled = !state.adBusy, onClick = { vm.watchAdToDoubleWinCoins() })` |
| Next level button | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:164` | `PrimaryButton(stringResource(R.string.next_level), container = accent, onClick = { vm.feedback.tap(); vm.nextLevel() })` |
| "Out of hearts" title | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:189` | `Text(stringResource(R.string.out_of_hearts), color = HeartRed, fontSize = 24.sp, fontWeight = FontWeight.Black, textAlign = TextAlign.Center)` |
| Revive with an ad as the primary | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:206` | `onClick = { vm.reviveWithAd() },` |
| Hint offer: ad primary | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:239` | `onClick = { vm.watchAdForHints() },` |
| Hint offer: coins | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/Dialogs.kt:242` | `SoftButton(stringResource(R.string.buy_hint_coins, Economy.HINT_COIN_COST), onClick = { vm.buyHintWithCoins() })` |
| Revive limit from Remote Config | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:556` | `if (e.revivesUsed < adsConfig.maxRevivesPerBoard()) {` |
| Revive adds hearts | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:610` | `if (!e.revive(GameEngine.REVIVE_HEARTS)) return` |
| Review asked inside `finishBoard` | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:693` | `maybeTriggerInAppReview(levelWon = true, level = level, perfectClear = stars == Scoring.MAX_STARS, dailyWon = mode == RunMode.DAILY)` |
| Doubling the coins | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:696` | `fun watchAdToDoubleWinCoins() {` |
| Out of hints opens the offer | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:730` | `_uiState.update { it.copy(showHintOfferDialog = true) }` |

## 5. Build steps

1. `Outcome` gets: `checks: List<CheckKind>`, `chestBefore: Int`, `chestAfter: Int`, `chestTarget: Int?`,
   `gardenComplete: GardenCompleteUi?`, `isRepair: Boolean`, `streakMilestone: Int?`. Fill them in `finishBoard`.
2. `Celebration.kt` with the layout and the choreography driven by one `Animatable` timeline; the skip-on-tap.
3. The 2× chip; remove the old button.
4. Variants: first win, Daily, repair, garden complete (`GardenComplete.kt`, with the auto-claim of chests).
5. Closing actions (3.4): move the review call; the Daily close hook.
6. `FailSheet.kt` and the mercy hint (3.6).
7. `HintOffer.kt`.
8. Strings, analytics, tests, proof.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `cel_chip_level` | %1$s · Level %2$d |
| `check_first_bloom` | First bloom |
| `check_no_hints` | No hints |
| `x2_coins_chip` | 2× coins |
| `chest_to_garden` | %1$d★ to the %2$s chest |
| `chest_ready_garden` | %1$s chest ready! |
| `streak_milestone` | %1$d days! A new milestone. |
| `garden_complete_line` | %1$d of %2$d levels · %3$d/%4$d★ |
| `chest_opened` | %1$d★ chest opened |
| `reward_coins_hints` | +%1$d coins · +%2$d hints |
| `next_garden` | Next garden |
| `next_garden_line` | Levels %1$d–%2$d · new colours, new board shapes |
| `enter_garden` | Enter %1$s |
| `garden_endless_next` | Endless garden: one more board, always. |
| `fail_cleared_of` | You cleared %1$d of %2$d arrows |
| `fail_keep_progress` | Keep your progress with a revive |
| `revive_ad_short` | Revive +2 |
| `revive_coins_short` | %1$d · Revive |
| `revive_need_coins` | Need %1$d coins |
| `fail_retry` | Retry the board |
| `revives_left` | Revives left on this board: %1$d |
| `hint_free_badge` | Free |
| `tip_mercy` | Your first hint here is free. |

Word art (in `praise.xml`, `translatable="false"`, D4): `praise_streak_saved` "Streak saved!". The share line for a
finished garden stays English, like the Daily share text.

Reused: `no_hearts_lost`, `garden_label` (S4), `not_now`, `next_level`, `replay`, `share`, `new_best`, `nav_home`, `nav_calendar`, `level_n`, `daily_number`,
`shield_used`, `need_hints_title`, `need_hints_body`, `watch_ad_hints`, `buy_hint_coins`, `revived_toast`,
`coins_added`, `streak_days` (plurals), `streak_next_milestone` (S6). Retire when unused: `out_of_hearts`,
`out_of_hearts_text`, `revive_watch_ad`, `revive_use_coins`, `try_again`, `double_coins_ad`.

## 7. Settings, Remote Config and analytics

| Kind | Name | Notes |
|---|---|---|
| Pref | `fail_key`, `fail_count` | the mercy hint (3.6) |
| Event | `celebration_shown` | `kind` (`level`, `first`, `daily`, `repair`, `garden`), `stars`, `level` |
| Event | `celebration_action` | `action` (`next`, `replay`, `home`, `share`, `x2`, `skip`), `ms_on_screen` |
| Event | `fail_sheet_action` | `action` (`revive_ad`, `revive_coins`, `retry`, `home`), `cleared`, `total` |
| Event | `mercy_hint_used` | `level`, `fail_count` |

Remote Config: none new; `maxRevivesPerBoard()` stays the limit (up to 3 in F3). F4's measure "next-level taps /
outcomes" = `celebration_action(next)` / `celebration_shown`.

## 8. Tests

- `CelebrationChecksTest` (pure `checksFor(firstClearEver, heartsLost, hintsUsed)`): first clear with no hints →
  [FIRST_BLOOM, NO_HINTS]; a perfect clear later → [NO_HEARTS_LOST, NO_HINTS]; one heart lost, one hint → [].
- `X2ChipRulesTest`: hidden below Level 3; hidden when doubled, when 0 coins, when ads are off.
- `ChestRowTest`: target and text for 24★ with 15 claimed → 30, "6★"; a newly claimable chest → the ready text.
- `GardenCompleteTest`: shown only when `highestCleared` crosses `lastLevel` for the first time; claims every claimable
  chest once; endless shows no next garden.
- `MercyHintTest`: the second fail on the same key arms it; a different level resets; the free hint keeps the board
  and bank counts; it still counts for the stars.
- `ReviewTimingTest`: the review rule runs on close, never during the choreography and never from the fail sheet.
- `FailSheetRulesTest`: ad revive hidden below Level 3; the row hides when revives run out; the coin button's disabled
  text.

## 9. Prove it

Pixel 8 AVD, API 35. Save under `evidence/1.1.0/S7/`:

- `outcome.png`, `first-win.png`, `fail.png`, `garden-done.png`, each next to its `img/` mock-up.
- `celebration.mp4` (screenrecord, about 6 s): a 5★ clear on Level 47 with the full choreography and the voice.
- `celebration-skip.mp4`: a tap at 300 ms jumps to the end; Next works at once.
- `celebration-reduce-motion.mp4`.
- `x2.mp4`: the 2× chip with a test ad, the count-up to the doubled amount.
- `daily-clear.png` and `daily-milestone-7.png` (seeded streak of 6).
- `mercy.mp4`: fail twice on Level 12, retry, the Free badge (TalkBack reads `tip_mercy`), use the hint: badge counts
  unchanged.
- `hint-offer.png`: the sheet with two equal buttons.
- `review-after-close.txt`: logcat showing the review rule evaluated after `celebration_action`.
- `tests.txt`.

## 10. Done when

- The clear, first win, Daily and garden-complete screens match their mock-ups at 360 dp, the choreography follows 3.1,
  a tap skips it, and Reduce motion shows everything at once.
- 2× coins is a small chip from Level 3 only; no ad button is bigger than its alternative anywhere in this spec.
- The fail sheet shows the progress and equal revive choices; the mercy hint works as in 3.6.
- The review prompt never covers a celebration and never follows a fail.
- The tests in section 8 pass; the evidence in section 9 is committed.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Risk or question | Decision |
|---|---|
| Auto-claiming chests on the garden-complete screen changes when coins arrive. | **Only on that screen, only chests already earned; the Gardens tab still claims at any time.** |
| A free mercy hint that kept 5★ would cheapen the perfect clear. | **It is free in hints, not in stars.** |
| Back on a level celebration starts the next level (today's behaviour), which can surprise. | **Keep today's behaviour; change it only if testers complain.** |
| The garden-complete share text is English only. | **Like the Daily share text: it travels between players.** |
| A long choreography can feel slow on the 50th clear. | **Total under 2 s before Next shows; any tap skips; measure `ms_on_screen`.** |

When this spec is done, run the self-check ([`SELF-CHECK.md`](SELF-CHECK.md)), write it to `reviews/S7-self-check.md`, and tell
Ajay: "S7 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.
