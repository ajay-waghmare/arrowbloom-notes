# U1 · Never lose a run: one saved run per mode

> **For Gemini**
> - **Release:** testers' update 1.0.6 (versionCode 10). Branch `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (commit `f9e59dd`).
> - **Offline build:** no new dependency, permission or SDK (rule AB-001).
> - **Order:** first of U1 to U5 on this branch. U1 is a must-have for 1.0.6 and ships on its own.
> - **Commits:** the version commit of step 0, then one self-contained commit for U1, so it can be ported to 1.1.0.
> - **Size:** M.

## 1 · Why

A player loses a half-finished board today in three ways (audit A1: D01, D02, F11):

1. With an unfinished Daily Bloom, "Play Level N" on Home opens the Daily board, even after the app is closed.
2. There is one save slot. Opening the Daily throws away a half-done level, even if no arrow is tapped.
3. Tapping the current level tile in Gardens starts the level again.

After U1, Level and Daily each keep their own run, and every button opens what its label says.

## 2 · Scope

**In**
- Two saved runs (Level, Daily), moved over from the old single slot.
- One resume rule for every entry point.
- Button labels that match what opens.
- Unit tests for the rules.
- The branch and its version number (step 0).

**Out**
- Streak repair rules, the "Repair streak" button and the repair line (U2).
- A confirm step on Restart, hints, celebration and fail-sheet layout (other specs).
- Any new string, setting or screen.

**Files you own**
- `app/src/main/java/com/aweagle/arrowbloom/data/RunSlots.kt` (new)
- `app/src/test/java/com/aweagle/arrowbloom/data/RunSlotsTest.kt` (new)

**Files you touch** (under `app/src/main/java/com/aweagle/arrowbloom/`)
- `data/Prefs.kt`
- `ui/GameViewModel.kt`
- `ui/home/GardenCard.kt`
- `ui/home/HomeCards.kt`
- `ui/home/DayZeroHome.kt`
- `ui/hubs/CalendarScreen.kt` (one label)
- `ui/hubs/GardensScreen.kt` (one label)
- `app/build.gradle.kts` (version only, in its own commit)

`data/RunCodec.kt` does not change in U1. The saved-run text format stays.

**From earlier specs:** none. U1 needs nothing from U2 to U5.

## 3 · The design

No layout, colour or size changes (nothing to measure in dp). Only which board opens, and a few button labels that use strings the app already has.

**Pictures.** 3.4 links to a picture of Home (gallery: [`img/README.md`](img/README.md)). Where a picture and section 3 differ, section 3 wins. The picture shows an example player: Daily Bloom #48, an 11-day streak, Level 47, 1,240 coins, 7 saved hints. Those numbers are only examples: the app shows the player's own data. The board preview on Home may be the half-done board or the full one (section 11).

### 3.1 Two slots

| Slot | Pref key | Holds |
|---|---|---|
| Level | `saved_run_level` | one `SavedRun` with `mode = LEVEL` |
| Daily | `saved_run_daily` | one `SavedRun` with `mode = DAILY` |

A board's **key** is its mode plus the level number (Level) or the date seed (Daily).

### 3.2 When a slot is written

A run is written after an escape, blocked tap, revive or hint, and when the app goes to the background, as today. It is written only if all of these hold:

1. The run has at least one entry in `escapeOrder` (an escape, a blocked tap or a revive; a hint alone adds none). In this spec, "has a move" means this. **A board with no move never writes a slot.**
2. Level: the run is for the current level, or the slot does not hold a run of the current level. So replaying an old level never overwrites the half-done current level.
3. Daily: the run's date is today, or yesterday while the streak is repairable. An older archive day is not saved (today it is also dropped at the next launch).
4. Daily: yesterday's run never overwrites a saved run of today.

### 3.3 When a slot is emptied

A slot is emptied **only if it holds the same key** as the board in question.

