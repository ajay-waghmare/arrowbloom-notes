# U3 · The celebration: nothing tappable before it is visible, nothing cut off

> **For Gemini**
> - **Release:** 1.0.6 (versionCode 10). Branch `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (commit `f9e59dd`).
> - **Order:** U1, U2, then this spec (U3). Build on top of their commits and keep their changes. U3 ships without U4 and U5.
> - **Commit:** one self-contained commit for this spec (code, strings, tests, evidence), so it can be ported on its own.
> - **Rule AB-001:** no new dependency, no new permission, no SDK.
> - **Audit findings:** C02, D03, C15, F06, F12, N02 (`audit-2026-12-26/record.md`).
> - **Design:** UI direction A. The S7 celebration stays; this spec fixes its states.
> - **Size:** M.

## 1. Why

The moment after a win decides whether the player plays one more. Today:

- Next level, Replay and Home (and 2× coins in the public build) can be tapped while they are still invisible, for about 1.5 s. A tap meant to skip can press one of them.
- On a 360 × 640 dp phone the chest row in the white card is cut in half.
- A "Quest done" message appears over the Next pill for 2.2 s.
- Nothing on day 0 says why to come back.
- The end of a Daily Bloom does not say "see you tomorrow".

## 2. Scope

**In**
- Buttons on the celebration act only once they can be seen. Before that, a tap or Back only skips the animation.
- The portrait and two-column layouts adapt from 360 × 640 dp up, with large text, and in longer languages.
- Toast messages wait until the celebration has closed.
- One "Daily Bloom is open" celebration when Daily Bloom unlocks, with two equal buttons.
- A "see you tomorrow" line on today's Daily celebration.

**Out**
- The stars, sounds, praise words and timing of the choreography.
- The garden-complete screen (`GardenComplete.kt`): its buttons are visible from the first frame and it already scrolls.
- Ads and the 2× coins logic.
- Saved runs (U1) and streak repair (U2).
- Several quests finishing at once still show one message, as today.
- `versionCode` and `versionName` (release step).

**Files you own**
- `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/Celebration.kt` (U2 changes it first; keep its changes)
- New: `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/CelebrationRules.kt`
- New tests: `app/src/test/java/com/aweagle/arrowbloom/ui/overlays/CelebrationRulesTest.kt` and `app/src/test/java/com/aweagle/arrowbloom/ui/nav/ToastHoldTest.kt`

**Files you touch**
- `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt`: two `Outcome` fields, `finishBoard`, at most one new function.
- `app/src/main/java/com/aweagle/arrowbloom/ui/nav/NavRules.kt` and `ToastHost.kt`: holding toasts.
- `app/src/main/res/values*/strings.xml`: two new keys.

**From earlier specs**
- U1: `startDaily` keeps its name and resumes a saved Daily run.
- U2: the repair celebration has a "Play today's Bloom" pill, its bottom row is Calendar and Home, and `startDaily` has no `repair` parameter.
- Already in the app: `WhitePill`, `TextAction`, `OutlineOnColour`, `HomeReveal.of`, `onCelebrationClosed`.

## 3. The design

### 3.1 When the buttons act

- A button is **ready** once the footer's opacity (`buttonsAlpha`) is 0.9 or more. With 5 stars that is about 1.5 s after the win. With Reduce motion it is about 0.15 s.
- Before it is ready, a tap on **any** footer button (Next, Share, 2× coins, Calendar, Replay, Home, Play today, and U2's "Play today's Bloom") does exactly what a tap on the background does: it skips to the end. No action, no tap sound, no action log except `skip`.
- The same is true for TalkBack and keyboard activation, and for system Back.
- After a skip the footer is fully visible on the next frame, so the next tap acts.
- The buttons look as they do today. Do not use `enabled = false` for this: it would dim them.

### 3.2 Fitting the screen

Portrait, top to bottom: a **middle area** (header, then the white card) that scrolls only if it must, and the **footer**, pinned to the bottom and never scrolled. The card sits right under the header; any free space is below the card.

| | Window height 700 dp or more | Under 700 dp |
|---|---|---|
| Outer padding top / bottom | 12 / 28 dp (today) | 8 / 12 dp |
| Word art `maxSize` (and its placeholder) | 58 dp (today) | 44 dp |
| Header-to-card and card-to-footer gap | 12 dp | 8 dp |

What gives way, in this order:

1. The cleared board in the card shrinks: from at most 260 dp high down to 96 dp.
2. When less than 96 dp is left for it, the board is not shown.
3. When the header and card still do not fit (large text, landscape phone, the card of 3.3), the middle area scrolls.

The coin row, the chest row, the progress bar and the streak row are never cut or hidden.

Text that may grow:
- Chest label, streak line and "next milestone": no line limit and no ellipsis (today one line).
- The level chip and the "New best!" pill: a minimum height (32 dp, 28 dp) instead of a fixed one.
- The coin row: when the "New best!" pill does not fit beside the amount, it moves to its own line.
- The bottom row (2× coins, Replay or Calendar, Home) wraps to a second line when it does not fit; its height is at least 48 dp.

Two-column (expanded landscape) layout: the right column uses the same rule, with the card centred in a scrolling area and the footer below it. The left column may scroll too.

### 3.3 "Daily Bloom is open"

**When.** A level clear that unlocks Daily Bloom (`HomeReveal.dailyAndChest` was false before this clear and is true after it), if the player has never cleared a Daily Bloom. This is normally the Level 3 celebration. Because the flip happens only once, it shows **once**, with no new stored value. Players who are already past it (testers upgrading) do not see it.

**What changes.** The praise word, stars and checks stay. In the white card the cleared board is replaced by this block; the coin row and chest row stay under it.

| Element | Spec |
|---|---|
| Flame | `Icons.Filled.LocalFireDepartment`, 32 dp, `#FF7A00`, decorative |
| Title | `daily_open_title` "Daily Bloom is open", `NunitoBlack` 20 sp, `Ink`, centred |
| Line | `daily_open_body` "Play today's bloom and start your streak.", 14 sp, `TextSecondary`, centred |

