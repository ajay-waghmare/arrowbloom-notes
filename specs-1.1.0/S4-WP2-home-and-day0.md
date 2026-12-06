# S4 · WP-2: Home and day 0

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A. Pages 8 (F1), 11 (F7 for the cards), 18 (Home screens) and 26 (build changes).
> - **Changed 6 Dec (evening):** direction A changes only the look, through S1's tokens: white cards with no border, soft tinted pills and chips, a page that fades from a trace of the garden tint to white. Home's layout and content are as before. Screens: `img/day0.png`, `img/home.png`, `img/l1.png`, `img/firstWin.png`.
> - **Decisions:** D2 (day 0 lands on Home with a live board; tab bar after Level 1; Daily and chest after Level 3) and D7 (no ad buttons before Level 3; never the biggest button).
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S3.
> - **Size:** L.

## 1. Why

The first ten seconds decide whether a new player stays. Today a new player lands on a Home full of cards, coins, a Daily
card and an ad button, and the board in the middle is a picture: tapping it does nothing (`HomeScreen.kt:341` says
"Decorative only."). The approved flow F1 changes that:

- The first touch is play, not a menu: the board the store promised moves under the finger.
- Level 1 is a guaranteed win, so every age group gets the "I can do this" feeling.
- Features arrive one at a time: the tab bar after Level 1, the Daily and Lucky chest cards after Level 3.

For a returning player, Home gets a clear hierarchy: three capsules, one garden card with one big button, a Daily and
chest pair, and today's quests. Flows and decisions it delivers: F1, the Home half of F5 and F7, D2, D7 on Home. It also
covers Section E WP-2 and the AB-BUG-05 items in `HomeScreen.kt`.

Goals to measure (from F1): time to first tap, median under 3 s; `tutorial_begin` → `tutorial_complete` → Level 3
cleared in the first session.

## 2. Scope

**In**
- Day-0 Home with the live hero board.
- The progressive reveal (D2) as one pure rule.
- Level 1: the new coach line and the tap marker.
- The one-time "blocked" lesson on Levels 2 and up.
- Returning Home in A: capsules, garden card, Daily and Lucky chest cards, quests card, contextual cards, stats.
- The hardcoded Home strings (AB-BUG-05).

**Out**
- The game screen layout (HUD, chips, where the coach card sits, the dock): S5. S4 only sets state and texts.
- Swapping `ArrowBottomNav` for `BloomNavBar`, screen transitions and `ToastHost`: S5. S4 only decides when the bar shows.
- The celebration and first-win layout: S7. S4 only says which elements the first win hides.
- Notification permission timing, reminders and the win-back card logic: S6. S4 restyles the cards that exist.
- The hub screens (Gardens, Calendar, Quests, Shop): S6.

**Files you own**
- `ui/screens/HomeScreen.kt`. You may split it into `ui/home/DayZeroHome.kt`, `ui/home/HeroBoard.kt`,
  `ui/home/GardenCard.kt` and `ui/home/HomeCards.kt`.
- New: `ui/home/HomeReveal.kt` (pure Kotlin), `ui/home/HeroBoardController.kt`.

**Files you touch**
- `ui/GameViewModel.kt`: the hero board, the reveal fields, the Level 1 coach, the blocked lesson.
- `MainActivity.kt`: show the bottom bar only when the reveal allows it (lines 116–121).
- `ui/screens/GameScreen.kt`: only the coach block (lines 151–161), so it shows the two-part coach (bold title, then the
  body). Retiring `coach_tap_arrow` breaks its fallback at line 154 otherwise. S5 then moves it into the coach card.
- `data/Prefs.kt`: four prefs (section 7).
- `analytics/Analytics.kt`: two events.
- `res/values*/strings.xml`: section 6.

**From earlier specs**
- S1: `LocalGardenTheme`, `BloomCard`, `CapsulePill`, the pills, `ProgressRing`, `BloomProgressBar`, `GoldProgressBar`,
  `ChestIcon`, `MiniFlower`, `NunitoBlack`, `LocalReduceMotion`.
