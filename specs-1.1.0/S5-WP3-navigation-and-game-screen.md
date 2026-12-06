# S5 · WP-3: navigation and the game screen

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A. Pages 9 (F2, F3), 17 (UI
>   kit: motion), 18 (board and stuck screens) and 26 (build changes). Screens: `img/board.png`, `img/stuck.png`, `img/l1.png`.
> - **Changed 6 Dec (evening):** redrawn for direction A: the board sits straight on the page right under the status
>   row, the praise word art sits under the board, the buttons have no labels, and there is no hint tip.
> - **Decisions:** D6 (idle hint glow), D9 (Reduce motion and Larger text honoured here).
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S4.
> - **Size:** M.

## 1. Why

Moving around the app should feel like one place, and the game screen should put the board first:

- Today every screen swap is the same flat cross-fade (`MainActivity.kt:105`), and the hub lists lose their scroll
  position each time a game starts.
- Toasts show only on hubs and in the game, never in Settings (AB-BUG-05 item 3).
- The game screen's top half is a column of small, equal items; the chain is hidden until ×2 and called "Combo"; the
  coach is a line of plain text; a blocked tap has no shake and no heart break.

A gives the game screen a fixed grid: top bar, status row, the board straight on the page, a praise zone under it,
and three round icon buttons. Flows: F2 (chain), F3 (blocked tap, idle glow, hint). Section E WP-3 in full.

## 2. Scope

**In**
- Screen transitions and kept scroll positions.
- `BloomNavBar` in place of `ArrowBottomNav`.
- One global `ToastHost` above every screen.
- The game screen layout: top bar, status row, coach zone (coach boards only), board, praise zone, dock.
- The board shake, the heart break, the chain chip, the idle glow on the Hint button.
- Renaming "combo" to "chain" in every player-facing string.

**Out**
- Arrow drawing, zoom and the cascade: S3 (S5 only places `BoardZoomPill`).
- The coach texts and when they show: S4 (S5 draws the card).
- Which praise line shows and when: S2 (S5 draws the word art in the zone).
- The celebration, the fail sheet, the hint offer and revive: S7.
- Tablets and large screens: S8.

**Files you own**
- `ui/screens/GameScreen.kt`. You may split it into `ui/game/GameTopBar.kt`, `ui/game/StatusRow.kt`,
  `ui/game/PraiseZone.kt` and `ui/game/GameDock.kt`.
- New: `ui/nav/AppNavHost.kt` (the transitions and the hoisted scroll states), `ui/nav/ToastHost.kt`.

**Files you touch**
- `MainActivity.kt`: `Root` uses `AppNavHost`, `BloomNavBar` and the global `ToastHost`.
- `ui/screens/HubScreens.kt`, `ui/screens/HomeScreen.kt`, `ui/screens/SettingsScreen.kt`: take the hoisted scroll
  state as a parameter instead of `rememberScrollState()`.
- `ui/GameViewModel.kt`: the idle-glow timer.
- `analytics/Analytics.kt`, `res/values*/strings.xml`.

**From earlier specs**
- S1: `BloomNavBar`, `BloomChip`, `HeartsRow`, `RoundAction`, `WordArt`, `PetalSprinkle`, `MiniFlower`,
  `bloomSpring()`, `bloomTween()`, `LocalReduceMotion`, `LocalComfort`.
- S2: `state.praise: PraiseUi?`, `heartCrack`.
- S3: `ArrowCanvas`, `BoardZoomState`, `BoardZoomPill`.
- S4: `state.coach: CoachUi?`, `state.tutorial`, `state.reveal`.

## 3. The design

### 3.1 Transitions (page 17: "Screens slide by direction")

Replace `Crossfade` with `AnimatedContent(targetState = state.screen)` and this `transitionSpec`:

| From → to | Enter | Exit |
|---|---|---|
| Hub tab → hub tab | fade in 180 ms | fade out 120 ms |
| Hub → GAME | slide in from the right (full width) + fade, 280 ms, `FastOutSlowInEasing` | slide out to the left by 25% + fade, 280 ms |
| GAME → hub | slide in from the left by 25% + fade, 280 ms | slide out to the right + fade, 280 ms |
| Any → SETTINGS | slide up from 8% + fade, 240 ms | fade out 160 ms |
| SETTINGS → any | fade in 200 ms | slide down 8% + fade, 200 ms |

