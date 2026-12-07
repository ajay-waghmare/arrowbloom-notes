# S5 Self-Check (WP-3: Navigation and the Game Screen)

- **Branch:** `feat/v1.1-engagement-upgrade` (base `d32fb90`)
- **Commit:** pushed on `feat/v1.1-engagement-upgrade` (amended with `check-strings.txt`, see `git log -1`)
- **Evidence folder:** `ArrowBloom/evidence/1.1.0/S5/`

## Passed (A / B Checks Executed)
- **A1 Scope:** Built `ui/nav/{AppNavHost,NavRules,ToastHost}.kt` and `ui/game/{GameTopBar,StatusRow,PraiseZone,GameDock,GameZonesRules,IdleGlowRules}.kt`; updated `GameScreen.kt`, `MainActivity.kt`, `HubScreens.kt` (removed `ArrowBottomNav`, hoisted scroll states), `SettingsScreen.kt` (hoisted scroll state), `Dialogs.kt` (`HeartsRow` update), `ui/design/{Chips,Controls,Glyphs,Pills}.kt`, `GameViewModel.kt`, `Analytics.kt`, all 7 `strings.xml` files, and S5 unit tests. `scope.txt` recorded.
- **A3/A4 Strings & Translations:** Added `a11y_chain` and `a11y_hint_button` (`plurals`), and renamed all 6 "combo" / "in garden" strings (`combo_chip`, `level_in_garden`, `stats_combo`, `quest_reach_combo`, `ach_combo_10`, `ach_combo_25`) across all 7 locales.
  - `check-spec-strings.js ... HEAD S1,S2,S3,S4,S5`: `S1: 14 ok`, `S2: 15 ok`, `S3: 2 ok`, `S4: 30 ok`, `S5: 8 ok`, **`RESULT: pass (0 WARN)`** (`evidence/1.1.0/S5/check-strings.txt`).
  - `AllStringsTranslatedTest`: `1/1` passed.
- **A5–A8 Kotlin Compile, Unit Tests, Lint, R8 Build:**
  - `:app:testDebugUnitTest` & `:app:testReleaseUnitTest`: **`132` tests (`131` passed, `0` failed, `1` pre-existing skipped in `PuzzleGeneratorTest`)** (`evidence/1.1.0/S5/tests.txt`).
    - New S5 tests: `IdleGlowTimerTest` (`6/6`), `GameZonesTest` (`2/2`), `NavTransitionTest` (`2/2`), `ToastOffsetTest` (`1/1`).
  - `:app:lintDebug` & `:app:lintRelease`: **`0` errors**. Zero Kotlin compiler warnings on S5 files.
  - `:app:assembleRelease` (R8 minification + resource shrinking): **PASSED** (`app-release.apk`, `9,783,402` bytes).
- **A13 Secret / PII / Path Scan:** `0` matches across `app/src` and `evidence/` (`evidence/1.1.0/S5/a13-scan.txt`).

## Not verified (Queued for Claude Live AVD / Device Handoff per Ajay's 2026-12-07 Directive)
- Pixel 8 API 35 live emulator captures (`game-l47.png`, `stuck.png`, `l1.png`, `blocked.mp4`, `idle.mp4`, `nav.mp4`, `toast-settings.png`, `larger-text.png`).
- Nexus One 360×640 dp `small-screen.png` capture (compact 56 dp praise zone and 56 dp dock circles).