- S2: `PraiseDirector.onHeroEscape`, `PraiseUi`, `VoicePlayer`, the sound calls (`escapeNote`, `blockedThud`,
  `petalPuff`, `pressTick`).
- S3: `ArrowCanvas(tapMarker = …)`, persistent blooms, `BoardPreview`, the blocked visuals.

## 3. The design

### 3.1 Day-0 Home (`img/day0.png`, palette MEADOW)

Shown while `HomeReveal.dayZero` is true (3.3). Top to bottom, side padding 20 dp:

| Element | Spec |
|---|---|
| Top row | Only the gear on the right: `.ibtn` 48 × 48 dp, accent icon 26 dp, opens Settings. No capsules. |
| Logo | `MiniFlower(40.dp)`, centred. |
| Wordmark | "Arrow Bloom", `NunitoBlack` 44 sp, line height 1.0, 8 dp below the flower; "Bloom" in the accent, "Arrow" in Ink. |
| Tagline | `tagline` ("Tap. Clear. Bloom."), 17 sp, `TextSecondary`, 6 dp below. |
| Hero card | `BloomCard`, 20 dp below the tagline, padding 12 / 10 / 14 dp, centred content. Inside: the hero board (3.2) on a 16 dp rounded panel with the garden tint gradient (`tintTop` → white), then the caption. |
| Caption | Line 1 `hero_caption_title` 16 sp Bold Ink, 10 dp below the board. Line 2 `hero_caption_body` 14 sp `TextSecondary`. |
| Button | `PrimaryPill` "Play Level 1" (`play_level`, with the play icon), full width, 24 dp below the card. |
| Footer | `home_day0_footer` "2,000 levels · no timer · plays offline", 14 sp `TextSecondary`, centred, 12 dp below. The number comes from `Gardens.CAMPAIGN_LEVELS`, formatted for the locale. |

No bottom bar, no coins, no Daily card, no chest, no rate or notification card, no update banner on day 0. (The update
banner returns from day 1; a day-0 player has just installed the latest version.)

### 3.2 The hero board: live, on the real engine

Board: 3 rows × 6 columns, kit cell 50 dp, drawn by S3's `ArrowCanvas` with the MEADOW theme. Four arrows, written as
`GridPos(row, col)`, tail first; the head is the last cell:

| Id | Body (tail → head) | Direction | Start state | Why |
|---|---|---|---|---|
| 0 | (2,0) (1,0) (0,0) | UP | **ESCAPED** | Its bloom shows at (0,0) before the first tap: the player sees the goal. |
| 1 | (1,1) (1,2) (1,3) | RIGHT | IDLE | Blocked by arrow 2 until 2 escapes: teaches order. |
| 2 | (0,5) (1,5) (2,5) | DOWN | IDLE, glowing (hint) | Free. The tap marker sits on its middle cell (1,5). |
| 3 | (0,4) (0,3) (0,2) | LEFT | IDLE | Free (arrow 0 has gone). |

Put this in `HeroBoardController.HERO_BOARD` as a constant `Board`. Behaviour:

1. **Engine.** The controller owns its own `GameEngine(HERO_BOARD, levelNumber = 0)`. It never touches the level engine,
   prefs counters, quests, achievements, `arrowsEscaped`, saved runs or the level analytics events.
2. **Tap marker.** `tapMarker = (1,5)` until the first tap on the hero board, then null. The hint glow on arrow 2 stays
   until arrow 2 escapes.
3. **Escape.** Same visuals as the game (S3: escape slide, ripple, the bloom stays). Sound: `escapeNote` and
   `petalPuff`; haptic tick. The **first escape ever** on the hero board calls
   `praiseDirector.onHeroEscape(firstEver = !prefs.heroPraised, now)`; when it returns a line, show it as word art
   ("Nice!") centred over the hero card, 46 dp max size, for 1.4 s with S1's `PetalSprinkle`, play its voice when
   allowed, then set `prefs.heroPraised = true`. Later escapes give no word art.