The footer has two **identical** white pills (same size, colour and text style), full width, 8 dp apart (12 dp on tall screens):

1. `next_level` "Next level" with the chevron. Does what it does today.
2. `daily_play_short` "Play today" with the flame icon. Starts today's Daily Bloom.

Replay and Home stay in the bottom row. Back still goes to the next level.

After "Play today": the Daily board opens; its celebration and everything after it behave as for any Daily. The level celebration counts as closed (review rule runs). The next level stays where it was, so Home shows it as before.

With `HomeReveal`: the tabs and the Daily card on Home appear exactly as today. Do not change `cardsRevealedSeen`; Home still plays its reveal the next time it is shown.

### 3.4 Today's Daily celebration

Under the streak row in the white card, 8 dp lower: `streak_done_today` "Done today. See you tomorrow!" (exists in all seven languages), 14 sp Bold, `TextSecondary`, centred.

It shows only when the board cleared is **today's** Daily and it is not a streak repair. An older day from the Calendar does not show it. The Share pill stays as it is (see section 11).

### 3.5 Messages (toasts)

While a celebration or garden-complete screen is up, or the reminder sheet is open, the toast is not drawn and its 2.2 s clock does not run. It shows in its usual place once they are closed, for the full 2.2 s. A toast already on screen when the celebration appears hides and comes back later.

## 4. Today in the code (`f9e59dd`)

Paths are under `app/src/main/java/com/aweagle/arrowbloom/`. U1 and U2 are built first, so line numbers move; find each place by the quoted text.

