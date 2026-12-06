# S8 · Tablets and large screens

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A. Pages 22 (tablets) and 26
>   (build changes). Screen: `img/tablet.png` (1280 × 800 dp, landscape).
> - **Changed 6 Dec (evening):** redrawn for direction A: the board sits straight on the page at the top of its column
>   with the praise under it, and the buttons have no labels.
> - **Fixes:** the three Android 15/16 Play Console advisories noted in S0 (edge-to-edge, deprecated edge-to-edge APIs,
>   orientation lock).
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S7 (it adapts the screens S4–S7 built).
> - **Size:** M.

## 1. Why

Tablet, foldable and Chromebook players get the same store listing as phone players. Today the app is locked to
portrait (`AndroidManifest.xml:42`), so a tablet held sideways shows a phone strip in the middle, and Play Console lists
three advisories against it (S0, section 3.3). The approved tablet screen puts the board on the left and the level,
hearts, chips, chest and dock on the right, so a big screen shows a big board.

This spec removes the lock, clears the advisories, and gives every screen a rule for each width class.

## 2. Scope

**In**
- Window classes and the layout rule for each screen.
- The landscape game layout (`img/tablet.png`).
- Hubs, celebration and sheets on medium and expanded widths.
- Removing the orientation lock; phones stay portrait.
- The edge-to-edge advisories.
- Foldables, multi-window and Chromebooks: resize without losing the run.

**Out**
- Store tablet screenshots for 1.0.1: S0. New 1.1.0 store graphics: after 1.1.0 ships.

**Files you own**
- New: `ui/layout/WindowClass.kt` (pure), `ui/game/GameScreenWide.kt`.

**Files you touch**
- `AndroidManifest.xml` (the activity element), `MainActivity.kt` (orientation rule, insets).
- The screens from S4–S7 for their wide layouts (`HomeScreen`, the hub screens, `GameScreen`, the overlays).
- `app/build.gradle.kts` only if the edge-to-edge fix needs a newer `androidx.activity` (3.4).

## 3. The design

### 3.1 Window classes

```kotlin
// ui/layout/WindowClass.kt (no Android types)
enum class WidthClass { COMPACT, MEDIUM, EXPANDED }          // < 600, 600–839, >= 840 dp
data class WindowClass(val width: WidthClass, val landscape: Boolean) {
    companion object { fun of(widthDp: Int, heightDp: Int): WindowClass }
}
```

Read it from `LocalConfiguration.current` (`screenWidthDp`, `screenHeightDp`) in `Root` and provide it as
`LocalWindowClass`. The activity keeps handling its own configuration changes (`configChanges` stays), so a resize
recomposes and never restarts the run.

### 3.2 The game screen on large screens (`img/tablet.png`)

**EXPANDED and landscape** (a 10-inch tablet held sideways, 1280 × 800 dp):

| Part | Spec |
|---|---|
| Top row | Back (left) and gear (right), 48 dp buttons with 30 dp icons, padding 14 / 22 dp. |
| Board column | 80 dp from the left, 500 dp wide (or 42% of the width, whichever is larger, at most 640 dp). The board sits straight on the page (no card, S5) from 58 dp at the top of the column; the praise zone (84 dp high; word art up to 56 dp, rotated −4°) sits under it and ends at least 24 dp above the navigation inset. The board takes the height between them, with 14 dp above the praise zone. |
| Info column | From 80 dp right of the board column to 70 dp from the right edge: `.k2` "Garden 3 · Lagoon"; "Level 47" in `NunitoBlack` 46 sp; `tablet_level_sub` "%1$d of %2$d · %3$d/%4$d★" in 18 sp; then, 26 dp lower, the status row left-aligned: `HeartsRow(size = 40.dp)`, the arrows-left chip at 48 dp (the ↗ icon 22 dp and the number in 18 sp), the chain chip; then the chest card (`BloomCard`: `ChestIcon(30.dp)`, bar, `chest_to_garden` from S7); then the dock, left-aligned, 64 dp icon-only circles 40 dp apart (S5's content descriptions), 40 dp below the card. Daily: the chest card shows the streak line (S7's Daily row). |