4. **Blocked.** S3's blocked visuals and `blockedThud`, haptic double. No hearts are shown or lost: when the engine's
   `blockedTaps` reaches 2, rebuild the engine as `GameEngine(engine.board, 0)` so the hero board can never fail. The
   caption swaps to `hero_caption_blocked` ("Something is in its way. Try another arrow.") for 2.5 s.
5. **Cleared.** When the last arrow escapes: play S3's clear cascade, then wait 1.2 s and reset to `HERO_BOARD` with a
   600 ms cross-fade (Reduce motion: instant). The tap marker does not come back after a reset; the hint glow does.
6. **Analytics.** On the first hero tap of the process, log `hero_board_tap` with `ms_since_open` (milliseconds since
   `MainActivity.onCreate`, read from `SystemClock.elapsedRealtime()`) and `result` (`escaped` or `blocked`). Only once
   per process.
7. **Accessibility.** The canvas keeps S3's semantics. Add a custom action "Play Level 1" on the hero card so TalkBack
   users can skip the board.

### 3.3 The progressive reveal (D2): one pure rule

```kotlin
// ui/home/HomeReveal.kt (no Android types)
data class HomeReveal(val dayZero: Boolean, val tabs: Boolean, val dailyAndChest: Boolean, val adOffers: Boolean) {
    companion object {
        fun of(levelsCleared: Int, highestCleared: Int): HomeReveal {
            val progress = maxOf(levelsCleared, highestCleared)
            return HomeReveal(
                dayZero = progress == 0,
                tabs = progress >= 1,
                dailyAndChest = progress >= 3,
                adOffers = progress >= 3,
            )
        }
    }
}
```

- `highestCleared` covers players upgrading from 1.0.x and players who reinstall with a restored save: they never see
  day 0 again.
- **Tabs** (`tabs`): `MainActivity` shows the bottom bar only when `onHub && reveal.tabs`. The quests card on Home
  shows with the tabs.
- **Daily and Lucky chest cards** (`dailyAndChest`): hidden below Level 3. Daily Bloom itself stays playable from the
  Calendar tab.
- **Ad offers** (`adOffers`, D7): no rewarded-ad button anywhere on Home before Level 3. S7 uses the same flag for the
  2× chip on the celebration, S6 for the Shop.
- **First reveal moments.** The first time `tabs` becomes true, the bar slides up from the bottom (320 ms,
  `bloomSpring()`), then set `tabs_revealed_seen`. The first time `dailyAndChest` becomes true, the two cards rise in
  with a 90 ms stagger and the chest does one lid wobble (±6°, 2 cycles); then set `cards_revealed_seen`. Reduce
  motion: they simply appear. Never animate a reveal twice.
- Add `reveal: HomeReveal` to `GameUiState`, computed in `refreshHome`.

### 3.4 Level 1 and the blocked lesson

Level 1 cannot be failed today: `Gardens.configFor(1)` builds five arrows with `freeOnly = true`, so no tap is ever
blocked. Keep that. Replace `coachTextRes: Int?` in `GameUiState` with `coach: CoachUi?`, where
`data class CoachUi(@StringRes val title: Int, @StringRes val body: Int, val seq: Int)`. Changes:

- **Coach line** (`img/l1.png`): bold `coach_l1_title` "Tap an arrow." followed by `coach_l1_body` "It flies out the way
  it points." with a bulb icon, in S5's coach card. Today's `coach_tap_arrow` ("Tap an arrow with a clear path to the
  edge") is retired.
- **When it shows:** Level 1 while `!prefs.coached` (as today, `GameViewModel.kt:443`). It fades out on the first
  escape. `coach_keep_going` ("Nice. Keep going — the order matters") is retired too: on Level 1 the order does not
  matter, and S2's praise now speaks after escapes.
- **Tap marker:** on the guided arrow's middle body cell (`body[body.size / 2]`) until the first escape on Level 1. The
  guided glow continues as today.
- **"Easy" chip:** while coaching, the HUD's right chip shows `difficulty_easy` instead of the chain chip. Expose
  `tutorial: Boolean` in `GameUiState`; S5 draws the chip.
