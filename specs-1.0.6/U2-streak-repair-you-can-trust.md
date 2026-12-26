# U2 · Streak repair you can trust

> **For Gemini**
> - **Build:** 1.0.6 (versionCode 10), branch `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (commit `f9e59dd`).
> - **Order:** U1, U2, U3, U4, U5 on the one branch. Start U2 after U1 is committed. Read the "contract with U1" in section 2 first.
> - **One commit:** all of U2 (code, strings, tests, evidence) is one self-contained commit, so it can be ported on its own later.
> - **Rule AB-001:** no new dependency, no new permission, no SDK. The manifest keeps only VIBRATE.
> - **Findings:** audit of 26 Dec 2026, A2 = F01, F02, N01, V01.
> - **Size:** M.

## 1. Why

After one missed day without a shield, the Home Daily card says "You missed yesterday. Play it now to keep your streak." Its button plays **today**, and clearing today ends the streak. The Calendar's main button does the same. The only repair is a dashed past-day cell that nothing points to, and on the 1st of a month it is on the previous month's page.

A repair also depends on a flag held in memory. Restart, "Retry the board", Replay or a killed app drop it. The day is then recorded as cleared, the cell can no longer be tapped, and Home and Calendar keep asking for a repair that cannot be done.

The fix: the **date** decides a repair, and the main button says and does the same thing.

**The rule.** Clearing yesterday's board while the streak state is `REPAIRABLE` always repairs the streak. It does not matter how the board was opened, restarted or restored.

## 2. Scope

**In**
- Repair decided from the date. The `repair` flag is removed.
- "Repair streak" as the one main button on the Home Daily card and on the Calendar, opening yesterday's board.
- A confirm step before today's board while a repair is open.
- Correct streak numbers while a repair is open, and on the celebration.
- The repair celebration leads on to today's board.

**Out**
- The streak rules themselves: shield at 7 days, one missed day, repair free, window ends at local midnight.
- Saving and restoring runs, including a repair run after a killed app (U1 does this; U2 only proves it).
- Archive prices, repeat-clear rewards, milestones on a repair, reminders, a "tomorrow" line.
- The month grid (`MonthGrid.kt`) does not change.
- The dashed repair day gets no legend entry in 1.0.6, and a screen reader keeps reading it with today's text (`a11y_day_missed`: the date, "not played"). Do not add a string for it.
- `versionCode` and `versionName` (release step).

**Files you own**
- `app/src/main/java/com/aweagle/arrowbloom/ui/hubs/NewStreakDialog.kt` (new).

**Files you touch** (paths below are under `app/src/main/java/com/aweagle/arrowbloom/` unless they start with `app/`)
- `data/StreakRules.kt`, `ui/GameViewModel.kt`, `ui/home/HomeCards.kt`, `ui/hubs/CalendarScreen.kt`, `ui/overlays/Celebration.kt`, `ui/game/GameScreenWide.kt`.
- `app/src/main/res/values*/strings.xml` (seven files).
- `app/src/test/java/com/aweagle/arrowbloom/data/StreakRulesTest.kt`.
- `app/src/test/java/com/aweagle/arrowbloom/data/RunSlotsTest.kt` (made by U1).

**From earlier specs:** U1 only (two saved runs, `RunRules`, `RunSlots`, `clearRun()`, `savedDailyToday`). U2 needs nothing from U3, U4 or U5, and builds and ships without them.

**Contract with U1**
1. The Daily saved run keeps the board's date (`SavedRun.dateSeed`). No repair flag is saved, and none is needed.
2. U1 already keeps a Daily run dated today, or dated yesterday while the streak is `REPAIRABLE` (`RunRules.keptSeeds`, `RunSlots.daily`), and reopens it through `startDaily(date)`. U2 adds no second rule and no restore code.
3. `startDaily(D)` resumes D's saved run if there is one. Otherwise it starts D's board.
4. Restart, "Retry the board" and Replay empty that date's slot (`clearRun()` in `replay()`) and start the same date's board afresh. Keep that, and add no other save.
5. `GameUiState.savedDailyToday` (from U1) says whether today's Daily has a saved run.
6. There is one Daily slot (U1 rules 3.2). The first move on today's board replaces a saved repair run. A repair run never replaces a saved run of today.
7. U1 keeps `dailyRepairRun` and `startDaily(date, repair)`. U2 removes both.

## 3. The design

**Pictures.** The subsections below link to pictures of the new states (gallery: [`img/README.md`](img/README.md)). Where a picture and section 3 differ, section 3 wins. The pictures show an example player: Daily Bloom #48, kept streak 11, Level 47, 1,240 coins, 7 saved hints. (Yesterday's board is then #47, and the repaired streak is 12.) Those numbers, and "#68" and "5-day streak" in the text below, are only examples. The app shows the player's own data.

### 3.1 What each state offers

`REPAIRABLE` means: the last Daily clear was the day before yesterday, no shield can cover yesterday, and yesterday has not been repaired.

| State | Main button (Home card and Calendar) | Today's board | Copy |
|---|---|---|---|
| Repair open | **Repair streak**: opens yesterday's board | Quiet text action "Play today instead", then the confirm (3.4) | `streak_repair_line` |
| Just repaired | Today's board (U1's button) | The normal button; clearing it makes the streak one day longer | Celebration "Streak saved!"; then the existing "Play today to make it N" |
| Shield covers yesterday | Today's board (unchanged) | Unchanged; clearing it spends the shield | After the clear, existing `shield_used`: "Streak shield used: you missed a day, your streak survived" |
| Streak ended | Today's board (unchanged) | Unchanged; clearing it starts at 1 | Existing `streak_start`: "Clear today's Bloom to start a streak" |
| Done today | "Done" pill (unchanged) | Unchanged | Unchanged |

Before the repair, today's board is never removed. It only asks first. After the player confirms and clears today's board, the streak is 1, the repair is gone, and the normal "streak ended, new streak" screens apply. Opening today's board and leaving it without clearing changes nothing: the repair stays open.

### 3.2 Home Daily card, repair open

**Picture:** [`img/home-repair.png`](img/home-repair.png).

| Element | Spec |
|---|---|
| Header | Unchanged: "DAILY BLOOM #68" (today's number). |
| Line | The existing faded flame and text row. Text `streak_repair_line` "Play yesterday's Bloom to keep your 5-day streak." 12 sp, `TextSecondary`. In this state it has no line limit (2 today), so it is never cut. |
| Main button | The existing filled Daily button (accent, 24 dp radius, at least 48 dp). Text `streak_repair_button` "Repair streak", 15 sp ExtraBold, up to 2 lines (`maxLines = 2`; today it is 1 with an ellipsis). It reads this even when a run is already saved, and it resumes that run if it is yesterday's. |
| Today link | 4 dp below: centred text "Play today instead", 13 sp SemiBold in the Daily accent, at least 48 dp high, full card width. It wraps to as many lines as it needs (no `maxLines`, no ellipsis) and is never cut. No fill, no border. |

The streak pill at the top of Home (`HomeCapsuleRow`) stays hidden while a repair is open, as today: it is drawn only when `dailyStreak > 0`, and `dailyStreak` is 0 in this state. No code change.

### 3.3 Calendar, repair open

**Picture:** [`img/calendar-repair.png`](img/calendar-repair.png).

- **Streak card:** the title shows the streak the player can still keep ("5-day streak"), not "0-day streak", with the flame in `HeartRed`. The line under it is `streak_repair_line`. "Next milestone" uses the same number: a kept streak of 11 shows "Next milestone: 30 days" (the milestones are 7, 30 and 100).
- **Main button:** the block "Today primary action" moves to directly under the streak card **in this state only**, so it is visible without scrolling. It holds a `PrimaryPill` "Repair streak" and, below it, the "Play today instead" text action (14 sp Bold, accent, centred, at least 48 dp). The two sit in one inner `Column` with no extra gap, so they count as one block in the screen's 12 dp spacing.
- **Dashed cell:** unchanged in the grid. Tapping it shows the existing date card, with a `SoftPill` "Repair streak" in place of the old primary pill. There is one primary button on the screen.
- **1st of a month:** the button opens yesterday's board whichever month is shown. The player does not need to page back. The dashed cell is on the previous month's page.
- **Scrolling:** with the block moved up, the last week of the month and the legend may need a scroll on a 360 × 800 dp phone. That is accepted, even though the picture shows them without one. Do not shrink the 48 dp day cells.
- In every other state the Calendar keeps its order and buttons (as U1 left them).

The "Play today instead" action on both screens is a clickable `Text`, like the `unlock_day_ad` row in `CalendarScreen.kt`. Do **not** use the design `TextAction`: its text is white, for coloured grounds, and would not show here.

### 3.4 Confirm before today's board

**Picture:** [`img/new-streak-confirm.png`](img/new-streak-confirm.png).

A `Dialog` (`androidx.compose.ui.window.Dialog`) holding a `BloomCard` (20 dp corners, 24 dp padding, up to 480 dp wide, with at least 20 dp free at each side), in the Daily garden theme.

| Element | Spec |
|---|---|
| Title | `new_streak_title` "Start a new streak?", Nunito 900, 24 sp, Ink, centred |
| Body | 8 dp below: `new_streak_body` "If you clear today's Bloom first, your streak starts again at 1.", 16 sp, `TextSecondary`, centred |
| Primary | 16 dp below: `PrimaryPill` "Repair streak": closes the dialog and opens yesterday's board |
| Secondary | 8 dp below: `SoftPill` "Play today" (existing `daily_play_short`): closes the dialog and opens today's board |

Back or a tap outside closes it and does nothing. The column scrolls with Larger text. It shows every time while the repair is open; there is no "do not ask again". It stays open after a tablet rotation.

### 3.5 Repair run and celebration

**Picture:** [`img/cel-streak-saved.png`](img/cel-streak-saved.png).

- The board of yesterday plays as any Daily board. Its chip shows yesterday's number. Restart, "Retry the board", Replay and reopening the app all keep it a repair, because it is still yesterday's board.
- The celebration keeps "Streak saved!" (`praise_streak_saved`), with no share. The card's streak row shows the new length ("6-day streak").
- Main pill: `daily_play` "Play today's Bloom" (white, 56 dp, with the chevron **before** the text, as on "Next level" in 1.0.5). It opens today's board. `WhitePill` has only a leading slot for an icon; do not change it.
- Bottom row: "Calendar" and "Home". Replay is removed from this variant only.

### 3.6 Midnight

The window ends at local midnight, as today. A board that is yesterday's **at the moment it is cleared** repairs, if the streak is `REPAIRABLE` then. This includes a board started before midnight and finished after it. A repair run finished after midnight is two days old: it does not repair. Its celebration shows the flame row with "Clear today's Bloom to start a streak" in place of a number, and no "Next milestone".

## 4. Today in the code (`f9e59dd`)

| What | Where | Line today |
|---|---|---|
| Playing today after a missed day resets | `data/StreakRules.kt:31` | `else -> Outcome(1, usedShield = false, resetShield = true)` |
| When a repair is open | `data/StreakRules.kt:59` | `gap == 2L && repairUsedForDay != today - 1L -> StreakState.REPAIRABLE` |
| Home repair line | `ui/home/HomeCards.kt:364` | `stringResource(R.string.streak_repair_line)` |
| Its line limit | `ui/home/HomeCards.kt:371` | `maxLines = 2,` |
| Home streak pill is hidden at 0 | `ui/home/HomeCards.kt:165` | `if (state.reveal.dailyAndChest && state.dailyStreak > 0) {` |
| Home resume check | `ui/home/HomeCards.kt:379` | `val resumingDaily = state.hasSavedRun && state.savedRunMode == RunMode.DAILY` |
| Home button plays today | `ui/home/HomeCards.kt:394` | `if (resumingDaily) vm.playOrContinue() else vm.startDaily()` |
| Its text limit | `ui/home/HomeCards.kt:416` | `maxLines = 1,` |
| Calendar day cell height | `ui/hubs/CalendarScreen.kt:135` | `val dayCellHeight = if (wc.width == WidthClass.EXPANDED) 56.dp else 48.dp` |
| Calendar gap between blocks | `ui/hubs/CalendarScreen.kt:152` | `verticalArrangement = Arrangement.spacedBy(12.dp),` |
| Calendar flame tint | `ui/hubs/CalendarScreen.kt:223` | `tint = if (state.dailyStreak > 0) HeartRed else TextMuted,` |
| Calendar title number | `ui/hubs/CalendarScreen.kt:229` | `text = res.getQuantityString(R.plurals.streak_days, state.dailyStreak, state.dailyStreak),` |
| Calendar repair line | `ui/hubs/CalendarScreen.kt:236` | `state.streakState == StreakRules.StreakState.REPAIRABLE -> stringResource(R.string.streak_repair_line)` |
| Calendar next milestone | `ui/hubs/CalendarScreen.kt:249` | `val milestone = QuestClaimRules.nextMilestone(state.dailyStreak)` |
| The milestones | `ui/hubs/QuestClaimRules.kt:22` | `private val MILESTONES = listOf(7, 30, 100)` |
| Calendar button plays today | `ui/hubs/CalendarScreen.kt:397` | `onClick = { vm.feedback.tap(); vm.startDaily(today) },` |
| The only repair entry | `ui/hubs/CalendarScreen.kt:418` | `vm.startDaily(sel, repair = true)` |
| Screen-reader text of the dashed day | `ui/hubs/CalendarScreen.kt:474` | `else -> stringResource(R.string.a11y_day_missed, formattedDate)` |
| The transient flag | `ui/GameViewModel.kt:276` | `private var dailyRepairRun: Boolean = false` |
| The `repair` parameter | `ui/GameViewModel.kt:553` | `fun startDaily(date: LocalDate = LocalDate.now(), repair: Boolean = false) {` |
| Flag set on each start | `ui/GameViewModel.kt:554` | `dailyRepairRun = repair` |
| Restart and Replay drop it | `ui/GameViewModel.kt:691` | `if (mode == RunMode.DAILY) startDaily(dailyDate) else startLevel(engine?.levelNumber ?: prefs.currentLevel)` |
| Repair needs the flag | `ui/GameViewModel.kt:1021` | `val isRepairClear = dailyRepairRun &&` |
| Celebration streak number | `ui/GameViewModel.kt:1080` | `streak = prefs.dailyStreak,` |
| Screen streak is 0 while repairable | `ui/GameViewModel.kt:2024` | `dailyStreak = streak,` |
| Celebration streak row | `ui/overlays/Celebration.kt:722` | `res.getQuantityString(R.plurals.streak_days, outcome.streak, outcome.streak)` |
| Celebration next milestone | `ui/overlays/Celebration.kt:734` | `val nextM = PraiseDirector.STREAK_MILESTONES.firstOrNull { it > outcome.streak }` |
| Repair celebration variant | `ui/overlays/Celebration.kt:782` | `outcome.mode == RunMode.DAILY && outcome.isRepair -> {` |
| Its main pill is Home | `ui/overlays/Celebration.kt:784` | `text = stringResource(R.string.nav_home),` |
| Its icon today | `ui/overlays/Celebration.kt:785` | `leading = Icons.Filled.Home,` |
| Its bottom row offers Replay | `ui/overlays/Celebration.kt:851` | `if (outcome.isRepair) {` |
| The chevron on "Next level" | `ui/overlays/Celebration.kt:802` | `leading = Icons.AutoMirrored.Filled.KeyboardArrowRight,` |
| Wide game screen number | `ui/game/GameScreenWide.kt:386` | `text = res.getQuantityString(R.plurals.streak_days, state.dailyStreak, state.dailyStreak),` |
| Wide game screen milestone | `ui/game/GameScreenWide.kt:392` | `val nextM = PraiseDirector.STREAK_MILESTONES.firstOrNull { it > state.dailyStreak }` |

U1 changes `GameViewModel.kt`, `HomeCards.kt` and `CalendarScreen.kt` first, so line numbers there will move and some lines will differ (the two Home lines at 379 and 394, and line 691). The quoted text is from `f9e59dd`.

## 5. Build steps

1. **Pure rules** in `data/StreakRules.kt`. Add new members at the end of the object. Do not change `advance`, `current`, `state` or `repair`.
   - `repairs(boardDay, lastDay, today, streak, shieldUsed, repairUsedForDay): Boolean` = `boardDay == today - 1` and `state(...) == REPAIRABLE`.
   - `keptStreak(lastDay, today, streak, shieldUsed, repairUsedForDay): Int` = `streak` when the state is `ACTIVE`, `SHIELDED` or `REPAIRABLE`, else 0.
2. **Repair by date** in `GameViewModel.finishBoard`: `isRepairClear = StreakRules.repairs(dayEpoch, prefs.lastDailyDay, todayEpoch, prefs.dailyStreak, prefs.streakShieldUsed, prefs.streakRepairDay)`. Delete `dailyRepairRun` in all its places (including the ones U1 kept) and the `repair` parameter of `startDaily`. Keep the rest of the repair branch.
3. **No restore work.** Do not add the Daily run to `restoreSavedRun` (after U1 it loads only the Level run). After the flag is removed, check that `startDaily(yesterday)` still reaches U1's resume step (memory, then slot, then new).
4. **New entry point** `fun repairStreak()`: work out the state from prefs for `LocalDate.now()` at the tap, not a remembered date. If it is `REPAIRABLE`, call `startDaily(LocalDate.now().minusDays(1))`. If it is not (midnight passed while the screen was open), only refresh the screen (`refreshHome`), so it shows the true state.
5. **Kept streak:** add `keptStreak: Int = 0` to `GameUiState` and set it in `refreshHome`. Pass it as the argument of `streak_repair_line` at **both** call sites (`HomeCards.kt:364` and `CalendarScreen.kt:236`). Use it in the Calendar streak card (flame tint at 223, title at 229, next milestone at 249) and in the wide game screen's Daily card (`GameScreenWide.kt:386` and `392`). Leave `dailyStreak` and every other use of it alone.
6. **Celebration number:** in `finishBoard`, set `Outcome.streak` (and the `streak` passed to `DailyBloom.shareText`) to `StreakRules.keptStreak(...)` computed **after** the prefs are updated. In `Celebration.kt`, when `outcome.streak == 0`, show `streak_start` (allow 2 lines) and hide the next milestone.
7. **`NewStreakDialog.kt`** (3.4): a composable with `onRepair`, `onPlayToday`, `onDismiss`. The caller keeps the open state in `rememberSaveable`, and closes it before it runs an action. Open the `Dialog` with `DialogProperties(usePlatformDefaultWidth = false)` and give the card `Modifier.padding(horizontal = 20.dp).widthIn(max = 480.dp)`; with the default, the platform picks the width. `BloomCard` aligns its content to the start, so give the title and the body `Modifier.fillMaxWidth()` and `textAlign = TextAlign.Center`.
8. **Home card** (3.2): when `state.streakState == REPAIRABLE`, the button calls `vm.feedback.tap()` and `vm.repairStreak()`, and the text action opens the dialog. "Play today" in the dialog calls `vm.startDaily()`, which resumes today's saved run by itself (U1). In this state, remove the line limit of the repair line, give the button's text `maxLines = 2`, and give the "Play today instead" text no `maxLines` and no `overflow`. In other states keep U1's card unchanged.
9. **Calendar** (3.3): move the action block in the repair state, put the `PrimaryPill` and the text action in one inner `Column` with no `verticalArrangement` gap, add the dialog, and change the date card's repair pill to a `SoftPill` "Repair streak" calling `vm.repairStreak()`.
10. **Repair celebration** (3.5): add the function below after `replay()`. The main pill stays a `WhitePill`, with the text `daily_play` and `leading = Icons.AutoMirrored.Filled.KeyboardArrowRight` in place of the Home icon. It calls `vm.logCelebrationAction("next", elapsedMs())`, `vm.feedback.tap()`, then `vm.playDailyFromCelebration()`. U3 uses the same function: it must exist only once.

    ```kotlin
    fun playDailyFromCelebration() {
        val closed = _uiState.value.outcome ?: return
        startDaily()
        onCelebrationClosed(closed)
    }
    ```

    Remove the `if (outcome.isRepair)` Replay branch so the row shows Calendar and Home. If the reminder sheet or the review prompt appears, it sits over today's board, as after "Next level"; this is accepted.
11. Strings (section 6), tests (section 8), evidence (section 9).

## 6. Strings

Gemini adds de, es, ja, ko, pt-rBR and tr. `AllStringsTranslatedTest` must pass. Word the translations of `streak_repair_line` so that they read correctly with 1 as well as with larger numbers.

| Key | English | Change |
|---|---|---|
| `streak_repair_button` | Repair streak | new |
| `daily_play_today_instead` | Play today instead | new |
| `new_streak_title` | Start a new streak? | new |
| `new_streak_body` | If you clear today's Bloom first, your streak starts again at 1. | new |
| `streak_repair_line` | Play yesterday's Bloom to keep your %1$d-day streak. | changed (now has a number) |
| `streak_repair_play` | (remove from all seven files) | retired |

Reused: `daily_play`, `daily_play_short`, `streak_start`, `shield_used`, `streak_done_today`, `streak_play_to_extend`, `streak_next_milestone`, `nav_calendar`, `nav_home`, the `streak_days` plurals, and `praise_streak_saved` (word art, not translated). Escape apostrophes as the files already do.

## 7. Settings, Remote Config and analytics

No new setting, pref, Remote Config key or event. `streak_repair_day` keeps its meaning. `streak_repair_offered`, `streak_repaired` and `celebration_shown(kind = repair)` keep firing from the same places. No SDK is added: the testers' build stays offline.

## 8. Tests

Add to `data/StreakRulesTest.kt`. Use real dates through `toEpochDay()` where a date matters.

| Test | What it proves |
|---|---|
| `repairsWhenYesterdayIsClearedWhileRepairable` | the rule, with no flag |
| `doesNotRepairForTodayOrOlderDays` | today and two days ago never repair |
| `doesNotRepairWhenShieldCoversOrAlreadyRepaired` | `SHIELDED` and a used repair stay as they are |
| `repairWindowEndsAtMidnightForARunningBoard` | the same board day repairs on day D and not on D+1 |
| `boardStartedBeforeMidnightRepairsAfterIt` | today's board finished after midnight counts as yesterday |
| `keptStreakShowsSavedLengthWhileRepairable` | 5 while `current` gives 0 |
| `keptStreakIsZeroOnceEnded` | `BROKEN` and `NONE` give 0 |

Add to U1's `data/RunSlotsTest.kt`, with `FakeSharedPreferences`:

| Test | What it proves |
|---|---|
| `yesterdaysRepairRunSurvivesProcessDeath` | save a DAILY run with yesterday's seed; a new `RunSlots` over the same prefs returns it from `daily(RunRules.keptSeeds(today, true))`, and `StreakRules.repairs` is true for that day |
| `keptSeedsAcrossMonthStart` | `keptSeeds(1 Jan 2027, true)` holds `20261231` |

The case "yesterday's run is not kept when not repairable" is already U1's `daily_yesterday_keptOnlyWhileRepairable`. Restart, Retry and Replay pass the same date to the same rule, so they need no flag to test; section 9 records them on a device. The existing tests stay unchanged. Run `./gradlew testDebugUnitTest lintDebug`, then `./gradlew assembleRelease`.

## 9. Prove it

Use a debug build on an emulator where you can set the date (turn automatic time off; an image with `adb root`). Seed a streak by clearing the Daily on two days in a row, then move the date forward by two days. Clear the app's data between scenarios, and put the date back afterwards. Save under `evidence/1.0.6/U2/`:

- `home-repair.png` and `calendar-repair.png` at 360 × 640 dp, and both again with Larger text: the button is visible without scrolling on the Calendar, and no line is cut.
- `home-repair-800.png`, `calendar-repair-800.png` and `streak-saved-800.png` at 360 × 800 dp, the size of the pictures. On the Calendar, also scroll to the end: the last week and the legend can be reached.
- `confirm.png`: the dialog, at 360 × 800 dp.
- `repair.mp4`: the kept streak is 2. Home, "Repair streak", clear, "Streak saved!" shows 3, "Play today's Bloom", clear, it shows 4.
- `repair-restart.mp4`: Restart mid-run, then clear: repaired.
- `repair-retry.mp4`: lose three hearts, "Retry the board", clear: repaired.
- `repair-killed.mp4`: start with no saved run of today's board. "Repair streak", let a few arrows escape, `adb shell am force-stop` for the app, reopen, "Repair streak" resumes the same arrows, clear: repaired.
- `first-of-month.png` and `first-of-month.mp4`: date set to 1 Jan 2027 with the last clear on 30 Dec; the button opens 31 Dec's board and repairs.
- `play-today-instead.mp4`: confirm "Play today", clear: "1-day streak", no repair offered afterwards.
- `back-out.mp4`: open today's board, leave without clearing: the repair is still offered.
- `shield.png`: the celebration with `shield_used` (seed a 7-day streak, skip one day).
- `ended.png`: Calendar after two missed days.
- `upgrade.mp4`: build 1.0.5 (`internal/v1.0.5-vc9`) and your build as debug builds on the same machine (the debug package has its own id). On 1.0.5, start a repair, press Restart, clear (this records the day without repairing). Install your build over it on the same day: "Repair streak" is offered and works.
- `tests.txt`.

**Self-check.** Run checks A1 to A13 of `specs-1.1.0/SELF-CHECK.md` (notes repo) with these changes:
- `<base>` is the commit U2 started from (U1's commit). Evidence paths are `evidence/1.0.6/U2/`.
- A2: the work is on `internal/v1.0.6-vc10` (not `feat/v1.1-engagement-upgrade`), and the build files and the manifest gain no dependency, SDK or permission.
- A4: `AllStringsTranslatedTest` plus a hand check of section 6. Do not run `check-spec-strings.js`; it reads only the S1 to S8 specs.
- A5: compare the screenshots with section 3 of this spec and with its pictures in `specs-1.0.6/img/`. Where a picture and section 3 differ, section 3 wins.
- A9 (ads) does not apply to the offline build.

Write the result to `specs-1.0.6/reviews/U2-self-check.md` in the notes repo. Then tell Ajay: "U2 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.

## 10. Done when

- [ ] Clearing yesterday's board while repairable repairs, after a plain open, Restart, Retry, Replay and a killed app.
- [ ] While repairable, Home and Calendar each have one main button, "Repair streak", which opens yesterday's board.
- [ ] Today's board cannot be opened from Home or Calendar during a repair without the confirm.
- [ ] On Home, "Play today instead" wraps to as many lines as it needs and is never cut, also with Larger text.
- [ ] No screen shows "0-day streak" while a repair is open.
- [ ] The repair celebration leads to today's board.
- [ ] The screens match section 3 and the pictures; where the two differ, section 3 is followed.
- [ ] It works on the 1st of a month.
- [ ] `dailyRepairRun`, the `repair` parameter and `streak_repair_play` are gone.
- [ ] The tests of section 8 and the whole suite pass, lint has 0 errors, the release build succeeds.
- [ ] No new dependency or permission; the manifest is unchanged.
- [ ] All evidence of section 9 is saved, and the self-check is written.

## 11. Risks and decisions (the default is in bold)

| Risk or question | Decision |
|---|---|
| Today's board while a repair is open: confirm, or lock it until the repair? | **Confirm. Nothing is locked.** |
| The repair celebration's main pill changes from Home to "Play today's Bloom", and Replay is removed there. | **Change it: today's board is the next thing to do.** |
| The Calendar action block moves up in the repair state only. | **Move it, so the button is seen.** |
| A board of today is half played (only possible after "Play today instead") and the player then repairs. The repair board is not saved while today's run is in the slot. | **Accept for 1.0.6: today's board is kept; after the app closes the repair starts from a new board and still repairs.** |
| With a shield waiting, clearing yesterday from the Calendar (paid unlock) does not stop the shield being spent on today. Not in the audit's findings. | **Leave as it is; note for later.** |
| The phone's date can be changed to repair again. | **Accept: offline game, no server.** |
| A repair that reaches 7, 30 or 100 days shows no milestone moment. | **Leave as it is.** |

**Decisions for Ajay:** none. Every default above is approved as written.