Reduce motion: every transition is a 150 ms fade. GAME → GAME (next level) is not a screen change; S7 handles it.

**Kept scroll positions (WP-3):** hoist one state per hub in `AppNavHost` with `rememberSaveable`:
`homeScroll: ScrollState` (or a `LazyListState` if S4 made Home lazy), `gardensList: LazyListState`,
`calendarScroll`, `questsScroll`, `shopScroll`, `settingsScroll`. Pass each to its screen. A game round trip, a tab
switch and a rotation keep the position. S6 decides when Gardens jumps to the current garden.

### 3.2 Bottom bar and toasts

- **Bar:** `BloomNavBar` with five items: Home, Gardens, Calendar, Quests, Shop (`nav_*` strings; icons home, garden,
  calendar, trophy, shop). It shows when `onHub && state.reveal.tabs` (S4). The quests item carries the badge
  (claimable quests + achievements, as `MainActivity.kt:98` counts today): an accent dot with the number, 18 dp.
- **Global `ToastHost`:** one instance, drawn last in `Root`'s `Box`, above every screen and overlay, including
  Settings. Move it to `ui/nav/ToastHost.kt`. Look: Ink at 92%, 16 dp radius, white 15 sp SemiBold, padding 16 / 10 dp,
  max width 328 dp, centred. Bottom offset by screen:
  - hubs with the bar: 96 dp + 12 dp;
  - hubs without the bar (day 0): navigation inset + 24 dp;
  - GAME: above the dock, so navigation inset + 18 dp + 64 dp + 16 dp;
  - SETTINGS: navigation inset + 24 dp.
  Enter: fade + rise 12 dp (Reduce motion: fade). Life time: 2.2 s, as today. TalkBack: announce the text as a polite
  live region.
- Remove the `ToastHost` calls at `GameScreen.kt:213` and `MainActivity.kt:120`.

### 3.3 The game screen grid (`img/board.png`, 360 × 780 dp reference)

Edge to edge. Top padding = the status bar inset (36 dp on the reference phone); bottom = the navigation inset.

| Zone | Height | Content |
|---|---|---|
| Top bar | 56 dp | Back (`.ib` 48 dp, accent icon 26 dp) · centred title block · gear (48 dp, opens Settings). Side padding 6 dp. |
| Status row | 50 dp (6 dp top padding) | Three columns `1fr auto 1fr`, side padding 10 dp: arrows-left chip (start), hearts (centre), chain chip (end). |
| Coach zone | 72 dp, only on boards with coach lines (S4) | The coach card (3.5). On every other board this zone does not exist. |
| Board | the rest: from 8 dp under the status row (or the coach zone) to 10 dp above the praise zone | Straight on the page, **no card**, 12 dp side margins, the board centred. |
| Praise zone | 72 dp, under the board | The word art (3.5). |
| Dock | 64 dp circles, no labels | Bottom = navigation inset + 18 dp (20 dp under the praise zone on the reference phone). Three `RoundAction`s, 36 dp apart, centred. |

**Title block:**
- Line 1: `level_n` "Level 47" (Daily: `daily_number`), `NunitoBlack` 24 sp, Ink, one line.
- Line 2: the sub line, Roboto 14 sp SemiBold in the garden's accent, with no flower. Text:
  - level in a garden: `level_in_garden`, changed to "%1$s · %2$d of %3$d" ("Lagoon · 7 of 20");
  - endless: the garden name;
  - Daily: `daily_same_for_everyone_short`.

**Status row:**
- Arrows-left chip: `BloomChip(Normal)` with today's ↗ arrows icon (20 dp, accent) and the number alone ("5"), as
  today's chip shows it. Content description: the existing `arrows_left` plurals ("5 arrows left"). Keep the debug long-press (`debugAutoTap`).
- Hearts: S1 `HeartsRow(full = heartsLeft, of = maxHeartsThisRun.coerceIn(3, 5), size = 26.dp)`. Content description:
  `a11y_hearts` (S1). Keep the debug long-press (`debugWrongTap`).
- End chip:
  - while `state.tutorial` (S4): `BloomChip(Normal)` with `difficulty_easy`;
  - otherwise the chain chip: chain above 0 → `BloomChip(Hot)` with a white `MiniFlower(16.dp)` (gold core) and
    `combo_chip` "Chain ×8"; chain 0 → `BloomChip(Muted)` "Chain ×0" with a grey flower. Content description
    `a11y_chain` "Chain of %1$d".