| Event | Effect |
|---|---|
| Board cleared | that key's slot is emptied |
| Board failed (no hearts) | that key's slot is emptied; a revive writes it again, as today |
| Restart, "Retry the board", Replay | that key's slot is emptied, then a new board starts |
| A saved run cannot be rebuilt | its slot is emptied, and a new board starts |
| Day changes | a Daily run of another day is ignored, unless it is yesterday's and the streak is repairable. The Level run is kept |
| Another board is opened | nothing is emptied |

### 3.4 What opens

**Picture:** [`img/home-continue.png`](img/home-continue.png).

"Open level N" and "open the Daily of date D" follow the same three steps:

1. The board now in memory has that key, has a move, and is not cleared or failed: show it as it is.
2. Else the slot holds a usable run with that key: rebuild it from the slot.
3. Else: start a new board.

| Entry point | Opens | Label |
|---|---|---|
| Home main button (`GardenCard`) and its board preview | the saved Level run, else the current level | "Continue Level N" when a Level run is saved, else "Play Level N" |
| Day-0 Home button and its accessibility action | same as above | "Continue Level N" when saved, else "Play Level 1" |
| Home Daily card | today's Daily, resumed if saved | "Continue" when today's Daily run is saved, else "Play today"; "Done · n★" unchanged |
| Calendar primary button | today's Daily, resumed if saved | "Continue" when saved, else "Play Daily Bloom #n"; "Done · n★" unchanged |
| Calendar repair day (yesterday) | yesterday's Daily, resumed if saved | unchanged |
| Calendar older day (coins) | as today; an archive run is not saved | unchanged |
| Gardens tile, current or older | that level, resumed if saved | unchanged |
| Gardens endless button | the current level, resumed if saved | "Continue Level N" when the saved run is the current level, else "Play Level N" |
| Celebration "Next level", garden complete | level N+1, resumed if it was saved | unchanged |
| Celebration "Replay" | a new board | unchanged |
| App relaunch | opens on Home as today; nothing opens by itself | labels come from the slots |

The first row says what a tap on the button or on the preview opens. The preview itself shows the half-done board when that run is in memory, else the full current-level board (section 11).

### 3.5 What a resumed board looks like

As after a relaunch today: the escaped arrows are gone, hearts and hints match the saved taps, and there is no coach tip.

## 4 · Today in the code

All paths are under `app/src/main/java/com/aweagle/arrowbloom/` unless they start with `app/`. Lines are at `f9e59dd`; the quoted text is the anchor.