**EXPANDED and portrait, MEDIUM** (tablets held upright, unfolded foldables): the phone layout (S5) centred with a
maximum width of 640 dp; the board may grow to the full height left; dock circles 72 dp.

**COMPACT** (phones): unchanged (S5).

### 3.3 The other screens

| Screen | MEDIUM | EXPANDED |
|---|---|---|
| Day-0 Home (S4) | centred column, max 520 dp | same; the hero board cell grows to 64 dp |
| Home (S4) | centred column, max 640 dp | two columns, max 1120 dp: left = the garden card (the mini board can show 4 rows); right = the Daily and chest pair, then quests, then the contextual cards |
| Gardens, Calendar, Quests, Shop (S6) | centred column, max 640 dp | same, max 720 dp; the Calendar grid cells grow to 56 dp; Gardens tiles stay 5 per row |
| Bottom bar (S5) | full width, items centred in 640 dp | a `NavigationRail` on the left (80 dp wide, same items and badge) instead of the bar |
| Settings (S1) | centred column, max 640 dp | same |
| Celebration (S7) | background full screen; content in a centred 480 dp column | same; in landscape two columns, both centred vertically: left the chip, word art, stars and check line; right the white card, Next and the bottom row |
| Fail sheet, hint offer, permission sheet | centred, max 480 dp wide, anchored to the bottom | centred in the screen (a dialog) |
| Toasts (S5) | centred, max 420 dp | same; the offset follows the rail instead of the bar |

### 3.4 The three advisories

1. **Orientation lock.** Remove `android:screenOrientation="portrait"` from the activity and the
   `LockedOrientationActivity` ignore. Phones keep portrait at run time: in `MainActivity.onCreate` and
   `onConfigurationChanged`, set `requestedOrientation = SCREEN_ORIENTATION_PORTRAIT` when
   `configuration.smallestScreenWidthDp < 600`, else `SCREEN_ORIENTATION_UNSPECIFIED`. An unfolded foldable becomes
   free to rotate; folded again, it goes back to portrait.
2. **Edge-to-edge.** The app already calls `enableEdgeToEdge(` (`MainActivity.kt:50`). Check every screen from S4–S7
   pads for `WindowInsets.safeDrawing` (status bar, navigation bar, display cutout), including in landscape where the
   cutout and the navigation bar sit at the sides.
3. **Deprecated edge-to-edge APIs.** Find every call to `Window.setStatusBarColor`, `setNavigationBarColor` and
   `setNavigationBarDividerColor` in the release bundle: run `dexdump -d` (Android build tools) on the release APK and
   list the calling classes. Remove our own calls. If the calls come from `androidx.activity`'s `enableEdgeToEdge`
   (version 1.9.0 today, `build.gradle.kts:123`), update `androidx.activity` to the first stable version whose release
   notes say it no longer calls them on Android 15+, and note that version in the merge request. Calls left inside
   other libraries (for example ads) are recorded in the evidence; they are not ours to fix.

### 3.5 Resizing, foldables, multi-window, Chromebooks

