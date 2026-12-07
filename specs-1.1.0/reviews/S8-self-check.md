# S8 Self-Check (`feat/v1.1-engagement-upgrade` @ `f9cda74`)

- **Branch & Commit:** `feat/v1.1-engagement-upgrade` @ `f9cda74` (base `13683cd`), pushed to `origin/feat/v1.1-engagement-upgrade`.
- **Evidence folder:** `arrowbloom-notes/specs-1.1.0/evidence/1.1.0/S8/`

## Automated Verification Passed
1. **Unit tests (`:app:testDebugUnitTest`, `:app:testReleaseUnitTest`):** `BUILD SUCCESSFUL` — `159` tests (`158` passed, `0` failed, `1` pre-existing skip in `PuzzleGeneratorTest`). Added `WindowClassTest` (`2/2`) and `OrientationRuleTest` (`1/1`); `AllStringsTranslatedTest` passed (`1/1`).
2. **Lint (`:app:lintDebug`, `:app:lintRelease`):** `BUILD SUCCESSFUL`, `0` errors.
3. **R8 Release Build (`:app:assembleRelease`):** `BUILD SUCCESSFUL`, `app-release.apk` (`10,149,442` bytes).
4. **String Parity (`check-spec-strings.js` S1..S8):** `S8: 1 keys checked, 1 ok` (`tablet_level_sub` across all 7 locales), `RESULT: pass (1 WARN — pre-existing S7 de cel_chip_level)`.
5. **DEX Audit (`dexdump.txt`):** `dexdump -d` across all `.dex` in `app-release.apk` (`before` & `after`) confirms `0` calls in `com.aweagle.arrowbloom.*`, `0` calls to `setNavigationBarDividerColor`, and only `4` AndroidX calls inside `androidx.activity.EdgeToEdgeApi26` (`Ld/q;`) & `EdgeToEdgeApi29` (`Ld/s;`). Checked `1.10.1`..`1.13.0` AAR bytecode via `javap -c` — even `1.13.0` `EdgeToEdgeApi35` still emits `setStatusBarColor(0)`/`setNavigationBarColor(0)` and requires Kotlin `2.0.21`, so `activity-compose:1.9.0` is kept per S8 §3.4 & §11.
6. **Diff & Secret Hygiene (`A13`):** `0` secrets, ad-unit IDs, personal emails, or local machine paths (`evidence/1.1.0/S8/a13-scan.txt`, `scope.txt`). Zero modifications to `main` or `release/2026-10-20-line-arrows`.

## Not Verified (Handed to Claude / Emulator & Instrumented Test Checklist)
Per Ajay's `2026-12-07` velocity instruction (skip slow local SwiftShader AVD runs and hand visual device checks to Claude):
- Pixel Tablet AVD (`2560 × 1600`, landscape & portrait): `tablet-game.png` vs `img/tablet.png`, `tablet-portrait.png`, `tablet-home.png` (2 columns, `1120 dp` max, `BloomNavRail`), `tablet-gardens.png`, `tablet-celebration.png` (2-col landscape), `tablet-fail.png` (centered dialog).
- Pixel Fold AVD: `fold.mp4` (folded game -> unfold mid-board preserving run/zoom -> rotate -> fold back to portrait).
- Multi-window & cutouts: `split-screen.png` (50% split, `< 480 dp` height compact praise strip for 1.2 s), `cutout-landscape.png` (`WindowInsets.safeDrawing` clearing display cutout + nav bar on both sides), Chromebook mouse hover (highlight without sightline; click taps), `phone-rotate.txt` on Pixel 8 (stays portrait at runtime), and Play Console advisories screenshot after `1.1.0` internal bundle upload.
- Compose/Robolectric UI test (`S8 §8` item 3: compose `GameScreen` at `1280 × 800 dp` vs `360 × 780 dp` finding board/hearts/dock): `ui-test-junit4` / `robolectric` is not yet wired in `app/build.gradle.kts`, so unit-level `WindowClassTest` + `OrientationRuleTest` ran on JVM while full Compose node-tree UI test is handed to Claude / CI instrumented test pass.