| What | path:line | Quoted line |
|---|---|---|
| One slot | `data/Prefs.kt:398` | `var savedRun: String?` |
| Its key | `data/Prefs.kt:424` | `private const val KEY_RUN = "saved_run"` |
| State: any run | `ui/GameViewModel.kt:188` | `val hasSavedRun: Boolean = false,` |
| State: its mode | `ui/GameViewModel.kt:189` | `val savedRunMode: RunMode? = null,` |
| State: its level | `ui/GameViewModel.kt:190` | `val savedRunLevel: Int = 1,` |
| Restore at start | `ui/GameViewModel.kt:340` | `restoreSavedRun()` |
| No mode check | `ui/GameViewModel.kt:515` | `if (e != null && !e.isLevelCompleted && !e.isFailed && _uiState.value.hasSavedRun) {` |
| Ad preload on continue | `ui/GameViewModel.kt:526` | `adHost.preloadRewarded("near_fail")` |
| Level start is always new | `ui/GameViewModel.kt:533` | `fun startLevel(level: Int) {` |
| Daily start is always new | `ui/GameViewModel.kt:553` | `fun startDaily(date: LocalDate = LocalDate.now(), repair: Boolean = false) {` |
| Board reset | `ui/GameViewModel.kt:586` | `private fun launchBoard(runMode: RunMode, lvl: Int, dDate: LocalDate, board: Board, diff: Difficulty) {` |
| Writes with no move (in `launchBoard`) | `ui/GameViewModel.kt:610` | `saveRun()` |
| Preview guard | `ui/GameViewModel.kt:669` | `if (s.currentLevel == nextLvl && s.nextBoardPreview == null && !s.hasSavedRun) {` |
| Replay | `ui/GameViewModel.kt:689` | `fun replay() {` |
| Replay starts again | `ui/GameViewModel.kt:691` | `if (mode == RunMode.DAILY) startDaily(dailyDate) else startLevel(engine?.levelNumber ?: prefs.currentLevel)` |
| Restart is Replay | `ui/GameViewModel.kt:697` | `replay()` |
| Failed: slot emptied | `ui/GameViewModel.kt:851` | `prefs.savedRun = null` |
| Cleared: slot emptied | `ui/GameViewModel.kt:951` | `prefs.savedRun = null` |
| Home reads the engine | `ui/GameViewModel.kt:1916` | `val saved = e != null && !e.isLevelCompleted && !e.isFailed && e.escapeOrder.isNotEmpty()` |
| Preview of a saved level | `ui/GameViewModel.kt:1977` | `saved && mode == RunMode.LEVEL && e != null -> cropBoardForPreview(e.board)` |
| State filled | `ui/GameViewModel.kt:2000` | `savedRunLevel = e?.levelNumber ?: current,` |
| Single writer | `ui/GameViewModel.kt:2062` | `if (e.isLevelCompleted \|\| e.isFailed \|\| _uiState.value.outcome != null) { prefs.savedRun = null; return }` |
| Restore reads the slot | `ui/GameViewModel.kt:2076` | `val run = RunCodec.decode(prefs.savedRun) ?: return` |
| Old Daily dropped | `ui/GameViewModel.kt:2078` | `if (run.mode == RunMode.DAILY && run.dateSeed != DailyBloom.seedFor(today)) { prefs.savedRun = null; return }` |
| Empty run dropped | `ui/GameViewModel.kt:2083` | `if (e.isLevelCompleted \|\| e.isFailed \|\| e.escapeOrder.isEmpty()) { prefs.savedRun = null; return }` |
| Repairable state | `data/StreakRules.kt:59` | `gap == 2L && repairUsedForDay != today - 1L -> StreakState.REPAIRABLE` |
| Home label | `ui/home/GardenCard.kt:217` | `val resumingLevel = state.hasSavedRun && state.savedRunMode == RunMode.LEVEL` |
| Home button | `ui/home/GardenCard.kt:228` | `vm.playOrContinue()` |
| Daily card state | `ui/home/HomeCards.kt:379` | `val resumingDaily = state.hasSavedRun && state.savedRunMode == RunMode.DAILY` |
| Daily card button | `ui/home/HomeCards.kt:394` | `if (resumingDaily) vm.playOrContinue() else vm.startDaily()` |
| Daily card label | `ui/home/HomeCards.kt:413` | `text = if (resumingDaily) stringResource(R.string.continue_run) else stringResource(R.string.daily_play_short),` |
| Day-0 label | `ui/home/DayZeroHome.kt:90` | `val playLevel1Label = stringResource(R.string.play_level, 1)` |
| Day-0 button | `ui/home/DayZeroHome.kt:309` | `vm.playOrContinue()` |
| Gardens tiles | `ui/hubs/GardensScreen.kt:365` | `onPlay = vm::startLevel,` |
| Gardens endless label | `ui/hubs/GardensScreen.kt:315` | `text = stringResource(R.string.play_level, state.currentLevel),` |
| Gardens endless button | `ui/hubs/GardensScreen.kt:317` | `onClick = { vm.startLevel(state.currentLevel) },` |
| Calendar today label | `ui/hubs/CalendarScreen.kt:396` | `text = stringResource(R.string.daily_play_number, state.dailyNumber),` |
| Calendar today | `ui/hubs/CalendarScreen.kt:397` | `onClick = { vm.feedback.tap(); vm.startDaily(today) },` |
| Calendar repair | `ui/hubs/CalendarScreen.kt:418` | `vm.startDaily(sel, repair = true)` |
| Version code | `app/build.gradle.kts:21` | `versionCode = 9` |
| Version name | `app/build.gradle.kts:22` | `versionName = "1.0.5"` |