- **The blocked lesson (F1 "teach blocked once").** Today `coach_blocked` can never show, because the coach exists only
  on Level 1. New rule: on the **first blocked tap ever** (`!prefs.blockedTaught`) on a level board, show the coach card
  with `coach_blocked_title` "Something is in the way." and `coach_blocked_body` "Clear the arrow in front first. A bump
  costs a heart." It hides after 5 s or on the next escape, whichever comes first. Then set `blockedTaught = true`. S3
  already highlights the blocker. Not in Daily. `coach_blocked` is retired.
- **First win** (`img/firstWin.png`): S7 lays it out. S4 makes sure `Outcome` lets S7 show "You did it!" (S2's
  `firstClearEver`) and hides the 2× chip while `!reveal.adOffers`.

### 3.5 Returning Home (`img/home.png`, palette of the current garden)

Shown when `dayZero` is false. Side padding 20 dp, cards 10 dp apart, a `LazyColumn` (S5 keeps its scroll state).

**1. Capsule row**, top, 8 dp from the status bar inset:
- `CapsulePill` coins: coin icon + the count with grouping ("1,240"), opens the Shop.
- `CapsulePill` hints: bulb icon (the current garden's accent) + `hintBank`, opens the Shop.
- `CapsulePill` streak: flame icon (`HeartRed`) + `dailyStreak`; only when `reveal.dailyAndChest` and the streak is
  above 0. Opens the Calendar.
- The gear on the right (`.ibtn`).
- Content description for each: `a11y_coins`, `a11y_hints`; the streak reuses the existing plurals `streak_days` ("12-day streak").

This replaces line 115's `"%1$d Coins" · NH★H` text.

**2. Garden card** (`BloomCard`, padding 14 / 16 dp):

| Part | Spec |
|---|---|
| Label | `garden_label` "Garden %1$d · %2$s" (garden number = `gardenIndex + 1`, the garden name), `.k2`: 12 sp ExtraBold, letter spacing 0.09 em, upper case, accent. Endless: `garden_endless_label`. |
| Level | `level_n` "Level 47", `NunitoBlack` 28 sp, 6 dp below. |
| Position | `garden_position` "%1$d of %2$d in this garden", 14 sp `TextSecondary`. Hidden when endless. |
| Ring | `ProgressRing(gardenStars / gardenMaxStars, size = 78.dp, label = "24★")` on the right of the three lines. Content description `a11y_garden_stars` "%1$d of %2$d stars in this garden". Hidden when endless. |
| Mini board | `BoardPreview` of the **next board to play** (the saved run's board when there is one, else the current level's board), cropped to its first 3 rows and at most 7 columns, cell 34 dp, on the 16 dp tint panel. Tapping it does what the button does. Decorative semantics. |
| Chest strip | `ChestIcon(26.dp)` + `BloomProgressBar(fraction)` + `chest_to_go` "%1$d★ to chest" (Bold). The target is the first threshold in `Economy.STAR_CHEST_THRESHOLDS` not yet claimed for this garden; `fraction = gardenStars / target`. When a chest is claimable, the text becomes `chest_ready` "Chest ready!" and the strip opens the Gardens tab at this garden. Hidden when all five are claimed or endless. |
| Button | `PrimaryPill`: `continue_level` "Continue Level %1$d" when there is a saved level run, else `play_level` "Play Level %1$d". |

The mini board must not slow Home. Reuse the one-level cache `prefetchedLevel` (`GameViewModel.kt:213`): when Home
opens and the cache does not hold the level to play, call `prefetchNextLevel(currentLevel)`, which generates off the main
thread. Show the tint panel without arrows until the board is ready. Play then starts from the same cached board.

**3. Daily and Lucky chest pair** (only when `reveal.dailyAndChest`), one row, equal heights, gap 10 dp:

- **Daily card** (weight 1.15): DAILY tint gradient (160°, `DAILY` top → white). `daily_number` "Daily Bloom #48" as
  `.k2`. A row: flame 26 dp, the streak in `NunitoBlack` 20 sp, `streak_days_label` "day streak" (plurals). With a
  shield ready: a small shield badge after the number (`a11y_shield_ready`). Button 44 dp high:
  - not played today: `PrimaryPill` `daily_play_short` "Play today";
  - played today: a `SoftPill` "Done ✓" with today's stars (`daily_done_stars` "Done · %1$d★") that opens the Calendar.
  - streak 0: the row shows `streak_start` instead.
- **Lucky chest card** (weight 1): `lucky_chest_short` "Lucky chest" as `.k2` in `GoldText`; `ChestIcon(40.dp)`; and:
  - ready: `OutlinePill` `lucky_open` "Open" (gold outline) claims for free. When `reveal.adOffers` and ads can show,
    a small text link `lucky_open_2x` "Watch an ad for 2×" sits under it. Never the bigger button (D7). The chest
    glows and wobbles every 6 s while ready (Reduce motion: glow only).
  - recharging: a small ring counting down to the next chest, and `lucky_chest_wait` "Next chest in %1$dm" (keep the
    rounding at `HomeScreen.kt:242`), refreshed once a minute.

**4. Today's quests card** (when `reveal.tabs`): trophy icon (accent), `quests_today` "Today's quests" Bold, on the right
`quests_done_of` "%1$d of %2$d" (claimed or done of `Quests.COUNT`). A `BloomProgressBar` for the **first unfinished**
quest with its text below: the quest's `describe()` + " · 3/5". When all are done: `quests_all_done` "All done. See you
tomorrow!". When any is claimable, the card shows a dot badge and taps open the Quests tab.

**5. Contextual cards** (below the quests card, at most one at a time, in this order): update available, notification
card, rate card. Restyle each as a `BloomCard` with a 40 dp icon medallion (accent at 12%) on the left, title + body,
and a `SoftPill` action plus a close `GhostButton`. Their show rules stay as today (`refreshHome`); S6 changes the
notification and rate rules.

**6. Below the fold:** the three `StatTile`s (levels cleared, perfect clears, best combo) restyled as small `BloomCard`s,
then the "How to play" `GhostButton`. Bottom padding = nav bar height + 16 dp.

Remove the old `HeroBoard` composable (`HomeScreen.kt:344`) and its "Decorative only." comment.

### 3.6 Motion and comfort

- Counters (coins, hints) count up to their new value over 450 ms (`animateIntAsState`) when Home opens after a
  reward. Reduce motion: no count.
- With Larger text (S1), the capsule row may wrap to two lines; the garden card's ring moves under the level text when
  the width is below 340 dp.
- Every tappable thing is at least 48 × 48 dp (AB-BUG-05 item 4).

## 4. Today in the code (`85682bc`)

| What | Where | Line today |
|---|---|---|
| Home entry point | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:89` | `fun HomeScreen(state: GameUiState, vm: GameViewModel, onRequestNotifications: () -> Unit = {}) {` |
| Coins and hints capsule text | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:115` | `stringResource(R.string.coins_badge, state.coins) + " · ${state.hintBank}★H",` |
| The decorative hero | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:136` | `HeroBoard(accent)` |
| Hardcoded level text (AB-BUG-05) | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:150` | `if (state.gardenSize > 0) "Level ${state.currentLevel} (${state.gardenPosition}/${state.gardenSize})" else` |
| Resume rule | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:172` | `val resumingLevel = state.hasSavedRun && state.savedRunMode == RunMode.LEVEL` |
| Lucky chest minutes | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:242` | `val mins = ((state.luckyChestRemainingMs + 59_999L) / 60_000L).toInt().coerceAtLeast(1)` |
| 2× ad as an equal button | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:255` | `PrimaryButton(stringResource(R.string.claim_2x_ad), container = accent, modifier = Modifier.weight(1f), enabled = !state.adBusy` |
| "Decorative only" | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:341` | `* one glowing in the garden colour. Decorative only.` |
| Old hero composable | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HomeScreen.kt:344` | `private fun HeroBoard(accent: androidx.compose.ui.graphics.Color) {` |
| Level 1 is unfailable | `app/src/main/java/com/aweagle/arrowbloom/engine/Gardens.kt:154` | `return LevelConfig(levelNumber = 1, rows = 6, cols = 5, minLength = 2, maxLength = 3, fill = 0.5f, maxArrows = 5, freeOnly = true)` |
| Coach only on Level 1 | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:443` | `val coach = if (runMode == RunMode.LEVEL && !prefs.coached && lvl == 1) R.string.coach_tap_arrow else null` |
| Blocked coach needs a coach already showing | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:550` | `coachTextRes = if (it.coachTextRes != null) R.string.coach_blocked else null,` |
| Tutorial ends at the first level clear | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:633` | `if (mode == RunMode.LEVEL && !prefs.coached) {` |
| One-level board cache | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:213` | `private var prefetchedLevel: Triple<Int, Board, Difficulty>? = null` |
| Garden stars | `app/src/main/java/com/aweagle/arrowbloom/ui/GameViewModel.kt:1157` | `val gardenStars = if (garden.isEndless) 0 else (garden.firstLevel..garden.lastLevel).sumOf { stars[it] ?: 0 }` |
| Chest thresholds | `app/src/main/java/com/aweagle/arrowbloom/data/Economy.kt:16` | `val STAR_CHEST_THRESHOLDS = listOf(15, 30, 50, 80, 100)` |
| Bottom bar shows on every hub | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:97` | `val onHub = state.screen != Screen.GAME && state.screen != Screen.SETTINGS` |
| The bar | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:118` | `ArrowBottomNav(state.screen, state.palette.accent, questBadge, vm::selectTab)` |
| Splash already exists | `app/src/main/java/com/aweagle/arrowbloom/MainActivity.kt:48` | `installSplashScreen()` |
| Coach text today | `app/src/main/res/values/strings.xml:68` | `<string name="coach_tap_arrow">Tap an arrow with a clear path to the edge</string>` |
| Blocked coach text today | `app/src/main/res/values/strings.xml:69` | `<string name="coach_blocked">Blocked! That cost a heart. Clear what is in front of it first</string>` |
| Escaped arrows stay on the board | `app/src/main/java/com/aweagle/arrowbloom/engine/Board.kt:73` | `return withArrow(arrow.withState(ArrowState.ESCAPED))` |

## 5. Build steps

1. **`HomeReveal`** (3.3) with its tests first. Add `reveal` to `GameUiState`; compute it in `refreshHome` from
   `prefs.levelsCleared` and `prefs.highestCleared`.
2. **`MainActivity`:** wrap the bottom bar in `AnimatedVisibility(visible = onHub && state.reveal.tabs)` with the
   first-reveal slide (3.3). Keep `ToastHost` where it is (S5 moves it).
3. **`HeroBoardController`** (3.2): the constant board, its own engine, `heroState: HeroUi(board, tapMarker, hintId,
   caption, praise)` exposed from the view model, and `onHeroTap(pos)`. Reset logic and the 2-bump engine rebuild.
4. **Day-0 Home** (3.1) using S1 components and S3's `ArrowCanvas(interactive = true, tapMarker = …)`.
5. **Level 1 and the blocked lesson** (3.4): new strings, `tutorial` flag, tap marker on the guided arrow, the
   `blockedTaught` rule in `onBlocked`. Delete the three retired keys from every `values*` folder.
6. **Returning Home** (3.5): capsule row, garden card with `BoardPreview` and the chest strip, Daily and chest pair,
   quests card, contextual cards, stats. Delete the old `HeroBoard`.
7. **Strings** (section 6) in English and the six translations.
8. **Analytics** (section 7).
9. Tests (section 8), then the proof (section 9).

## 6. Strings

New keys (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `hero_caption_title` | Tap an arrow. It flies the way it points. |
| `hero_caption_body` | This board is live. Try it. |
| `hero_caption_blocked` | Something is in its way. Try another arrow. |
| `home_day0_footer` | %1$s levels · no timer · plays offline |
| `play_level` | Play Level %1$d |
| `continue_level` | Continue Level %1$d |
| `coach_l1_title` | Tap an arrow. |
| `coach_l1_body` | It flies out the way it points. |
| `coach_blocked_title` | Something is in the way. |
| `coach_blocked_body` | Clear the arrow in front first. A bump costs a heart. |
| `garden_label` | Garden %1$d · %2$s |
| `garden_endless_label` | Endless garden |
| `garden_position` | %1$d of %2$d in this garden |
| `a11y_garden_stars` | %1$d of %2$d stars in this garden |
| `chest_to_go` | %1$d★ to chest |
| `chest_ready` | Chest ready! |
| `daily_play_short` | Play today |
| `daily_done_stars` | Done · %1$d★ |
| `streak_days_label` | plurals: one "day streak", other "day streak" (languages that need it change the form) |
| `lucky_chest_short` | Lucky chest |
| `lucky_open` | Open |
| `lucky_open_2x` | Watch an ad for 2× |
| `quests_today` | Today's quests |
| `quests_done_of` | %1$d of %2$d |
| `quests_all_done` | All done. See you tomorrow! |
| `a11y_coins` | plurals: "%1$d coin" / "%1$d coins" |
| `a11y_hints` | plurals: "%1$d hint" / "%1$d hints" |
| `a11y_shield_ready` | Streak shield ready |

Changed: `brand_arrow` "ARROW" → "Arrow", `brand_bloom` "BLOOM" → "Bloom" (both stay `translatable="false"`; Home is
their only caller). Retired (delete everywhere): `coach_tap_arrow`, `coach_keep_going`, `coach_blocked`, and
`coins_badge` once no caller is left. Reused: `streak_days` (plurals, the streak capsule's description), `tagline`, `level_n`, `daily_number`, `streak_start`,
`lucky_chest_wait`, `difficulty_easy`, `how_to_play`, `stats_levels`, `stats_perfect`, `stats_combo`.

## 7. Settings, Remote Config and analytics

| Kind | Name | Default | Notes |
|---|---|---|---|
| Pref | `hero_praised` (`heroPraised`) | false | set after the first hero praise |
| Pref | `blocked_taught` (`blockedTaught`) | false | the one-time blocked lesson; the upgrade step sets it when `highestCleared >= 3` |
| Pref | `tabs_revealed_seen` | false | the bar's first slide-in; the upgrade step sets it when `highestCleared >= 1` |
| Pref | `cards_revealed_seen` | false | the cards' first rise; the upgrade step sets it when `highestCleared >= 3` |
| Pref | `ui_v11_migrated` | false | the one-time upgrade step below has run |
| Event | `hero_board_tap` | | `ms_since_open`, `result` (`escaped`, `blocked`); once per process, day 0 only |
| Event | `home_reveal` | | `stage` (`tabs`, `daily_chest`), `level`; once per stage |

No Remote Config keys. Keep `tutorial_begin` (Level 1 start) and `tutorial_complete` (Level 1 clear) as they are; the
F1 funnel is `hero_board_tap` → `tutorial_begin` → `tutorial_complete` → `level_complete` with `level = 3`.

## 8. Tests

JUnit, the existing style (`FakeSharedPreferences` for prefs):

- `HomeRevealTest`:
  - `dayZeroWhenNothingCleared`: (0, 0) → dayZero, no tabs, no cards, no ads.
  - `tabsAfterLevelOne`: (1, 1) → tabs, no cards.
  - `cardsAtLevelThree`: (2, 2) → no cards; (3, 3) → cards and ad offers.
  - `upgradeUsesHighestCleared`: (0, 46) → not day zero, everything shown.
- `HeroBoardControllerTest`:
  - `startsWithOneBloomAndThreeArrows`: arrow 0 is ESCAPED; 3 active arrows.
  - `arrowOneIsBlockedUntilArrowTwoGoes`: tap 1 → Blocked (blocker 2); tap 2 → Escaped; tap 1 → Escaped.
  - `neverFails`: ten blocked taps in a row → the board is never failed and taps still work.
  - `resetsAfterClear`: clear all → after the reset delay the board equals `HERO_BOARD`; the tap marker stays null.
  - `praiseOnlyOnFirstEverEscape`: with `heroPraised = false` the first escape asks for a line; afterwards never.
  - `touchesNoProgress`: after a full clear, `arrowsEscaped`, quests and `levelsCleared` are unchanged.
- `CoachRulesTest`:
  - `levelOneCoachUntilFirstEscape`.
  - `blockedLessonOnceOnLevelBoards`: the first blocked tap on Level 2 shows it; the second does not; Daily never.
  - `upgradeSkipsLessonsAlreadyLearned`: `highestCleared = 10` on first 1.1.0 start → `blockedTaught = true`.
- `GardenCardTest` (pure helpers): `nextChestTarget(stars = 24, claimed = {15})` = 30 and fraction 0.8;
  all claimed → null; endless → null.

## 9. Prove it

Emulator (Pixel 8 AVD, API 35), a fresh install of the debug build. Save under `evidence/1.1.0/S4/`:

- `day0.png`: first screen after the splash. Compare with `img/day0.png`: no capsules, no bar, live board, tap marker.
- `day0-nice.png`: right after tapping arrow 2: the bloom, "Nice!" word art.
- `day0-blocked.png`: after tapping arrow 1 first: the blocked visuals and the blocked caption.
- `day0-reset.mp4` (screenrecord, about 8 s): clearing the hero board and its calm reset.
- `l1-coach.png`: Level 1 with the coach card, the tap marker and the Easy chip (the chip appears after S5).
- `home-after-l1.png`: Home after the first win: the bar has slid in; no Daily or chest cards yet.
- `home-after-l3.png`: after Level 3: the Daily and Lucky chest pair, no ad button bigger than "Open".
- `home-returning.png`: a save with `highestCleared = 46`, 1,240 coins, 7 hints, an 11-day streak (use the debug
  menu or a prefs seed). Compare with `img/home.png`.
- `home-larger-text.png`: the same with Larger text on.
- `cold-start.txt`: `adb shell am start -W` for 5 cold starts; TotalTime median under 1,000 ms.
- `first-tap.txt`: the `hero_board_tap` event from DebugView or logcat, showing `ms_since_open`.
- `talkback.txt`: notes from one TalkBack pass on day 0 and on returning Home (every control read with a name).
- `tests.txt`: the unit test summary.

## 10. Done when

- A fresh install lands on day-0 Home, and the hero board escapes, bumps, praises once and resets without ever failing.
- No coins, bar, Daily, chest or ad button shows before the rule in 3.3 allows it, and upgrades skip day 0.
- Level 1 shows the new coach line and tap marker; the blocked lesson appears exactly once, on the first blocked tap.
- Returning Home matches `img/home.png` at 360 dp and stays usable with Larger text.
- No hardcoded user-facing English in the Home files; `AllStringsTranslatedTest` passes.
- Every test in section 8 passes; the evidence in section 9 is committed.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Risk or question | Decision |
|---|---|
| The mini board needs the next level's board, which may take time to generate. | **Reuse the prefetch cache; show the empty tint panel until it is ready; never generate on the main thread.** |
| Hiding the Daily card until Level 3 hides Daily Bloom from new players for a few minutes. | **Accept: the Calendar tab still plays it; F1 says reveal, don't dump.** |
| A player who reinstalls loses `heroPraised` and sees "Nice!" once more on the hero board. | **Accept; harmless.** |
| Upgrading players must not replay lessons they have outgrown. There is no prefs migration code today. | **Add a one-time upgrade step in `ArrowBloomApp.onCreate`: while `ui_v11_migrated` is false, set the three prefs above from `highestCleared`, then set `ui_v11_migrated = true`.** |
| The wordmark changes from "ARROW BLOOM" capitals to "Arrow Bloom". | **Follow the approved design (A); store graphics are not changed by this spec.** |
| Word art "Nice!" on the hero is English in every language (D4). | **As approved; the caption text is translated.** |

When this spec is done, run the self-check ([`SELF-CHECK.md`](SELF-CHECK.md)), write it to `reviews/S4-self-check.md`, and tell
Ajay: "S4 done, self-check passed", with the branch, the commit, the evidence folder and the self-check file.
