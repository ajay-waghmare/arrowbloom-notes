# S4 Self-Check (WP-2: Home and Day 0)

- **Branch:** `feat/v1.1-engagement-upgrade` (base `c84b677`)
- **Commit:** `d32fb90` (pushed to `origin/feat/v1.1-engagement-upgrade`)
- **Evidence folder:** `ArrowBloom/evidence/1.1.0/S4/`

## Passed (A / B Checks Executed)
- **A1 Scope:** Owned Home files (`HomeScreen.kt`, `ui/home/{HomeReveal,HeroBoardController,CoachRules,GardenCardHelpers,DayZeroHome,GardenCard,HomeCards}.kt`), touched `GameViewModel.kt`, `MainActivity.kt`, `GameScreen.kt`, `Prefs.kt`, `ArrowBloomApp.kt`, `Analytics.kt`, 7 `strings.xml` files, and S4 unit tests; zero edits outside S4 scope. `scope.txt` recorded.
- **A3/A4 Strings & Translations:** Added all 28 new S4 keys + updated `brand_arrow`/`brand_bloom` across `values`, `values-de`, `values-es`, `values-ja`, `values-ko`, `values-pt-rBR`, and `values-tr`, and deleted retired keys `coach_tap_arrow`, `coach_keep_going`, `coach_blocked`, and `coins_badge` in all 7 locales.
  - `check-spec-strings.js ... HEAD S1,S2,S3,S4`: `S1: 14 ok`, `S2: 15 ok`, `S3: 2 ok`, `S4: 30 ok`, **`RESULT: pass (0 WARN)`** (`evidence/1.1.0/S4/check-strings.txt`).
  - `AllStringsTranslatedTest`: `1/1` passed.
- **A5–A8 Kotlin Compile, Unit Tests, Lint, R8 Build:**
  - `:app:testDebugUnitTest` & `:app:testReleaseUnitTest`: **`121` tests (`120` passed, `0` failed, `1` pre-existing skipped in `PuzzleGeneratorTest`)** (`evidence/1.1.0/S4/tests.txt`).
    - New S4 tests: `HomeRevealTest` (`4/4`), `HeroBoardControllerTest` (`6/6`), `CoachRulesTest` (`3/3`), `GardenCardTest` (`3/3`), `PrefsTest` (`2/2` including `s4RevealAndHeroPrefs_defaultsAndRoundTrip`).
  - `:app:lintDebug` & `:app:lintRelease`: **`0` errors** (`70` pre-existing warnings, `2` hints). Zero Kotlin compiler warnings on S4 files.
  - `:app:assembleRelease` (R8 minification + resource shrinking): **PASSED** (`app-release.apk`, `9,763,118` bytes).
- **A13 Secret / PII / Path Scan:** `0` matches across `app/src` and `evidence/` (`evidence/1.1.0/S4/a13-scan.txt`).

## Not verified (Queued for Claude Live AVD / Device Handoff per Ajay's 2026-12-07 Directive)
- Pixel 8 API 35 live emulator captures (`day0.png`, `day0-nice.png`, `day0-blocked.png`, `day0-reset.mp4`, `l1-coach.png`, `home-after-l1.png`, `home-after-l3.png`, `home-returning.png`, `home-larger-text.png`).
- `cold-start.txt` (5× cold starts `am start -W` median), `first-tap.txt` (`hero_board_tap` `ms_since_open` in logcat/DebugView), and `talkback.txt` (TalkBack pass on Day 0 & Returning Home).