Every read and write of the saved run: `Prefs.savedRun` (declared at 398); `GameViewModel` writes at 851, 951, 2062, 2063; reads at 2076; clears at 2078, 2083. `saveRun()` is called at 403 (background), 414 (cleared view model), 435 (tab change), 455 (go Home), 610 (new board), 792 (escape), 856 (blocked), 920 (revive), 1285 (hint). `playOrContinue()` is called from `GardenCard.kt` (153, 228), `DayZeroHome.kt` (186, 309) and `HomeCards.kt` (394).

## 5 · Build steps

0. **Branch and version.** Create `internal/v1.0.6-vc10` from `origin/internal/v1.0.5-vc9` (`f9e59dd`). In `app/build.gradle.kts` set `versionCode = 10` and `versionName = "1.0.6"`. Commit it alone as `release: 1.0.6 (vc10)`. Everything below goes into one further commit.

1. **`data/Prefs.kt`.** Add `var levelRun: String?` (key `saved_run_level`) and `var dailyRun: String?` (key `saved_run_daily`), with the same get/set pattern as `savedRun`. Keep `savedRun`: it is now read only by the migration, and an existing test uses it.

2. **`data/RunSlots.kt`.** Pure logic over `Prefs`, `RunCodec` and `java.time.LocalDate`. No Android imports.

```kotlin
enum class OpenFrom { MEMORY, SLOT, NEW }

object RunRules {
    /** Date seeds whose Daily run is still worth keeping. */
    fun keptSeeds(today: LocalDate, repairable: Boolean): Set<Long>
    /** Same mode, and same level (LEVEL) or same date seed (DAILY). */
    fun matches(run: SavedRun, mode: RunMode, level: Int, dateSeed: Long): Boolean
    /** The rules of 3.2. */
    fun mayWrite(existing: SavedRun?, incoming: SavedRun, currentLevel: Int,
                 todaySeed: Long, keptSeeds: Set<Long>): Boolean
    /** The three steps of 3.4. */
    fun openFrom(memoryMatches: Boolean, slotMatches: Boolean): OpenFrom
}

class RunSlots(private val prefs: Prefs) {
    fun migrate()
    fun level(): SavedRun?                        // null unless mode LEVEL and escapeOrder not empty
    fun daily(keptSeeds: Set<Long>): SavedRun?    // null unless mode DAILY, moves, seed kept
    fun save(run: SavedRun, currentLevel: Int, todaySeed: Long, keptSeeds: Set<Long>)
    fun clear(mode: RunMode, level: Int, dateSeed: Long)
}
```

Use `DailyBloom.seedFor` for seeds. In `mayWrite`, an `existing` Daily run whose seed is not in `keptSeeds` counts as empty.

3. **`migrate()`.** If `prefs.savedRun` is null, do nothing. Else decode it with `RunCodec.decode`. If it decodes and has a move, put the text in `levelRun` or `dailyRun` by its mode, only if that new slot is empty. Then set `prefs.savedRun = null` in every case. Running it twice changes nothing.

4. **`GameViewModel`, helpers.** Add `private val runs = RunSlots(prefs)`. Add one private function that returns the kept seeds. `repairable` is `StreakRules.state(prefs.lastDailyDay, today.toEpochDay(), prefs.dailyStreak, prefs.streakShieldUsed, prefs.streakRepairDay) == StreakRules.StreakState.REPAIRABLE`. Add `private fun clearRun()` that empties the slot for the key of the board in memory (`mode`, `engine.levelNumber`, `dailyDate`); it does nothing when there is no engine.