- A resize mid-board keeps the board, hearts, chain, hint state, zoom level (S3's saveable state) and any open sheet.
- Split screen at 50%: the phone layout at its width; at a height under 480 dp the praise zone hides (praise shows as
  a toast-like strip over the board's bottom edge for 1.2 s).
- Chromebook with a mouse: hover gives the press highlight (S3) without the sightline; a click is a tap. Arrow keys
  are out of scope.
- Keep the splash and the hero board working in landscape.

## 4. Today in the code (`85682bc`)

| What | Where | Line today |
|---|---|---|
| Portrait lock | `app/src/main/AndroidManifest.xml:42` | `android:screenOrientation="portrait"` |
| The activity handles its own changes | `app/src/main/AndroidManifest.xml:44` | `android:configChanges="orientation\|screenSize\|screenLayout\|keyboardHidden"` |
| Lint warnings silenced | `app/src/main/AndroidManifest.xml:45` | `tools:ignore="LockedOrientationActivity,DiscouragedApi">` |
| Edge-to-edge already on | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:50` | `enableEdgeToEdge(` |
| Transparent light bars | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:51` | `statusBarStyle = SystemBarStyle.light(AndroidColor.TRANSPARENT, AndroidColor.TRANSPARENT),` |
| `androidx.activity` version | `app/build.gradle.kts:123` | `implementation("androidx.activity:activity-compose:1.9.0")` |

## 5. Build steps

1. `WindowClass` and `LocalWindowClass`, with tests.
2. Manifest and the run-time orientation rule (3.4 item 1).
3. `GameScreenWide` (3.2), chosen in `GameScreen` when `EXPANDED && landscape`; share every piece with S5's composables
   (top bar, chips, coach and praise zones, board, dock) instead of copying them.
4. The table in 3.3, screen by screen; `NavigationRail` for EXPANDED.
5. Insets pass (3.4 item 2) on every screen, in both orientations, with a cutout emulator.
6. The `dexdump` check (3.4 item 3) and the `androidx.activity` update if needed.
7. Resize tests (3.5), then the proof.

## 6. Strings

| Key | English |
|---|---|
| `tablet_level_sub` | %1$d of %2$d · %3$d/%4$d★ |

Add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass. Everything else reuses S4–S7 keys.

## 7. Settings, Remote Config and analytics

No prefs or Remote Config. Add the user property `window_class` (`compact`, `medium`, `expanded`) set at start and on
change, so every event can be split by screen size.

## 8. Tests

- `WindowClassTest`: 599 → COMPACT, 600 → MEDIUM, 839 → MEDIUM, 840 → EXPANDED; landscape when width > height.
- `OrientationRuleTest` (pure `orientationFor(smallestWidthDp)`): 599 → PORTRAIT; 600 → UNSPECIFIED.
- A Robolectric or Compose UI test that composes `GameScreen` at 1280 × 800 dp and finds the board, the hearts and the
  dock in the wide layout, and at 360 × 780 dp in the phone layout.

## 9. Prove it

Save under `evidence/1.1.0/S8/`:

- `tablet-game.png` on a Pixel Tablet AVD (2560 × 1600, landscape), next to `img/tablet.png`.
- `tablet-portrait.png`, `tablet-home.png`, `tablet-gardens.png`, `tablet-celebration.png`, `tablet-fail.png`.
- `fold.mp4` on a Pixel Fold AVD: play a board folded, unfold mid-board (the run continues, the layout changes),
  rotate, fold again (back to portrait).
- `split-screen.png`: the game at 50% split.
- `cutout-landscape.png`: a cutout emulator in landscape, nothing under the cutout.
- `phone-rotate.txt`: on the Pixel 8 AVD, auto-rotate on, the device turned: the app stays portrait.
- `dexdump.txt`: the call sites of the three deprecated methods before and after (ours must be zero after).
- `tests.txt`.
- After Ajay uploads the build to internal testing: a screenshot of the Play Console advisories (Ajay's step).

## 10. Done when

- The manifest has no orientation lock; phones stay portrait; large screens rotate.
- The landscape tablet game matches `img/tablet.png`; every screen follows 3.3.
- A fold, unfold, rotate or split never loses the run.
- No call of ours to the deprecated edge-to-edge methods; nothing drawn under the bars or the cutout.
- The tests in section 8 pass; the evidence in section 9 is committed.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Risk or question | Decision |
|---|---|
| Play may still flag the run-time portrait request on phones. | **Accept: phones are designed for portrait, and Android ignores the request on large screens. If Play keeps the advisory, Ajay decides on phone landscape later.** |
| The `androidx.activity` update can change other behaviour (back handling, result APIs). | **Update only if the dexdump shows its calls; run all tests and the S5 navigation proof again.** |
| Ad SDK screens (rewarded ads) may still use the deprecated calls. | **Not ours to fix; listed in `dexdump.txt`.** |
| Larger boards on tablets change how hard a level feels. | **Same boards; only the cell size grows.** |

When this spec is done, run the self-check ([`SELF-CHECK.md`](SELF-CHECK.md)), write it to `reviews/S8-self-check.md`, and tell
Ajay: "S8 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.