- The difficulty chip goes (it is not in the design). See risk 1 for Hard boards.

### 3.4 Motion on the game screen

- **Chain chip pop:** when the chain goes up, the number rolls up (`AnimatedContent`, 160 ms) and the chip scales
  1 → 1.18 → 1 with `bloomSpring()`. At a praise tier (3, 5, 8, 12, 16) it pops a second time, 200 ms later. When the chain resets it turns Muted with no animation ("resets silently", F3).
- **Board shake (F3):** on every `blockedEvent`, the board moves horizontally `0, +6, −6, +4, −4, +2, 0` dp over
  240 ms. Reduce motion: no shake; S3's red halo on the blocked arrow carries the signal.
- **Heart break:** on a blocked tap, S1's `HeartsRow(breakingIndex = heartsLeft)` plays the break (the heart that was
  just lost), with S2's `heartCrack`. Reduce motion: the heart turns empty with a 150 ms fade.
- **Revive glow:** add an optional `glowFrom: Int = -1` parameter to S1's `HeartsRow`: hearts from that index on get
  a gold halo (`StarGold` at 40%, 8 dp) that fades over 600 ms. The view model sets `heartGlow = HeartGlow(from, seq)`;
  S7 sets it when a revive adds hearts. Reduce motion: the halo shows without the fade-out animation for 600 ms.

### 3.5 The coach zone and the praise zone

Direction A keeps words off the board's mistakes: a blocked tap and a hint show no text (3.6). Two zones remain:

1. **Coach card** (`state.coach`, S4), in the coach zone above the board: `.coach` style: 24 dp side insets, white, 2 dp accent border, 20 dp radius,
   padding 10 / 14 dp, shadow 20 dp accent at 16%. A bulb icon (26 dp, accent), then the title in Bold and the body in
   Regular, 16 sp, line height 1.3. Fades in 200 ms; fades out 200 ms.
2. **Word art** (`state.praise`, S2), in the praise zone under the board: `WordArt(maxSize = 46.dp)` centred and
   rotated −4°, with `PetalSprinkle(trigger = praise.seq)`. It never covers an arrow.
   It springs in (scale 0.6 → 1, `bloomSpring()`), holds 1,100 ms, then fades out 250 ms. A newer line replaces it
   at once. Reduce motion: fade in and out only.

The board never moves when a message comes or goes: each zone keeps its 72 dp for the whole board.

### 3.6 Hints and the idle glow (F3, D6)

- **Dock:** Hint (`Icons.Filled.Lightbulb`, badge = `hintsRemaining + hintBank`), Grid (`Icons.Filled.Tag`, glowing
  while the grid is on), Restart (`Icons.Filled.Refresh`). Use S1's `RoundAction`. Delete `GameScreen`'s private
  `RoundAction` and public `HeartsRow`. The buttons have no visible labels; their content descriptions are
  `a11y_hint_button` ("Hint, 3 left"), `grid` and `restart`.