| What | Where | Line today |
|---|---|---|
| Buttons start to appear late | `ui/overlays/Celebration.kt:183` | `val buttonsStartMs = cardStartMs + 300f` |
| Only the opacity changes | `ui/overlays/Celebration.kt:282` | `val buttonsAlpha = if (reduceMotion) reduceFade.value else ((t - buttonsStartMs) / 220f).coerceIn(0f, 1f)` |
| Footer faded with alpha | `ui/overlays/Celebration.kt:766` | `.alpha(buttonsAlpha),` |
| Yet enabled from the first frame | `ui/overlays/Celebration.kt:803` | `enabled = interactive,` |
| The skip action | `ui/overlays/Celebration.kt:292` | `val skipOnTap = {` |
| Back acts at once | `ui/overlays/Celebration.kt:174` | `if (outcome.mode == RunMode.LEVEL) vm.nextLevel() else vm.goHome()` |
| Card takes what is left, no scroll | `ui/overlays/Celebration.kt:439` | `.weight(1f),` |
| The card has a shadow | `ui/overlays/Celebration.kt:591` | `elevation = 16.dp,` |
| Fixed 134 dp guess for the rows | `ui/overlays/Celebration.kt:605` | `val maxBoardHeight = (maxCardHeight - 134.dp).coerceIn(72.dp, 260.dp)` |
| Board never under 80 dp inside | `ui/overlays/Celebration.kt:607` | `val maxInnerH = (maxBoardHeight - 24.dp).coerceAtLeast(80.dp)` |
| Coin row cannot wrap | `ui/overlays/Celebration.kt:621` | `horizontalArrangement = Arrangement.spacedBy(10.dp),` |
| Fixed chip height | `ui/overlays/Celebration.kt:495` | `.height(32.dp)` |
| Fixed "New best!" height | `ui/overlays/Celebration.kt:636` | `.height(28.dp)` |
| Chest label on one line | `ui/overlays/Celebration.kt:685` | `maxLines = 1,` |
| Streak line on one line | `ui/overlays/Celebration.kt:729` | `maxLines = 1,` |
| Next milestone on one line | `ui/overlays/Celebration.kt:741` | `maxLines = 1,` |
| Fixed bottom row | `ui/overlays/Celebration.kt:825` | `.height(46.dp),` |
| Daily's main pill | `ui/overlays/Celebration.kt:772` | `text = stringResource(R.string.share),` |
| Quest toast fired during the win | `ui/GameViewModel.kt:1418` | `toast(app.getString(R.string.quest_done_toast, q.describe(app)))` |
| Toast clock | `ui/nav/ToastHost.kt:50` | `LaunchedEffect(state.toastSeq) {` |
| Toast drawn whenever set | `ui/nav/ToastHost.kt:64` | `visible = state.toast != null,` |
| Toast 98 dp up on the game screen | `ui/nav/NavRules.kt:34` | `Screen.GAME -> ToastOffsetSpec(bottomDp = 18 + 64 + 16, includeNavInset = true)` |
| Daily unlocks at 3 | `ui/home/HomeReveal.kt:21` | `dailyAndChest = progress >= 3,` |
| The clear is counted here | `ui/GameViewModel.kt:940` | `prefs.levelsCleared += 1` |
| Highest level is updated here | `ui/GameViewModel.kt:972` | `if (level > prefs.highestCleared) prefs.highestCleared = level` |
| "Is today's Daily" is known here | `ui/GameViewModel.kt:1020` | `val isToday = dailyDate == todayDate` |
| Next level | `ui/GameViewModel.kt:685` | `startLevel(e.levelNumber + 1)` |

Why the chest row is cut (audit shot `82-small-win.png`): at 360 × 640 the card gets about 203 dp. The board panel stays 104 dp because of the 80 dp floor, and the rows under it need more than the rest.

## 5. Build steps

1. Create `ui/overlays/CelebrationRules.kt`:

```kotlin
object CelebrationRules {
    const val BUTTONS_READY_ALPHA = 0.9f
    const val COMPACT_BELOW_DP = 700
    const val BOARD_MIN_DP = 96
    const val BOARD_MAX_DP = 260

    fun buttonsReady(buttonsAlpha: Float): Boolean = buttonsAlpha >= BUTTONS_READY_ALPHA

    fun isCompact(windowHeightDp: Int): Boolean = windowHeightDp < COMPACT_BELOW_DP

    /** 0 means: do not draw the board. */
    fun boardMaxHeightDp(viewportDp: Int, headerDp: Int, gapDp: Int, cardRestDp: Int): Int {
        val free = viewportDp - headerDp - gapDp - cardRestDp
        return if (free < BOARD_MIN_DP) 0 else minOf(free, BOARD_MAX_DP)
    }

    fun showDailyOpen(
        mode: RunMode,
        unlockedBefore: Boolean,
        unlockedAfter: Boolean,
        dailyClearedOnce: Boolean,
        gardenComplete: Boolean,
    ): Boolean = mode == RunMode.LEVEL && !unlockedBefore && unlockedAfter &&
        !dailyClearedOnce && !gardenComplete

    fun showSeeYouTomorrow(mode: RunMode, isRepair: Boolean, doneToday: Boolean): Boolean =
        mode == RunMode.DAILY && !isRepair && doneToday
}
```