5. **Writing.** `saveRun()`: if the engine is cleared or failed, call `clearRun()` and return. Else call `runs.save(...)` with the same `SavedRun` as today. Drop the `outcome != null` test (a board with an outcome is a cleared board). Lines 851 and 951 call `clearRun()`. **Delete the `saveRun()` call in `launchBoard` (line 610).**

6. **Restore one run.** Extract from `restoreSavedRun()` a function that takes a `SavedRun` and a date and returns the engine and difficulty, or null when the result is cleared, failed or has no move. It builds the board with `DailyBloom.board(date)` or `PuzzleGenerator.generateLevel(run.level)`, then calls `e.restore(...)`. The caller empties that slot when it gets null. Do not use `LocalDate.now()` for a Daily run; use the date that was asked for.

7. **At start.** `restoreSavedRun()` calls `runs.migrate()`, then loads only the Level run into the engine (as today: set `mode`, `difficulty`, `engine`, `boardSeq` and `hintsRemaining`, without changing screen), so the Home preview still shows the half-done board. The Daily run is loaded only when it is opened.

8. **Open level / open Daily.** Keep the names and signatures of `startLevel` and `startDaily`; they now follow 3.4. This way Gardens, Calendar, Next level and the Daily card need no call-site change.
   - `startLevel` still sets `dailyRepairRun = false`, and `startDaily` still sets `dailyRepairRun = repair`, in all three cases.
   - **MEMORY:** cancel `loadJob`; set `screen = GAME`, `isLoadingBoard = false`, `idleGlow = false`, `outcome = null`, apply `gameState`; call `scheduleIdleGlow()`.
   - **SLOT:** show the loading state and build the board off the main thread, as the new-board path does. Restore with the function of step 6. If it returns null, empty that slot and go on as NEW. Else set `mode`, `dailyDate` (the date asked for), `difficulty` and `engine`. Then reset as `launchBoard` does: cancel `hintJob`, `praiseDueJob`, `praiseClearJob`, `clearVoiceJob`, `completeJob`; `praiseDirector.onBoardStart()`; `boardSeq++`; for a Level run `prefetchNextLevel(level + 1)`. Apply `gameState` with `screen = GAME`, `isLoadingBoard = false`, `hintArrowId = null`, `escapeEvent = null`, `blockedEvent = null`, `outcome = null`, `praise = null`, `failPraise = null`, `showHintOfferDialog = false`, `coach = null`, `coachTapMarker = null`, `tutorial = false`, `hasCoachZone = false`, `guidedArrowId = null`, `guideHandArrowId = null`, `heartGlow = null`, `idleGlow = false`, `hintsRemaining = (HINTS_PER_BOARD - run.hintsUsed).coerceAtLeast(0)`, `mercyHintReady = false`. Then `idleGlowTracker.onBoardStarted(boardSeq, SystemClock.elapsedRealtime())` and `scheduleIdleGlow()`. Do not log start events and do not add to `gamesPlayed`.
   - **NEW:** as today.
   - After MEMORY and after SLOT, run the near-fail ad preload check that is in `playOrContinue` today (move it into one private function).

9. **`playOrContinue()`** becomes `startLevel(runs.level()?.level ?: prefs.currentLevel)`.

10. **Replay and Restart.** `replay()`: start with `val e = engine ?: return` (so a second tap while the board loads does nothing). Keep `closedOutcome`. Read the level number and `dailyDate`, call `clearRun()`, set `engine = null`, then call `startDaily(date)` or `startLevel(level)`. `restart()` still calls `replay()`.

11. **State.** Replace `hasSavedRun`, `savedRunMode` and `savedRunLevel` with `savedLevelRun: Int? = null` and `savedDailyToday: Boolean = false`. In `refreshHome`, fill them from the slots, not from the engine: `runs.level()?.level`, and `runs.daily(...)?.dateSeed == DailyBloom.seedFor(todayDate)`. Line 669 uses `s.savedLevelRun == null`. The preview branch at 1977 crops `e.board` only when the board in memory is the saved Level run and has a move.