- **Hint pressed** (today's `vm.hint()` flow is unchanged): while `hintArrowId` is set (4 s, `HINT_MS`), the Hint button
  shows `glowing = true`. There is no tip: the glowing arrow and its rings (S3) are the message.
- **Idle glow (F3 "Idle 20 s: the Hint button glows. No pop-up."):**
  - The view model starts a 20 s timer when a board starts and restarts it on every tap.
  - When it fires, set `state.idleGlow = true`: the Hint button shows `glowing = true` and pulses 1 → 1.06 → 1 every
    1.6 s (Reduce motion: no pulse). Nothing else changes: no tip, no sound, no arrow glow.
  - It stops at the next tap anywhere on the board or the dock, and may come back after another 20 s idle.
  - Never while the coach card shows, while an overlay is open, while the app is in the background, or on a cleared
    or failed board.
  - Log `idle_glow_shown` once per board.

### 3.7 Larger text, small screens and accessibility

- With Larger text or a system font scale of 1.3 or more:
  - the chain chip shows the flower and "×8" only (the content description keeps the full text);
  - the title block keeps one line each, with ellipsis.
- Screen height below 700 dp: the praise zone shrinks to 56 dp (word art `maxSize` 38 dp) and the dock circles to
  56 dp. The board takes what is left.
- Every control is at least 48 × 48 dp. TalkBack order: back, title, gear, arrows left, hearts, chain, coach card, board,
  praise zone (polite live region), Hint, Grid, Restart.

## 4. Today in the code (`85682bc`)

| What | Where | Line today |
|---|---|---|
| One flat cross-fade for all screens | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:105` | `Crossfade(targetState = state.screen, label = "screen") { screen ->` |
| Bar and toasts only on hubs | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:116` | `if (onHub) {` |
| Hub toast host | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:120` | `ToastHost(state, vm)` |
| Chain hidden below 2 | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:131` | `if (state.combo >= 2) {` |
| Difficulty chip | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:146` | `Text(stringResource(difficultyRes(state.difficulty)), color = TextPrimary, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)` |
| Coach as plain text | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:152` | `AnimatedVisibility(visible = state.coachTextRes != null, enter = fadeIn(), exit = fadeOut()) {` |
| Board takes the leftover space | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:185` | `modifier = Modifier.weight(1f).fillMaxWidth().padding(vertical = 12.dp),` |
| Hint badge | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:191` | `val totalHints = state.hintsRemaining + state.hintBank` |
| Dock spacing | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:194` | `horizontalArrangement = Arrangement.spacedBy(26.dp, Alignment.CenterHorizontally),` |
| Game toast host | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:213` | `ToastHost(state, vm)` |
| Old public hearts | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:243` | `fun HeartsRow(hearts: Int, modifier: Modifier = Modifier, size: Int = 28, maxHearts: Int = Scoring.MAX_HEARTS) {` |
| Old private round button | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:265` | `private fun RoundAction(` |
| Toast offset | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/GameScreen.kt:321` | `Surface(shape = RoundedCornerShape(14.dp), color = Ink, modifier = Modifier.padding(bottom = 110.dp)) {` |
| Gardens list | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:160` | `LazyColumn(` |
| Hub scroll state made inside the screen | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:288` | `.verticalScroll(rememberScrollState()),` |
| Hint length | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1297` | `private const val HINT_MS = 4000L` |
| Chain chip text | `app/src/main/res/values/strings.xml:137` | `<string name="combo_chip">Combo ×%1$d</string>` |
| Sub line text | `app/src/main/res/values/strings.xml:12` | `<string name="level_in_garden">%1$s · %2$d/%3$d</string>` |

## 5. Build steps

1. **`AppNavHost`** with the transition table (3.1) and the hoisted scroll states. Change each hub screen's signature to
   take its state. Check a round trip Gardens → game → Gardens keeps the position.
2. **Bar:** replace `ArrowBottomNav` with `BloomNavBar` inside S4's `AnimatedVisibility`. Delete `ArrowBottomNav` when
   unused.
3. **Global `ToastHost`** (3.2). Remove the two old calls.
4. **Game screen grid** (3.3): top bar, status row, coach zone (coach boards only), board, praise zone, dock. Place
   `BoardZoomPill` at the board's top end, 8 dp inside.
5. **Motion** (3.4): chain pop, board shake, heart break.
6. **Zones** (3.5) and **idle glow** (3.6): `idleGlow: Boolean` in
   `GameUiState`; the timer in the view model (cancel it in `onCleared`, on pause and when an overlay opens).
7. **Strings** (section 6), then the tests and the proof.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `a11y_chain` | Chain of %1$d |
| `a11y_hint_button` (plurals) | Hint, %1$d left |

Changed text ("combo" becomes "chain" everywhere a player reads it; update all seven languages):

| Key | Today | New |
|---|---|---|
| `combo_chip` | Combo ×%1$d | Chain ×%1$d |
| `level_in_garden` | %1$s · %2$d/%3$d | %1$s · %2$d of %3$d |
| `stats_combo` | Best combo | Best chain |
| `quest_reach_combo` | Reach a %1$d× escape combo | Reach a chain of %1$d |
| `ach_combo_10` | Rhythm Flow (10× Combo) | Rhythm Flow (chain of 10) |
| `ach_combo_25` | Symphony Cascade (25× Combo) | Symphony Cascade (chain of 25) |

Reused: `nav_home`, `nav_gardens`, `nav_calendar`, `nav_quests`, `nav_shop`, `level_n`, `daily_number`,
`daily_same_for_everyone_short`, `difficulty_easy`, `hint`, `grid`, `restart`, `arrows_left`, `loading_board`.
`grid` and `restart` become the buttons' content descriptions, since the buttons have no visible labels in A.
Keys keep their names (no code churn); only the texts change.

## 7. Settings, Remote Config and analytics

| Kind | Name | Notes |
|---|---|---|
| Event | `idle_glow_shown` | `level`, `mode`; once per board |
| Event param | `hint_used.after_idle_glow` | 1 when the hint was used while the idle glow showed, else 0 |

No prefs, no Remote Config.

## 8. Tests

- `IdleGlowTimerTest` (pure Kotlin with a fake clock; move the timing rule into `ui/game/IdleGlowRules.kt`):
  - `glowsAfterTwentySecondsWithoutTap`;
  - `tapResetsTheTimer` (19 s, tap, 19 s → no glow);
  - `neverWhileCoachShows`, `neverWithOverlayOpen`, `neverOnClearedOrFailedBoard`;
  - `loggedOncePerBoard`.
- `GameZonesTest` (pure): the coach zone exists only on boards with coach lines and keeps its height for the whole
  board; a new praise replaces the old one; the praise zone is empty when `praise` is null.
- `NavTransitionTest` (pure function `transitionFor(from, to, reduceMotion)` returning a small enum): every row of the
  table in 3.1, and every pair with `reduceMotion = true` → `FADE_150`.
- `ToastOffsetTest` (pure): the offset for each screen in 3.2.
- Existing tests stay green; update the ones that assert on the old `combo_chip` or `level_in_garden` texts.

## 9. Prove it

Pixel 8 AVD, API 35. Save under `evidence/1.1.0/S5/`:

- `game-l47.png` next to `img/board.png`: the grid, chips, the board on the page, word art under it, the dock.
- `stuck.png` next to `img/stuck.png`: one heart left, the Hint button glowing, no words.
- `l1.png` next to `img/l1.png`: the coach card in the coach zone above the board, and the Easy chip.
- `blocked.mp4` (screenrecord, about 4 s): a blocked tap with the shake and the heart break; then the same with
  Reduce motion on (the red halo on the arrow, no shake).
- `idle.mp4` (about 25 s): no taps for 20 s, the Hint button starts to glow; a tap stops it.
- `nav.mp4` (about 15 s): tab switches, Home → game → Home, Settings in and out; scroll Gardens down, play, come back:
  the position is kept.
- `toast-settings.png`: a toast over Settings (for example after "Restore purchases").
- `larger-text.png`: the game screen with Larger text on.
- `small-screen.png`: a 360 × 640 dp emulator (Nexus One profile) with the compact praise zone and dock.
- `tests.txt`.

## 10. Done when

- Transitions follow 3.1 and become 150 ms fades with Reduce motion; scroll positions survive a game round trip.
- One toast host serves every screen, Settings included.
- The game screen matches `img/board.png`, `img/stuck.png` and `img/l1.png` at 360 dp.
- The idle glow, the shake and the heart break behave as in 3.4–3.6; no tip and no words on a blocked tap.
- No player-facing "combo" remains in English; all seven languages updated; `AllStringsTranslatedTest` passes.
- The tests in section 8 pass; the evidence in section 9 is committed.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Risk or question | Decision |
|---|---|
| 1. The design has no difficulty chip, so a Hard board is a surprise. | **Follow the design. Add the difficulty word to the sub line only for Hard and above ("Lagoon · 7 of 20 · Hard"); Ajay can drop it at review.** |
| 2. `AnimatedContent` keeps two screens composed during a transition; the game screen is heavy. | **Keep transitions at 280 ms or less and use `contentKey = { it.isGame }` for the tab group so tab switches do not rebuild the game.** |
| 3. Renaming "combo" in achievements may confuse players who earned "10× Combo". | **Rename; the achievement ids do not change, so nothing is lost.** |
| 4. The idle glow could feel like nagging. | **It is silent, on one button, and stops on any tap (F3: "help without nagging").** |
| 5. A toast above an overlay can cover the celebration's buttons. | **Offset rules in 3.2 keep it above the dock area; S7 checks its own layout with a toast showing.** |
| 6. Buttons without labels (direction A) are harder for some players. | **Follow A: icons only, each with a content description. If testers miss what # does, one coach line (S4) is added, on Ajay's word.** |

When this spec is done, run the self-check ([`SELF-CHECK.md`](SELF-CHECK.md)), write it to `reviews/S5-self-check.md`, and tell
Ajay: "S5 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.