2. **Ready buttons** (`Celebration.kt`). Give `CelebrationFooterContent` two more parameters, `ready: Boolean` (`CelebrationRules.buttonsReady(buttonsAlpha)`) and `onEarlyTap: () -> Unit` (`skipOnTap`). Inside it add `fun tap(action: () -> Unit) { if (ready) action() else onEarlyTap() }` and wrap the body of **every** `onClick` in it, including the `logCelebrationAction` call and the pill U2 added. Leave every `enabled` as it is. In the `BackHandler`, call `skipOnTap()` when not ready, and do nothing else. `skipOnTap` and `buttonsAlpha` are declared after the `BackHandler` today: move the `BackHandler` block below them.

3. **Layout** (`Celebration.kt`, portrait). Replace the outer Column's content with:
   - `BoxWithConstraints(Modifier.fillMaxWidth().weight(1f))`; its `maxHeight` is the viewport.
   - Inside, `Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(bottom = 4.dp), horizontalAlignment = Alignment.CenterHorizontally)` holding the header (wrapped in its own `Column(Modifier.fillMaxWidth())`, centred, with `onSizeChanged` to remember its height), the gap, and `CelebrationWhiteCard`. The column fills the box, so the card's shadow is not cut off. Count those 4 dp in the gap passed to `boardMaxHeightDp`.
   - After the box, the gap and the footer.

   Read the window height from the overlay's root `BoxWithConstraints` (`maxHeight`) for `isCompact`, and pass the word-art size to `CelebrationHeaderContent` (its `maxSize` and its placeholder `Spacer`).

4. **Card.** Replace the parameter `maxCardHeight` with `boardMaxHeight: Dp` and `onRestMeasured: (Int) -> Unit` (pixels). Put everything **after** the board and its 10 dp spacer (coin row, chest or streak rows and the spacers between them) in one `Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally)` with `onSizeChanged`. The card's "rest" height is that column, converted to dp, plus 38 dp (12 top padding + 10 spacer + 16 bottom padding). The caller gets `boardMaxHeight` from `boardMaxHeightDp`. When it is 0, skip the board and the 10 dp spacer under it. Otherwise: `maxInnerH = boardMaxHeight - 24.dp`, with no `coerceAtLeast`; `cellDp` as today.

5. **Two-column layout.** The right column is `BoxWithConstraints(Modifier.fillMaxWidth().weight(1f))` holding `Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(vertical = 4.dp), verticalArrangement = Arrangement.Center)` with the card (header height 0, gap 8), then the 16 dp spacer and the footer. Add `verticalScroll` to the left column and keep its `Arrangement.Center`.

6. **Text that grows.**
   - Remove `maxLines = 1` and `overflow` from the chest label, the streak line and the next-milestone text. Give the next-milestone text `Modifier.widthIn(max = 120.dp)` so it cannot squeeze the streak line to nothing.
   - `heightIn(min = 32.dp)` on the chip and `heightIn(min = 28.dp)` on the "New best!" pill.
   - Make the coin row (glyph, amount, "New best!" pill) a `FlowRow` with `horizontalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterHorizontally)`. Keep the glyph and amount together in one inner `Row` (centred vertically, 10 dp apart), so the pill moves to its own line when it does not fit. Put the pill in a `Box(Modifier.heightIn(min = 42.dp), contentAlignment = Alignment.Center)` so it stays level with the amount.
   - Change the bottom `Row` to a `FlowRow` with `Modifier.fillMaxWidth().heightIn(min = 48.dp)`, `horizontalArrangement = Arrangement.spacedBy(18.dp, Alignment.CenterHorizontally)` and `verticalArrangement = Arrangement.Center`.
   - Add `@OptIn(ExperimentalLayoutApi::class)` to both composables, as in `HomeCards.kt`.