12. **Labels.**
    - `GardenCard.kt`: `continue_level` with `state.savedLevelRun` when it is not null, else `play_level` with `state.currentLevel`.
    - `DayZeroHome.kt`: the same choice, with `play_level, 1` as the fallback. The button text and the accessibility action share it.
    - `HomeCards.kt`: `resumingDaily = state.savedDailyToday`; the button's `onClick` calls `vm.startDaily()` in both states.
    - `CalendarScreen.kt`: in the not-done branch, show `continue_run` when `state.savedDailyToday`.
    - `GardensScreen.kt` endless button: `continue_level` when `state.savedLevelRun == state.currentLevel`.

13. **Process death.** Nothing else is needed: every move writes its slot, the app starts on Home, and the labels come from the slots.

### What later specs can rely on

U1 is complete without them.

- `GameUiState.savedLevelRun` and `GameUiState.savedDailyToday` say what is saved.
- A Daily run dated yesterday survives a closed app while the streak is `REPAIRABLE` (`RunRules.keptSeeds`, `RunSlots.daily`) and reopens through `startDaily(date)`. In U1 the way to it is the existing Calendar repair button.
- There is one Daily slot. The first move on today's board replaces a saved repair run. A repair run never replaces a saved run of today.
- U1 saves no repair flag and does not change the run format.
- `replay()` empties the slot through `clearRun()`; no other code path needs to.

## 6 · Strings

No new key and no changed text. Reused: `continue_level` ("Continue Level %1$d"), `play_level` ("Play Level %1$d"), `continue_run` ("Continue"), `daily_play_short` ("Play today"), `daily_play_number` ("Play Daily Bloom #%1$d"). The six other locales already hold them; `AllStringsTranslatedTest` must still pass.

## 7 · Settings, Remote Config and analytics

No setting, no Remote Config key, no event. A resumed board logs no `level_start`, `daily_start` or `game_start`, as a relaunch does today. New prefs: `saved_run_level`, `saved_run_daily`.

## 8 · Tests

`data/RunSlotsTest.kt`, with `FakeSharedPreferences`. Build every saved-run string with `RunCodec.encode` (no hand-typed text), and use Level 4 or higher for runs that must survive, because a later spec changes the boards of Levels 2 and 3.

| Test | Proves |
|---|---|
| `migrate_levelRunMovesToLevelSlot` | an old level run is kept, the old key is removed |
| `migrate_dailyRunMovesToDailySlot` | same for the Daily |
| `migrate_dropsGarbageAndRunsWithNoMove` | bad or empty text leaves both slots empty |
| `migrate_twice_changesNothing` | safe to repeat |
| `save_noMove_leavesSlotUntouched` | opening a board loses nothing |
| `save_daily_keepsLevelRun` | the two modes are independent |
| `save_oldLevel_doesNotReplaceCurrentLevelRun` | replaying level 5 keeps level 9 |
| `save_currentLevel_replacesOlderRun` | the current level always saves |
| `save_archiveDay_isNotSaved` | only today, or a repairable yesterday |
| `save_yesterday_doesNotReplaceToday` | today's run is protected |
| `daily_yesterday_keptOnlyWhileRepairable` | the day-change rule, both sides |
| `clear_onlyMatchingKey` | clearing level 5 keeps level 9; clearing an old day keeps today |
| `openFrom_memoryThenSlotThenNew` | the order in 3.4 |
| `levelButton_ignoresDailyRun` | with only a Daily run saved, `level()` is null, so the button gets the current level |

`RunCodecAndPrefsTest` passes unchanged. Run `./gradlew testDebugUnitTest lintDebug` and the release build.

## 9 · Prove it

Save under `evidence/1.0.6/U1/` in the app repo, from the debug build on the Pixel 8 AVD (API 35, 360 × 800 dp).

