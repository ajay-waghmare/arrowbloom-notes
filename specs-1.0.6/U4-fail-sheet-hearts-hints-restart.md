# U4 · An honest fail sheet, three hearts, one hint number, a Restart you cannot slip on

> **For Gemini**
> - **Source:** the experience audit of 26 Dec 2026, findings D05, C05, C06, D06, D04, C04, F10, C07, F09, F08, F07.
> - **Build:** 1.0.6, branch `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (`f9e59dd`).
> - **Order:** U1, U2, U3, then **U4**, then U5, all on that one branch. One self-contained commit for this spec.
> - **Rule AB-001:** offline build. No new dependency, permission or SDK.
> - **Design:** direction A. No mock-up was drawn for these states; section 3 is the design.
> - **Size:** M.

## 1. Why

A player who loses with nothing cleared reads "So close!", "0/11" and "Keep your progress with a revive", and often sees a greyed "Need 150 coins". After a revive the row shows five heart slots on a three-heart game. Home says 2 hints while the board says 5. A second tap on Hint spends a second hint and a star. One slip on an unlabelled circle wipes a large board. Each of these breaks "fail kindly" or honest numbers.

## 2. Scope

**In**
- Fail sheet: title, line, coin balance, button order and revive visibility by progress.
- Hearts drawn in three slots; the chain chip keeps its word after a revive.
- One meaning for the hint number; free board hints shown apart.
- A second Hint tap while the hint glows costs nothing.
- A confirm before Restart from the dock; dock labels for Larger text.
- The hint offer's copy matches what it offers.

**Out**
- Revive price, revive limit, coin payouts and the starting coins.
- Run saving, streak repair, `replay()`, `startLevel`, `startDaily` (U1 and U2).
- The celebration screen, the board, sounds and voice files.
- `versionCode` and `versionName` (release step).

**Release rule.** U4 ships in 1.0.6 only if it is done and verified by 1 January. Otherwise it goes into 1.1.0 through S9. It builds and ships on U1 to U3 and needs nothing from U5.

**Files you own** (paths under `app/src/main/java/com/aweagle/arrowbloom/`)
- `ui/overlays/FailSheet.kt`
- `ui/overlays/HintOffer.kt`
- `ui/overlays/RestartSheet.kt` (new)
- `ui/game/DockRules.kt` (new)
- `ui/game/GameDock.kt`

**Files you touch**
- `ui/overlays/OverlayRules.kt` (`FailSheetRules`, new `HintOfferRules`)
- `ui/game/StatusRow.kt`
- `ui/design/Pills.kt` (`RoundAction`, one optional parameter)
- `ui/GameViewModel.kt`
- `ui/screens/GameScreen.kt` (one line)
- `ui/nav/NavRules.kt`, `ui/nav/ToastHost.kt` (hold toasts under the Restart sheet)
- `app/src/main/res/values*/strings.xml`, `app/src/main/res/values/praise.xml`
- Unit tests under `app/src/test/`

**From earlier specs:** `PrimaryPill`, `SoftPill`, `GhostButton`, `CapsulePill`, `GoldCoinGlyph`, `ProgressRing`, `WordArt`, `HeartsRow`, `RoundAction`, `LocalComfort`. U1, U2 and U3 also edit `GameViewModel.kt` and the string files, and U3 adds `toastHeld` in `NavRules.kt`. Start from the branch with their commits and keep their changes. Restart and Retry must still go through `restart()` and then `replay()`, so U1's slot clearing and U2's repair by date keep working.

## 3. The design

### 3.1 The fail sheet

Progress bands, in whole numbers (no floating point):

| Band | Rule | 11-arrow board |
|---|---|---|
| NOTHING | `cleared == 0` | 0 |
| START | `cleared > 0` and `cleared * 10 < total * 3` | 1–3 |
| GOOD | `cleared * 10 >= total * 3` and `cleared * 10 < total * 7` | 4–7 |
| CLOSE | `cleared * 10 >= total * 7` | 8–11 |

| Band | Word art | Ring | Line under it (16 sp Bold) | Voice |
|---|---|---|---|---|
| NOTHING | "Have another go!" | hidden | "Look for an arrow with a clear path." | none |
| START | "Have another go!" | shown | "You cleared %1$d of %2$d arrows" | none |
| GOOD | "Good start!" | shown | same | none |
| CLOSE | "So close!" | shown | same | "So close!" (today's clip) |

The fail notes (`music.failNotes()`) play in every band. The word art keeps today's pink fill, 50 dp maximum.

**Coin balance:** always, in every band. 8 dp under the line, centred: `CapsulePill(icon = GoldCoinGlyph(18.dp), text = the number, onClick = null)`. Its screen-reader text is the `a11y_coins` plural, set with `clearAndSetSemantics` on the pill.

**When a revive shows.** All three must be true: `cleared > 0`; `revivesUsed < maxRevives`; and the player can take one (an ad revive is available, or `coins >= 150`). Otherwise there is no revive button, no "Keep your progress" line, no "Revives left" line and no greyed button. In 1.0.6 there are no ads, so the block shows only with 150 coins or more.

**Order, top to bottom** (16 dp under the coin balance):

| Case | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| CLOSE and a revive shows | "Keep your progress with a revive" (14 sp `TextSecondary`), 12 dp, revive button(s), **filled accent** | Retry, `SoftPill` | Home, `GhostButton` | "Revives left on this board: %1$d" (12 sp) |
| START or GOOD and a revive shows | Retry, **`PrimaryPill`** | revive button(s), all outlined like today's coin button | Home | "Revives left…" |
| No revive (any band) | Retry, **`PrimaryPill`** | Home | | |

- Gaps: 12 dp between buttons, 4 dp above Home and above "Revives left".
- Revive buttons: at least 56 dp high, 28 dp radius. Coin label "150 · Revive" with the coin glyph; filled style is accent background with white text.
- One revive button takes the full width. With both ad and coin buttons (1.1.0): side by side at equal weight; stacked full width when `largerText` is on or `fontScale >= 1.3`. Labels may wrap to two lines; no ellipsis.
- With an ad revive available and fewer than 150 coins, the coin button stays, disabled, "Need 150 coins" (as today).
- System back still goes Home. The sheet keeps its scroll.

### 3.2 Hearts

The row always has three slots (`Scoring.MAX_HEARTS`). A revive gives 2 hearts, so it shows 2 full and 1 empty. The revive glow stays. The chain chip shortens to "×n" only for Larger text or `fontScale >= 1.3`, never because of a revive. The toast "+2 hearts restored! Keep going" stays.

### 3.3 One hint number

**Rule:** the number on the bulb and on Home is always the saved hints (the bank). Free hints for this board are a separate tag that says "free".

| State | Badge, top right | Tag, bottom centre of the circle |
|---|---|---|
| Free board hints left | saved, e.g. "2" | "3 free" |
| None left | saved, e.g. "2" or "0" | none |
| Mercy hint ready | saved | "Free" (existing `hint_free_badge`) |

**Tag.** `Modifier.align(Alignment.BottomCenter).offset(y = 8.dp).wrapContentWidth(unbounded = true)`, so its bottom edge sits 8 dp below the circle's bottom edge and it may be wider than the circle. One line (`maxLines = 1`, `softWrap = false`), 20 dp minimum height, 10 dp radius, white base with an `accent` 12% fill over it, 12 sp ExtraBold `Ink`, 8 dp horizontal padding. Its text is never larger than 16 dp on screen: `with(LocalDensity.current) { minOf(12.sp.toDp(), 16.dp).toSp() }`. Add `clearAndSetSemantics {}` to the tag, because the button's screen-reader text already says it.

Home does not change. Spend order does not change (free first, then saved).

Screen reader: with free hints "Hint, 3 free on this board, 2 saved"; without, today's "Hint, 2 left" (with the saved number); mercy, today's `tip_mercy`.

### 3.4 Hint while a hint glows

If the hinted arrow is still on the board and glowing, a tap costs nothing: no hint spent, `hintsUsed` unchanged, no offer sheet. It plays `hintPing()` and the tap haptic and keeps the glow for another 4 s. After the glow ends, or the arrow leaves, or a blocked tap clears the glow, Hint works as today.

### 3.5 Restart

**A confirm, not an Undo.** Undo would have to keep the old run alive (engine, saved run, hearts, hints) across `replay()`, which loads the board again. A confirm changes nothing until the player says yes.

- Asks only when at least one arrow has escaped. Before that, Restart acts at once, as today.
- Does nothing while the board is loading, being cleared (the 900 ms cascade), failed or finished.
- The fail sheet's "Retry the board" and the celebration's Replay never ask.

Sheet (same shell as the hint offer: 50% `Ink` scrim, white, 32 dp radius, bottom on phones, centred and at most 480 dp on wide screens, 20 dp padding):

1. "Start this board again?" 20 sp Black, centred.
2. 8 dp. "The arrows you cleared will come back." 16 sp `TextSecondary`, centred.
3. 18 dp. **"Keep playing"**, `PrimaryPill`, 56 dp (the calm default).
4. 8 dp. "Start again", `GhostButton`, 48 dp minimum, full width (`Modifier.fillMaxWidth()`).

Scrim tap and system back mean "Keep playing". A toast (for example "+2 hearts restored!") waits while this sheet is up, so it cannot cover the buttons.

### 3.6 Dock labels

When `largerText` is on or `fontScale >= 1.3`, each dock button has its word under it: "Hint", "Grid", "Restart" (existing keys). Otherwise no labels, as today.

- Each button and label sit in a `Column`, centred, `widthIn(min = circleSize, max = 104.dp)`.
- Label: 10 dp under the circle (so the tag does not overlap), Bold `Ink`, centred, `maxLines = 2`, 14 sp but never larger than 18 dp on screen: `with(LocalDensity.current) { minOf(14.sp.toDp(), 18.dp).toSp() }`. Larger text multiplies the system font scale by 1.2, so without this limit long words break.
- With labels, the space between columns is 12 dp (phone and wide layouts).
- The dock `Row` uses `verticalAlignment = Alignment.Top`, so the three circles stay in line.
- No label is cut or broken mid-word at system font scale 2.0 plus Larger text, in Turkish, German and Spanish, at 360 dp.
- The label is not read twice by screen readers (`clearAndSetSemantics {}` on the label).

### 3.7 The hint offer

| Case | Body | Buttons |
|---|---|---|
| Ad button shown (1.1.0) | today's `need_hints_body` | ad, coin (as today), Not now |
| No ad, 80 coins or more | "Get 1 hint with %1$d coins." (80) | coin, Not now |
| No ad, fewer than 80 coins | "Each new board starts with %1$d free hints. Clear boards to earn coins." (3) | Not now only |

## 4. Today in the code

Commit `f9e59dd`. In this table `\|` stands for `|`. U1 to U3 will move some lines in `GameViewModel.kt`, `NavRules.kt` and the string files; find the quoted text.

| What | Where | Quoted line |
|---|---|---|
| Fail ring always shows the count | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:164` | `label = "$cleared/$total",` |
| Count line, also at 0 | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:168` | `text = stringResource(R.string.fail_cleared_of, cleared, total),` |
| "Keep your progress" whenever a revive is allowed | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:177` | `text = stringResource(R.string.fail_keep_progress),` |
| Coin revive is outlined, so it looks secondary | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:238` | `OutlinedButton(` |
| Coin label cut to one line | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:267` | `maxLines = 1,` |
| Retry calls restart (must never ask) | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:279` | `vm.restart()` |
| Title fallback is hardcoded | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/FailSheet.kt:304` | `text = state.failPraise?.takeIf { it.isNotEmpty() } ?: "So close!",` |
| Fail praise is always "So close!" | `app/src/main/java/com/aweagle/arrowbloom/engagement/PraiseDirector.kt:125` | `return emitLine("So close!", "so_close", Kind.FAIL, tier = 0)` |
| The view model asks for it on every fail | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:885` | `val failLine = praiseDirector.onFail(SystemClock.elapsedRealtime())` |
| "Revive offered" is logged whether or not the player can pay | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:881` | `analytics.event(Analytics.REVIVE_OFFERED, mapOf("level" to e.levelNumber, "attempt" to e.revivesUsed + 1))` |
| Revive rule ignores the player's coins | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/OverlayRules.kt:150` | `fun shouldShowReviveRow(revivesUsed: Int, maxRevives: Int): Boolean =` |
| Revive price | `app/src/main/java/com/aweagle/arrowbloom/data/Economy.kt:11` | `const val REVIVE_COIN_COST = 150` |
| A new player starts with 100 coins | `app/src/main/java/com/aweagle/arrowbloom/data/Prefs.kt:105` | `get() = sp.getInt(KEY_COINS, 100)` |
| Heart slots grow after a revive | `app/src/main/java/com/aweagle/arrowbloom/ui/game/StatusRow.kt:130` | `of = state.maxHeartsThisRun.coerceIn(3, 5),` |
| Same in the wide layout | `app/src/main/java/com/aweagle/arrowbloom/ui/game/StatusRow.kt:201` | `of = state.maxHeartsThisRun.coerceIn(3, 5),` |
| Chain chip drops its word after a revive (also line 164) | `app/src/main/java/com/aweagle/arrowbloom/ui/game/StatusRow.kt:76` | `val compactChain = comfort.largerText \|\| LocalDensity.current.fontScale >= 1.3f \|\| state.maxHeartsThisRun > 3` |
| State behind the extra slots | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1899` | `maxHeartsThisRun = Scoring.MAX_HEARTS + e.bonusHearts,` |
| Dock adds free and saved hints | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameDock.kt:45` | `val totalHints = state.hintsRemaining + state.hintBank` |
| Dock badge | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameDock.kt:83` | `badge = if (freeBadge == null) totalHints else null,` |
| Dock button spacing | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameDock.kt:38` | `spacing: Dp = 36.dp,` |
| Dock centres items vertically | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameDock.kt:77` | `verticalAlignment = Alignment.CenterVertically,` |
| The wide layout uses the same dock | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameScreenWide.kt:408` | `GameDock(` |
| Larger text enlarges every sp | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:121` | `if (state.largerText) Density(baseDensity.density, baseDensity.fontScale * 1.2f)` |
| Home shows saved hints only | `app/src/main/java/com/aweagle/arrowbloom/ui/home/HomeCards.kt:123` | `targetValue = state.hintBank,` |
| Round button is only as wide as its circle | `app/src/main/java/com/aweagle/arrowbloom/ui/design/Pills.kt:465` | `.size(circleSize)` |
| Round button has one badge slot | `app/src/main/java/com/aweagle/arrowbloom/ui/design/Pills.kt:524` | `val labelBadge = badgeText ?: badge?.toString()` |
| Hint has no guard for a glowing hint | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1192` | `if (_uiState.value.outcome != null \|\| _uiState.value.failed) return` |
| Glow ends after HINT_MS | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1289` | `_uiState.update { if (it.hintArrowId == id) it.copy(hintArrowId = null) else it }` |
| Dock Restart acts at once | `app/src/main/java/com/aweagle/arrowbloom/ui/game/GameDock.kt:102` | `onClick = { vm.restart() },` |
| restart is feedback plus replay | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:697` | `replay()` |
| Idle glow overlay check (also line 1333) | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1317` | `hasOverlay = s.showHintOfferDialog \|\| s.failed \|\| s.outcome != null,` |
| Where the sheets are drawn (serves phone and wide) | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:297` | `if (state.showHintOfferDialog) HintOfferSheet(state, vm)` |
| A game-screen toast sits 98 dp up | `app/src/main/java/com/aweagle/arrowbloom/ui/nav/NavRules.kt:34` | `Screen.GAME -> ToastOffsetSpec(bottomDp = 18 + 64 + 16, includeNavInset = true)` |
| Hint offer body is fixed | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/HintOffer.kt:117` | `text = stringResource(R.string.need_hints_body),` |
| Ad button hidden in this build | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/HintOffer.kt:127` | `if (state.reveal.adOffers && BuildConfig.ADS_ENABLED) {` |
| Coin button is only disabled when poor | `app/src/main/java/com/aweagle/arrowbloom/ui/overlays/HintOffer.kt:144` | `enabled = !state.adBusy && state.coins >= Economy.HINT_COIN_COST,` |
| The body promises a video | `app/src/main/res/values/strings.xml:129` | `<string name="need_hints_body">Watch a short video for +2 Hints, or unlock one with Coins.</string>` |

## 5. Build steps

1. **Rules first, with tests.** In `OverlayRules.kt`, keep the three existing `FailSheetRules` functions and add:
   - `enum class FailBand { NOTHING, START, GOOD, CLOSE }` and `fun band(cleared: Int, total: Int): FailBand` (table 3.1).
   - `data class FailSheetPlan(val band: FailBand, val showRing: Boolean, val showAd: Boolean, val showCoin: Boolean, val retryPrimary: Boolean)`.
   - `fun plan(cleared: Int, total: Int, revivesUsed: Int, maxRevives: Int, adAvailable: Boolean, coins: Int): FailSheetPlan`. `showRevive = cleared > 0 && shouldShowReviveRow(...) && (adAvailable || canAffordCoinRevive(coins))`; `showAd = showRevive && adAvailable`; `showCoin = showRevive`; `retryPrimary = !showRevive || band != CLOSE`; `showRing = cleared > 0`.
   - `object HintOfferRules { fun body(adShown: Boolean, coins: Int): HintBody }` with `AD`, `COINS`, `NEXT_BOARD`. The coin limit is `Economy.HINT_COIN_COST`.
2. New `ui/game/DockRules.kt`, pure Kotlin:
   - `HintBadge(saved: Int, freeLeft: Int, mercy: Boolean)` from `hintsRemaining`, `hintBank`, `mercyHintReady` (`freeLeft` is 0 when mercy).
   - `fun isRepeatHint(glowingId: Int?, activeArrowIds: List<Int>): Boolean`.
   - `fun restartNeedsConfirm(totalArrows: Int, remainingArrows: Int): Boolean = remainingArrows < totalArrows`.
3. `praise.xml`: add the two word-art strings. All `strings.xml`: add the keys of section 6.
4. `FailSheet.kt`: build the layout from `FailSheetRules.plan` (`adAvailable` = today's `shouldShowAdRevive(...)`). The title comes from the band (`praise_so_close`, `praise_good_start`, `praise_have_another_go`). Every button keeps its `logFailSheetAction` call (`revive_ad`, `revive_coins`, `retry`, `home`); Retry still calls `vm.restart()`.
5. `GameViewModel.kt`, fail path:
   - Compute `FailSheetRules.plan` there, with `cleared = e.totalArrowsCount - e.remainingArrowsCount`, the same `adAvailable` rule as the sheet and `prefs.coins`.
   - Log `REVIVE_OFFERED` only when `plan.showCoin` is true. It sends nothing in 1.0.x, and this keeps the number true when the commit is ported to 1.1.0. `LEVEL_FAILED` does not change.
   - Call `praiseDirector.onFail` and `playPraiseAudioAndLog` only for `CLOSE`. Delete `GameUiState.failPraise`, the local `failPraiseText` and their writes (the compiler lists them). `PraiseDirector` does not change.
6. `StatusRow.kt`: in both rows `of = Scoring.MAX_HEARTS`, and remove `|| state.maxHeartsThisRun > 3` from both `compactChain` lines. Then delete `maxHeartsThisRun` from `GameUiState` and `gameState` if nothing else reads it.
7. `GameViewModel.hint()`: after `onGameInteraction()` and before the mercy branch, if `isRepeatHint(hintArrowId, e.board.activeArrows.map { it.id })`, call a new private `repeatHintGlow(id)`: `music.hintPing()`, `feedback.tap()`, cancel `hintJob`, start the same `HINT_MS` job; then return. No analytics and no `saveRun`.
8. `Pills.kt`: add `bottomTag: String? = null` to `RoundAction`, drawn inside its outer `Box` as in 3.3. Other callers stay as they are.
9. `GameDock.kt`: badge = saved; `bottomTag` = `hint_free_left`, or `hint_free_badge` for mercy, or null; new screen-reader text; labels per 3.6 (the pulse scale stays on the circle). Restart calls `vm.requestRestart()`.
10. `GameViewModel.kt`: add `GameUiState.showRestartConfirm = false` and, at the end of the class:
    - `requestRestart()`: return if there is no engine, or loading, `outcome != null`, `failed`, `e.isFailed` or `e.isLevelCompleted`. If `!restartNeedsConfirm(...)`, call `restart()`. Else `feedback.tap()`, cancel `idleGlowJob`, set `showRestartConfirm = true`, `idleGlow = false`.
    - `confirmRestart()`: clear the flag, `restart()`.
    - `dismissRestartConfirm()`: clear the flag, `feedback.tap()`, `scheduleIdleGlow()`.
    - Add `showRestartConfirm` to both `hasOverlay` lines. Clear it in `launchBoard`, `selectTab`, `goHomeToTab` and the saved-board open path that U1 added.
    - Do not change `restart()` or `replay()`.
11. New `RestartSheet.kt` (3.5) with a `BackHandler`. In `GameScreen.kt`, next to the `HintOfferSheet` line: `if (state.showRestartConfirm) RestartSheet(vm)`. That place serves phone and wide layouts.
12. **Toasts.** U3 added `toastHeld` in `NavRules.kt`. Add one more condition to it, `restartSheetUp: Boolean = false`, and pass `state.showRestartConfirm` from `GlobalToastHost`.
13. `HintOffer.kt`: the body comes from `HintOfferRules.body`. Show the coin button only when the ad button is shown (as today, disabled if poor) or coins are 80 or more.
14. Run `./gradlew testDebugUnitTest lintDebug`, then `./gradlew assembleRelease`. Fix the code, never a test.

## 6. Strings

`values/praise.xml`, English only, `translatable="false"` (decision D4):

| Key | English | New |
|---|---|---|
| `praise_good_start` | Good start! | new |
| `praise_have_another_go` | Have another go! | new |

`values/strings.xml`, plus de, es, ja, ko, pt-rBR, tr:

| Key | English | New |
|---|---|---|
| `fail_try_again_line` | Look for an arrow with a clear path. | new |
| `hint_free_left` (plurals) | one: %1$d free · other: %1$d free | new |
| `a11y_hint_free_and_saved` | Hint, %1$d free on this board, %2$d saved | new |
| `restart_confirm_title` | Start this board again? | new |
| `restart_confirm_body` | The arrows you cleared will come back. | new |
| `restart_confirm_keep` | Keep playing | new |
| `restart_confirm_again` | Start again | new |
| `need_hints_body_coins` | Get 1 hint with %1$d coins. | new |
| `need_hints_body_free` | Each new board starts with %1$d free hints. Clear boards to earn coins. | new |

No existing key changes. Reused: `fail_cleared_of`, `fail_keep_progress`, `fail_retry`, `revives_left`, `hint`, `grid`, `restart`, `hint_free_badge`, `tip_mercy`, `a11y_coins`, `a11y_hint_button`.

## 7. Settings, Remote Config and analytics

No new setting, pref, Remote Config key or event. `fail_sheet_action` keeps its values. `praise_shown` fires for a fail only in the CLOSE band. `revive_offered` fires only when a revive is on the sheet.

## 8. Tests

The existing tests stay unchanged and pass.

| Test (file) | Proves |
|---|---|
| `failBand_boundaries` (`FailSheetRulesTest`) | 0/11 NOTHING; 3/11 START; 4/11 and 3/10 GOOD; 6/10 GOOD; 7/10 and 11/13 CLOSE; 1/13 START |
| `plan_nothingCleared_noRingNoRevive` | 0 cleared with 500 coins: no ring, no revive, Retry primary |
| `plan_poorWithoutAds_hidesRevive` | 8/11, 147 coins, no ad: no revive, Retry primary |
| `plan_closeAndAffordable_reviveFirst` | 8/11, 150 coins: coin revive, Retry not primary |
| `plan_belowSeventy_retryPrimaryReviveKept` | 4/11, 500 coins: Retry primary and coin revive |
| `plan_adAvailablePoor_showsBoth` | ad available, 0 coins, 8/11: `showAd` and `showCoin` |
| `plan_noRevivesLeft` | `revivesUsed == maxRevives`: no revive |
| `hintOfferBody_matchesWhatIsOffered` (`ui/overlays/HintOfferRulesTest`, new) | ad → AD; no ad with 80 → COINS; with 79 → NEXT_BOARD |
| `hintBadge_savedIsAlwaysTheBank` (`ui/game/DockRulesTest`, new) | (free 3, bank 2) → saved 2, free 3; (0, 0) → 0, 0; mercy → free 0, mercy true |
| `repeatHint_onlyWhileTheArrowIsOnTheBoard` (`DockRulesTest`) | null → false; id in the list → true; id gone → false |
| `restartConfirm_onlyAfterFirstEscape` (`DockRulesTest`) | (11, 11) false; (11, 10) true |
| `revive_neverNeedsMoreThanThreeSlots` (`GameEngineTest`) | after each of three revives `heartsLeft == 2`, never above `Scoring.MAX_HEARTS` |
| `toast_waitsUnderTheRestartSheet` (`ui/nav/`, with U3's toast test) | held for the Restart sheet; not held when nothing is up |

`AllStringsTranslatedTest` passes.

## 9. Prove it

Save under `evidence/1.0.6/U4/`. In a debug build, a long press on the hearts makes a wrong tap and a long press on the arrows chip makes an escape.

1. `01-fail-nothing.png`: 0 cleared.
2. `02-fail-good-rich.png`: a middle board with 150+ coins, Retry on top.
3. `03-fail-close-rich.png`: 70%+ with 150+ coins, filled revive on top.
4. `04-fail-close-poor.png`: 70%+ under 150 coins, no revive.
5. `05-fail-small-largetext.png`: 360 × 640 dp, font 1.3, Turkish or German; scroll so that both ends are shown reachable.
6. `06-revived-hearts.png`: 2 full, 1 empty, chip still says "Chain ×0".
7. `07-home-hints.png` and `08-dock-hints.png`: the same saved number; the tag "3 free".
8. `09-hint-twice.mp4`: two taps; the tag drops once; finish the board and show one hint counted.
9. `10-restart-confirm.png`, `11-restart.mp4`: no escape restarts at once; after one escape it asks; Keep playing keeps the board; Start again resets; Retry on the fail sheet does not ask. Also revive, clear one arrow and tap Restart at once: the toast does not cover the sheet.
10. `12-dock-largetext-tr.png`, `12-dock-largetext-de.png`, `12-dock-largetext-es.png`: 360 × 640 dp, system font 2.0 plus Larger text; the Turkish one with the tag showing.
11. `13-dock-landscape-tablet.png`: tag and labels not clipped.
12. `14-hint-offer-poor.png` and `15-hint-offer-coins.png`.
13. `16-test-output.txt`: the test, lint and release build results.

## 10. Done when

- [ ] No fail state shows "0/11", or "So close!" below 70%.
- [ ] No greyed revive button appears in 1.0.6.
- [ ] The coin balance is on the fail sheet.
- [ ] Never more than three heart slots.
- [ ] Home and the bulb badge always show the same number.
- [ ] A second Hint tap on a glowing hint costs nothing.
- [ ] Dock Restart after an escape asks; Retry never does.
- [ ] The hint offer never mentions a video it does not show.
- [ ] No dock label or tag is cut at 360 dp with the largest text.
- [ ] Seven locales complete; all tests pass; no new dependency or permission.
- [ ] One commit for this spec; evidence saved and the self-check written.

**When this spec is done**, run checks A1–A13 of `specs-1.1.0/SELF-CHECK.md` in the notes repo, with these changes: the branch is `internal/v1.0.6-vc10`; the evidence folder is `evidence/1.0.6/U4/`; A9 (ads) does not apply to the offline build; for A4, the strings script reads only S1–S8, so compare section 6 by hand and do not edit the script. Write the result to `specs-1.0.6/reviews/U4-self-check.md` in the notes repo and report "U4 done, self-check passed" with the branch, the commit, the evidence folder and the self-check file.

## 11. Risks and decisions

**Settled, build as written**

| Topic | Decision |
|---|---|
| The greyed first revive (F08). Level 2 players have 147 coins | Hide a revive the player cannot take. No economy change. |
| "Revives left on this board" (C05 suggested dropping it) | Kept when a revive shows, as the approved fail screen has it. |
| Restart: confirm or Undo | Confirm, only after the first escape (3.5). The approved mock-up has none; the audit asked for one. |
| The bulb badge changes from the total (S5) to the saved hints, with a "free" tag | As 3.3. |
| The "So close!" voice | Only at 70% and up; silent below (no new clips). |
| Dock label and tag text stop growing at 18 dp and 16 dp | Keeps words whole on a 360 dp phone; the labels are still larger than normal text. |

**Risks**
- A player with 150+ coins who is used to "revive first" now sees Retry first below 70%. Intended.
- A new player sees "0" on the bulb with "3 free" under it. Intended: 0 is what is saved.
- After the app is closed, a resumed board can show fewer free hints than before, because the count is rebuilt from all hints used (saved and mercy hints too). This is today's behaviour and the tag makes it visible. Not changed here.
- With labels on, the dock is taller than the 98 dp toast position, so a toast covers part of the dock for about 2 seconds.
- The tag and labels add height to the dock: screenshots 5, 12 and 13 must show no clipping.
- The widths in 3.3 and 3.6 are worked out from the code, not measured on a device. If a word still breaks in screenshot 12, report it; do not shrink below these limits on your own.

**Decisions for Ajay** (the bold default is built unless he says otherwise)

Approved by Ajay on 26 Dec 2026 ("Go with all the defaults"): every default below is the decision.

1. Revive when nothing was cleared: **hidden, because Retry gives three hearts free.** In 1.1.0 this also removes the ad offer at 0 cleared. Other choice: show it.
2. Words under the dock icons (the approved design has none): **only with Larger text or font 1.3 and up.** Other choices: always, or never.