7. **View model.** Add to `Outcome`: `showDailyOpen: Boolean = false`, `doneToday: Boolean = false`. In `finishBoard`, read `HomeReveal.of(prefs.levelsCleared, prefs.highestCleared).dailyAndChest` **before** `prefs.levelsCleared += 1`. In the level branch, after `highestCleared` is updated and `gardenCompleteUi` is set, read it again and set `showDailyOpen` with `CelebrationRules.showDailyOpen(..., dailyClearedOnce = prefs.dailyClearedOnce, gardenComplete = gardenCompleteUi != null)`. In the Daily branch set `doneToday = isToday`.

8. **"Play today".** U2 adds a small view-model function for the repair celebration's pill that reads the closing outcome, calls `startDaily()`, then `onCelebrationClosed`. Reuse it. Only if there is no such function, add after `replay()`:

```kotlin
fun playDailyFromCelebration() {
    val closed = _uiState.value.outcome ?: return
    startDaily()
    onCelebrationClosed(closed)
}
```

9. **Daily-open block and pills** (`Celebration.kt`), as in 3.3. In `CelebrationWhiteCard`, when `outcome.showDailyOpen`, draw the block and a 10 dp spacer instead of `ClearedGardenBoard` and its spacer, **whatever `boardMaxHeight` is**. The second pill's action, inside `tap { }`: `logCelebrationAction("play_daily", ...)`, `vm.feedback.tap()`, then the function of step 8.

10. **Tomorrow line**, as in 3.4, inside the card's Daily branch, under the streak row, when `showSeeYouTomorrow` is true.

11. **Toasts.** At the end of `NavRules.kt` add `fun toastHeld(celebrationUp: Boolean, notifSheetUp: Boolean): Boolean = celebrationUp || notifSheetUp`. In `GlobalToastHost`: `val held = toastHeld(state.outcome != null, state.showNotifAskSheet)`; key the effect on `(state.toastSeq, held)`, run the delay only when `!held`; `visible = state.toast != null && !held`.

12. Strings, tests, proof.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `daily_open_title` | Daily Bloom is open |
| `daily_open_body` | Play today's bloom and start your streak. |

Escape the apostrophe in XML (`today\'s`). No changed keys. Reused: `daily_play_short`, `next_level`, `streak_done_today`.

## 7. Settings, Remote Config and analytics

- No new setting, stored value or Remote Config key.
- `celebration_action` gets one new `action` value, `play_daily`. No new event. In 1.0.x the analytics code sends nothing anywhere.

## 8. Tests

`CelebrationRulesTest` (in `app/src/test/java/com/aweagle/arrowbloom/ui/overlays/`):

| Test | What it proves |
|---|---|
| `buttonsNotReadyWhileFading` | 0, 0.5 and 0.89 are not ready; 0.9 and 1 are |
| `compactBelow700` | 640 and 699 are compact; 700 and 780 are not |
| `boardShrinksToWhatIsLeft` | (500, 160, 8, 160) → 172; (900, 170, 12, 160) → 260 |
| `boardHiddenUnder96` | a free height of 95 → 0; 96 → 96 |
| `dailyOpenOnlyOnTheUnlockingClear` | true for level mode, false → true, never cleared a Daily; false when already unlocked, when a Daily was cleared, in Daily mode, or on a garden-complete clear |
| `tomorrowOnlyForTodaysDaily` | true for today's Daily; false for a repair, an older day, a level |

`ToastHoldTest` (in `app/src/test/java/com/aweagle/arrowbloom/ui/nav/`, beside `ToastOffsetTest`): `toastHeld` is true for a celebration, true for the reminder sheet, and false for neither.

Run `./gradlew testDebugUnitTest lintDebug`, then `./gradlew assembleRelease`. All existing tests pass unchanged.

## 9. Prove it

Save under `evidence/1.0.6/U3/`. Small phone: an emulator at 360 × 640 dp (`adb shell wm size 1080x1920`, `adb shell wm density 480`; reset both after).