| File | Shows |
|---|---|
| `01-level-half.png` | a current level with a few arrows gone |
| `02-daily-half.png` | then the Daily with a few arrows gone |
| `03-home-both.png` | Home: "Continue Level N" and "Continue" on the Daily card |
| `04-level-resumed.png` | the Level button opens the board of `01` |
| `05-after-kill.png` | after `adb shell am force-stop`, both labels are still there |
| `06-gardens-tile.mp4` | tapping the current tile resumes |
| `07-open-daily-no-move.mp4` | open the Daily, tap nothing, go Home: the level run is still there |
| `08-restart.mp4` | Restart on the level gives a new board and leaves the Daily run |
| `09-old-level.mp4` | play two arrows of an older level: the current level still resumes |
| `10-upgrade.mp4` | install 1.0.5, leave a level (4 or higher) half-done, install 1.0.6 over it: it resumes |
| `tests.txt` | test counts and the build result |

For `10-upgrade.mp4`, build both `internal/v1.0.5-vc9` and this branch as debug builds on the same machine and install the second over the first (`adb install -r`). The debug build has its own package name, so debug cannot be installed over release.

**Self-check.** Then run checks A1 to A13 of `specs-1.1.0/SELF-CHECK.md` (notes repo) with these changes:

- The branch is `internal/v1.0.6-vc10`, and the base is `f9e59dd`.
- A1 and A11: every evidence path is `evidence/1.0.6/U1/`.
- A2: passes when the work is on `internal/v1.0.6-vc10` and the build files and manifest have no new dependency, SDK or permission. The version change of step 0 is expected.
- A4: `AllStringsTranslatedTest` only (U1 adds no string; do not run `check-spec-strings.js`).
- A5: compare the screenshots with section 3.4 of this spec, and `03-home-both.png` also with `specs-1.0.6/img/home-continue.png`. Where the picture and section 3 differ, section 3 wins.
- A9 (ads) does not apply to the offline build.

Write the result to `specs-1.0.6/reviews/U1-self-check.md` in the notes repo. Then tell Ajay: "U1 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.

## 10 · Done when

- [ ] Level and Daily runs are kept at the same time, also after the app is killed.
- [ ] "Play Level N" or "Continue Level N" never opens a Daily board.
- [ ] Opening a board and tapping nothing changes no slot.
- [ ] The current Gardens tile resumes.
- [ ] Every label in 3.4 matches what opens.
- [ ] A half-done run from 1.0.5 survives the update.
- [ ] Clear, fail, Restart and Replay empty only their own run.
- [ ] All tests of section 8 and the existing suite pass, lint has 0 errors, the release build is OK.
- [ ] No new dependency, permission, SDK or string.
- [ ] `versionCode` is 10 and `versionName` is 1.0.6, in their own commit; U1 is one further commit.
- [ ] Every file of section 9 is saved and the self-check is written.

## 11 · Risks and decisions

| Point | Decision |
|---|---|
| Replaying an older level while the current level is half-done | **The current level's run is kept; the replay is not saved past the app closing, and opening another board drops it.** |
| Only an older level is half-done | **Home says "Continue Level 3" and resumes it, as today. The current level is reached from Gardens.** |
| Paid archive days | **Not saved, as they are already dropped at the next launch today. Opening another board drops them.** |
| Coins for an archive day still in memory | **Unchanged: tapping the coin button again charges again, as today. The board is now kept instead of reset.** |
| Home preview after a Daily or an old-level replay | **It may show the full current-level board rather than the half-done one. The run itself is safe.** |
| Restart on a repair board | **Unchanged: the repair mark is lost, as today.** |
| Level number from an older generator | **No change: the save header already drops such saves.** |
| Updating from 1.0.6 back to 1.0.5 | **Not supported (Play does not downgrade).** |

Decisions that need Ajay: **none.**
