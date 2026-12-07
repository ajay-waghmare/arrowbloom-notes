# S6 Self-Check (WP-4: Hubs, Daily Bloom and Coming Back)

- **Branch:** `feat/v1.1-engagement-upgrade` (base `b1d2de1`)
- **Commit:** pushed on `feat/v1.1-engagement-upgrade` (see `git log -1`)
- **Evidence folder:** `ArrowBloom/evidence/1.1.0/S6/`

## Passed (A / B Checks Executed)
- **A1 Scope:** Split `HubScreens.kt` into `ui/hubs/{GardensScreen,CalendarScreen,QuestsScreen,ShopScreen,NotifAskSheet,GardenRows,MonthGrid,QuestClaimRules}.kt`; updated `StreakRules.kt`, `DailyBloom.kt`, `ReviewAndNotif.kt`, `PlayBillingHost.kt`, `Prefs.kt`, `HomeReveal.kt` (upgrading `daily_cleared_once`), `Analytics.kt`, `GameViewModel.kt`, `MainActivity.kt`, `AppNavHost.kt`, `HomeCards.kt`, `SettingsScreen.kt` (reminder time picker), `Pills.kt` (underlined `GhostButton`), all 7 `strings.xml` files, and S6 unit tests. `scope.txt` recorded.
- **A3/A4 Strings & Translations:** Added 49 new S6 keys, updated 10 changed keys, and deleted retired keys (`claim_2x_ad`, `shop_free_coins`, `shield_ready`) across all 7 locales (`en`, `de`, `es`, `ja`, `ko`, `pt-rBR`, `tr`).
  - `check-spec-strings.js ... HEAD S1,S2,S3,S4,S5,S6`: `S1: 14 ok`, `S2: 15 ok`, `S3: 2 ok`, `S4: 30 ok`, `S5: 8 ok`, `S6: 59 ok`, **`RESULT: pass (0 WARN)`** (`evidence/1.1.0/S6/check-strings.txt`).
  - `AllStringsTranslatedTest`: `1/1` passed.
- **A5–A8 Kotlin Compile, Unit Tests, Lint, R8 Build:**
  - `:app:testDebugUnitTest` & `:app:testReleaseUnitTest`: **`149` tests (`148` passed, `0` failed, `1` pre-existing skipped in `PuzzleGeneratorTest`)** (`evidence/1.1.0/S6/tests.txt`).
    - New/extended S6 tests: `StreakRulesTest` (`11/11`), `DailyShareTextTest` (`1/1`), `WinBackPlanTest` (`3/3`), `NotifCardRulesTest` (`1/1`), `NotifAskRulesTest` (`1/1`), `ReturnGiftTest` (`1/1`), `ReviewRulesTest` (`1/1`), `MonthGridTest` (`1/1`), `GardenRowsTest` (`1/1`), `ClaimAllTest` (`1/1`).
  - `:app:lintDebug` & `:app:lintRelease`: **`0` errors**. Zero Kotlin compiler warnings across the entire module.
  - `:app:assembleRelease` (R8 minification + resource shrinking): **PASSED** (`app-release.apk`, `10,078,306` bytes).
- **A13 Secret / PII / Path Scan:** `0` matches across `app/src` and `evidence/` (`evidence/1.1.0/S6/a13-scan.txt`).

## Not verified (Queued for Claude Live AVD / Device Handoff per Ajay's 2026-12-07 Directive)
- Pixel 8 API 35 live emulator captures (`gardens.png`, `calendar.png`, `quests.png`, `shop.png`, `gardens-open.mp4`, `calendar-de.png`, `repair.mp4`, `quests-claim-all.png`, `shop-preview.mp4`, `notif-ask.png`, `notif-lock.png`, `reminder-opened.txt`).