- `early-tap.mp4`: tap where Next will be, 0.3 s after a win. It only skips; the next tap goes on.
- `back-early.mp4`: Back during the animation only skips.
- `small-win.png`: 360 × 640, a level from 4 up with a "chest ready" row (for example, three 5-star clears, chest not yet claimed, then Level 4); the whole row and bar are visible without scrolling.
- `small-win-de-2x.png` and `small-win-ptBR-2x.png`: system font scale 2.0 plus the app's Larger text; scrolled to show the chest row; footer labels whole. One of them shows the "New best!" pill, not squeezed.
- `small-daily.png`, `tall-win.png` (411 × 891), `tablet-land.png`.
- `daily-open.png` and `daily-open-small.png`: fresh install, third clear. `daily-open.mp4`: "Play today" through the Daily celebration and Home.
- `daily-tomorrow.png`; `daily-past-day.png` (no line).
- `quest-toast.mp4`: finish a quest with a win; no message on the celebration, it shows on the next board.
- `tests.txt`: test counts, lint and release build results.

Then run checks **A1–A13** of `specs-1.1.0/SELF-CHECK.md` (notes repo) with these readings, and write the result to `specs-1.0.6/reviews/U3-self-check.md` in the notes repo:

- The branch is `internal/v1.0.6-vc10` (not the branch named there). `<base>` is the last commit before this spec's work.
- A9 (ads) does not apply to this offline build.
- A4: the string script reads only S1–S8, so compare section 6 by hand and run `AllStringsTranslatedTest`.
- A5: there is no new mock-up; compare the screenshots with section 3.
- A11: the evidence folder is `evidence/1.0.6/U3/`.

## 10. Done when

- [ ] No celebration button acts before it is visible; every footer `onClick` goes through `tap { }`; an early tap or Back only skips.
- [ ] At 360 × 640 and default text size, a normal level win shows the whole chest row and bar without scrolling.
- [ ] With 2.0 font scale in German and Portuguese, and on the "Daily Bloom is open" card, the chest row is whole and reachable by scrolling.
- [ ] The footer is always on screen in portrait and never clips a label.
- [ ] No toast appears over a celebration.
- [ ] The third clear on a fresh install shows "Daily Bloom is open" with two identical pills, once only.
- [ ] Today's Daily celebration says "Done today. See you tomorrow!"; an older day does not.
- [ ] Tests in section 8 pass, lint has 0 errors, the release build succeeds; evidence in section 9 is committed.
- [ ] No new dependency or permission.
- [ ] One commit holds the whole spec.

When this spec is done, report "U3 done, self-check passed" with the branch, the commit, the evidence folder and the self-check file.

## 11. Risks and decisions (the default is in bold)

| Risk or question | Decision |
|---|---|
| F12 adds a second main button on one celebration. | **Two identical pills, Next first.** It follows the audit. |
| The board preview is not shown on the "Daily Bloom is open" card. | **Replace it: one card. On a small phone the middle area may scroll to show the chest row.** |
| The unlock follows the clear count, so replaying Level 1 can unlock too and show the card. | **Keep it: the card follows the unlock, as Home does.** |
| If the app is closed during that one celebration, the card does not return. | **Accept; Home shows the Daily card anyway.** |
| Held toasts appear over the next board instead of at the win. | **Hold them.** A "Quest done" row inside the celebration would take space small phones do not have. |
| On a very short window the board preview disappears. | **Accept: the rows matter more than the preview.** |
| "Play today" then leaving the Daily half-way. | **Nothing is lost: U1 keeps the Level and Daily runs apart.** |
| For the 1.1.0 port only: tapping 2× coins with no ad ready raises `ad_not_ready_retry` while the celebration is up, and this rule would hold it. | **The port lets that message show over the celebration. 1.0.6 has no 2× chip, so nothing changes here.** |

**Decisions that need Ajay**

Approved by Ajay on 26 Dec 2026 ("Go with all the defaults"): every default below is the decision.

1. The main pill on today's Daily celebration (audit N02, an opinion-grade finding; changing it changes the approved S7 design): **keep Share as the main pill and only add the "See you tomorrow" line.** The other option is Home as the main pill and Share in the bottom row.
