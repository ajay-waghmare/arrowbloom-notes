# U5 · A gentle Level 2 and 3, honest counts, a feedback row and four small fixes

> **For Gemini**
> - **Source:** experience audit, 26 Dec 2026, findings PAC-02, F05, F03, D12, D08, PAC-04. The feedback row (3.7) comes from the production-application plan, not the audit.
> - **Branch:** `internal/v1.0.6-vc10`, cut from `internal/v1.0.5-vc9` (`f9e59dd`). 1.0.6, versionCode 10.
> - **Rule AB-001:** no new dependency, permission or SDK.
> - **Order and delivery:** U1, U2, U3, U4, then U5, on the one branch. U5 is one self-contained commit. It ships in 1.0.6 only if it is done and verified by 1 January; otherwise S9 carries it into 1.1.0.
> - **Proof:** evidence in `evidence/1.0.6/U5/` (app repo); self-check in `specs-1.0.6/reviews/U5-self-check.md` (notes repo), checks A1–A13 of `specs-1.1.0/SELF-CHECK.md`, with the branch `internal/v1.0.6-vc10` and without A9 (ads; this build is offline).
> - **Size:** M.

## 1. Why

- **Level 2 is a spike.** Level 1 cannot be failed. Level 2 then has 8 arrows with only 2 free, so a first blind tap loses a heart three times in four.
- **Replays inflate everything.** Every replay pays full coins and counts as another level cleared, so replaying Level 1 three times unlocks the Daily Bloom and the chest.
- **Settings promises reminders** that can never arrive in the offline build.
- **The Shop preview draws a broken arrow.**
- **A screen reader cannot open a ready chest** in Gardens.
- **A careful, slow player never hears the top praise.**
- **Testers have no one-tap way to write to us.** Google turned down the first production application for too little testing, and Play shows no written tester feedback.

## 2. Scope

**In**
- New boards for Levels 2 and 3, and dropping an old saved run on those two levels.
- Coins, levels cleared, perfect clears and the two clear quests count on a first clear only; a replay pays for new stars.
- The Reminders section in Settings is hidden in 1.0.x and kept for 1.1.0.
- The Shop preview arrow, the chest's screen-reader click, the chain praise cap.
- A "Send feedback" row in Settings.

**Out**
- Every other level: Level 1 and Levels 4 and up do not change.
- The Daily board, the curve after Level 80, stars, hearts, hints, prices.
- Correcting counts or coins already inflated on a player's phone.
- Real reminders (1.1.0).
- An in-app form, attachments, logs or any network code for feedback.
- The version bump to 1.0.6 (versionCode 10). It is the release step, not part of this commit.

**Files you own (new)**
- `app/src/main/java/com/aweagle/arrowbloom/ui/screens/FeedbackMail.kt`
- `app/src/test/java/com/aweagle/arrowbloom/ui/screens/FeedbackMailTest.kt`
- `app/src/test/java/com/aweagle/arrowbloom/data/ClearRewardTest.kt`
- `app/src/test/java/com/aweagle/arrowbloom/ui/hubs/ShopPreviewBoardTest.kt`
- `app/src/test/java/com/aweagle/arrowbloom/engagement/ReminderSectionTest.kt`

**Files you touch**
- `app/build.gradle.kts` (one `buildConfigField` line)
- `app/src/main/res/values*/strings.xml` (seven files, two new keys)
- Under `app/src/main/java/com/aweagle/arrowbloom/`: `engine/Gardens.kt`, `data/RunCodec.kt`, `data/Economy.kt`, `ui/GameViewModel.kt` (`finishBoard` only), `ui/overlays/Celebration.kt` (the coin row, and the height sum that depends on it: step 6), `ui/screens/SettingsScreen.kt`, `ui/hubs/ShopScreen.kt`, `ui/hubs/GardensScreen.kt` (star chest only), `engagement/PraiseDirector.kt`
- Under `app/src/test/java/com/aweagle/arrowbloom/`: `engine/GardensTest.kt`, `data/RunCodecAndPrefsTest.kt`, `engagement/PraiseDirectorTest.kt`

**Other specs**
- None is required. U5 builds and ships on `f9e59dd` alone or on top of U1–U3, with or without U4. No spec follows it on this branch.
- Line numbers in section 4 are from `f9e59dd`. After U1–U4 they move: find the quoted text.
- U1 moves saved runs into two slots and reads them through `RunCodec.decode`, so the old-board rule stays inside `decode`. A half-done run from 1.0.5 on Level 2 or 3 is dropped (3.1); U1's "a half-done run survives the update" holds for every other board. If a U1 test expects a hand-written `v2|LEVEL|2` or `v2|LEVEL|3` string to resume, move that case to Level 4 and name it in the self-check.
- U3 also edits the celebration and `finishBoard`. Whatever the layout is by then, the rule in 3.2 stands: no coin row and no spacer when `outcome.coinsEarned` is 0. U3 adds up the card's height to fit the screen; build step 6 says what that sum is for a card without the coin row.

## 3. The design

**Pictures.** The subsections below link to pictures of the new states (gallery: [`img/README.md`](img/README.md)). Where a picture and section 3 differ, section 3 wins. The pictures show an example player (2 saved hints on Levels 2 and 3; Level 46 replayed, with 24 of 30 stars towards the chest). Those numbers are only examples: the app shows the player's own data. The "3 free" tag under the bulb in the two level pictures comes from U4. Without U4 the bulb shows one number, as today.

### 3.1 Levels 2 and 3

**Picture:** [`img/level2-new-board.png`](img/level2-new-board.png), [`img/level3-new-board.png`](img/level3-new-board.png).

Both are rectangle boards. The seed stays as it is.

| Level | Columns × rows | Length | Fill | Straightness | Max arrows | Attempts | Inward bias | Board you must get |
|---|---|---|---|---|---|---|---|---|
| 2 | 5 × 6 | 2–3 | 0.55 | 0.6 | 6 | 1 | 0 | 6 arrows, 5 free, depth 2 |
| 3 | 5 × 7 | 2–3 | 0.65 | 0.6 | 8 | 1 | 0.3 | 8 arrows, 6 free, depth 2 |

**The two boards are exact.** On 26 Dec 2026 the app's own level generator (the engine files at `f9e59dd`, unchanged, with the seed that `PuzzleGenerator.generateLevel` uses) was run with these settings. The build must produce these boards, and the pictures show them. Cells are `row,column`; row 0 is at the top and column 0 at the left. The body lists the head first. "Waits" means blocked at the start; every other arrow is free.

| Arrow | Level 2: direction, body | Level 3: direction, body |
|---|---|---|
| 1 | RIGHT `2,2` `2,1` `2,0` (waits) | UP `0,1` `1,1` `2,1` |
| 2 | RIGHT `2,4` `2,3` | DOWN `4,1` `3,1` `3,0` (waits) |
| 3 | DOWN `5,1` `4,1` | DOWN `1,2` `0,2` `0,3` (waits) |
| 4 | DOWN `5,0` `4,0` | LEFT `6,2` `6,3` |
| 5 | RIGHT `3,4` `3,3` | RIGHT `1,4` `1,3` |
| 6 | LEFT `1,3` `1,4` `0,4` | UP `1,0` `2,0` |
| 7 | | RIGHT `5,4` `5,3` |
| 8 | | LEFT `5,0` `5,1` `5,2` |

Today Level 2 is 8 arrows with 2 free (depth 4) and Level 3 is 8 with 5 free. Level 4 (10 arrows, 3 free) stays as the first thinking board. The hearts tip on Level 2 and the hint tip on Level 3 do not change.

**A half-played Level 2 or 3 from 1.0.5** names arrows of the old board. After the update it is dropped: the level starts fresh with full hearts and no message. Saved runs on every other level and on the Daily resume as before. Stars and progress are kept.

### 3.2 What counts, and what a replay pays

**Picture:** [`img/cel-replay-no-coins.png`](img/cel-replay-no-coins.png).

"First clear" means: for a level, this level was never cleared; for the Daily, this date was never cleared.

| | First clear | Replay with more stars than your best | Replay with the same or fewer |
|---|---|---|---|
| Coins | full, as today | the difference only (below) | 0 |
| Levels cleared | +1 | 0 | 0 |
| "Clear N levels" quest | +1 | 0 | 0 |
| Perfect clears and the 5-star quest | +1 if 5 stars | +1 if this is the first 5 stars here | 0 |
| Stars, chest progress, New best | as today | as today | as today |
| Daily Bloom quest, streak, history | as today | as today | as today |

The difference is `coinsForClear(new stars) − coinsForClear(best stars)`. It adds no new number: 4 coins for each new star, plus the existing 12 for reaching 5 stars.

- Level 1 first time at 5 stars pays 47. A replay at 5 stars pays 0.
- A level cleared at 3 stars and replayed at 5 pays 20.

The same rule covers the Daily ("Play again"), so a finished Daily no longer pays again. Home's stats, achievements and the Home reveal read the same two counters, so they need no change.

**Celebration with 0 coins:** the coin row (coin, number) and the 10 dp space above it are not drawn. No "+0", no coin sounds (already guarded). No new words. The chest row or streak row keeps its own 10 dp above it, so it sits 10 dp under the board. The card is shorter by the coin row and one 10 dp space. With U3 in, the board may use that room (build step 6).

### 3.3 Settings in 1.0.x

**Picture:** [`img/settings-106.png`](img/settings-106.png) (3.3 and 3.7 together).

The "Reminders" label, its row, the blocked hint and the 18 dp space above the label are not drawn. "Sound", "Comfort" and "Help and more" keep their spacing. The saved reminder preference is left untouched.

### 3.4 Shop preview

The fourth arrow points **left**, along its own line. Nothing else in the preview changes.

### 3.5 Ready chest in Gardens

It looks as today. A screen reader now reads "Chest ready!" as a button, and a double tap claims it. Unready and claimed chests read as today and are not buttons.

### 3.6 Praise

Up to **5** chain lines per board (was 3), one for each tier: 3, 5, 8, 12, 16. The 2.5 s gap, one line per tier per board and the clear and fail lines stay. See section 11.

### 3.7 Send feedback

**Picture:** [`img/settings-106.png`](img/settings-106.png) (3.3 and 3.7 together).

- A row in Settings under "Help and more", between "Rate Arrow Bloom" and "Privacy policy". Same row style as its neighbours: 56 dp minimum height, 24 dp envelope icon, label "Send feedback".
- A tap opens the phone's email app with a draft. The player reads it, types and sends it, or closes it. The app itself sends nothing.

| Part of the draft | Content |
|---|---|
| To | the developer contact address on the Play listing (Ajay confirms) |
| Subject | `Arrow Bloom 1.0.6 feedback` (the version name of the build) |
| Body | two empty lines, a `---` line, then `App version: 1.0.6 (10)` and `Device: <manufacturer> <model>` |

- **No email app:** a short toast, "No email app on this device". Nothing else happens.
- The subject and body are in English in every language: they are read by the developer.

## 4. Today in the code

Paths are under `app/src/main/java/com/aweagle/arrowbloom/` unless they start with `app/`. Commit `f9e59dd`.

| What | path:line | The quoted line |
|---|---|---|
| Only Level 1 is special | `engine/Gardens.kt:204` | `if (lvl == 1) {` |
| A level's settings come only from there | `engine/PuzzleGenerator.kt:47` | `fun getConfigForLevel(level: Int): LevelConfig = Gardens.configFor(level)` |
| Settings and seed decide the board | `engine/PuzzleGenerator.kt:50` | `fun generateLevel(level: Int): Board = generate(getConfigForLevel(level), Random(seed = level * 31337L + 20261020L))` |
| The comment that pins 1–2,000 | `engine/Gardens.kt:42` | `* levels"). Levels 1–2,000 are the 1.0.x journey and stay exactly as shipped (GardensTest pins them with a` |
| The golden hash | `app/src/test/java/com/aweagle/arrowbloom/engine/GardensTest.kt:87` | `const val GOLDEN_1_TO_2000 = "a0172c66935d091682dda0f51bacaba467417aa2b8cb2bbc55bc22fab296fc74"` |
| One save header | `data/RunCodec.kt:26` | `private const val HEADER = "v2"` |
| Decode accepts only it | `data/RunCodec.kt:42` | `if (p.size != 7 \|\| p[0] != HEADER) return null` |
| A test expects v2 for Level 3 | `app/src/test/java/com/aweagle/arrowbloom/data/RunCodecAndPrefsTest.kt:31` | `assertTrue(RunCodec.encode(SavedRun(RunMode.LEVEL, 3, 0L, listOf(1), 0, 0)).startsWith("v2\|"))` |
| Every clear counts | `ui/GameViewModel.kt:940` | `prefs.levelsCleared += 1` |
| Every 5-star counts | `ui/GameViewModel.kt:942` | `prefs.perfectClears += 1` |
| Clear quest on every clear | `ui/GameViewModel.kt:945` | `bumpQuestProgress(QuestType.CLEAR_LEVELS, 1, add = true)` |
| Full pay every time | `ui/GameViewModel.kt:957` | `val coinsEarned = Economy.coinsForClear(level, stars, difficulty, mode == RunMode.DAILY)` |
| Daily history is written here | `ui/GameViewModel.kt:1017` | `prefs.recordDailyHistory(dayEpoch, stars)` |
| The pay rule to reuse | `data/Economy.kt:18` | `fun coinsForClear(level: Int, stars: Int, difficulty: Difficulty, isDaily: Boolean): Int {` |
| The coin amount on the card | `ui/overlays/Celebration.kt:626` | `text = "+$displayedCoins",` |
| Reminders always shown | `ui/screens/SettingsScreen.kt:315` | `SectionLabel(stringResource(R.string.section_reminders), theme.accent)` |
| Scheduling does nothing | `engagement/ReviewAndNotif.kt:272` | `fun reschedule(context: Context, prefs: Prefs, analytics: Analytics? = null, nowMs: Long = System.currentTimeMillis()) = Unit` |
| Flags live here | `app/build.gradle.kts:34` | `buildConfigField("boolean", "BILLING_ENABLED", "false")` |
| The broken preview arrow | `ui/hubs/ShopScreen.kt:102` | `4 to Arrow(4, GridPos(2, 2), Direction.UP, listOf(GridPos(2, 3), GridPos(2, 2))),` |
| Chest semantics clear the click | `ui/hubs/GardensScreen.kt:446` | `.clearAndSetSemantics { contentDescription = desc }` |
| Praise cap | `engagement/PraiseDirector.kt:163` | `const val MAX_CHAIN_LINES = 3` |
| The test of the old cap | `app/src/test/java/com/aweagle/arrowbloom/engagement/PraiseDirectorTest.kt:91` | `fun maxThreeChainLinesPerBoard() {` |
| Highest level before this clear | `ui/GameViewModel.kt:932` | `val prevHighest = prefs.highestCleared` |
| Place for the new lines | `ui/GameViewModel.kt:939` | `val wasFirstClear = prefs.levelsCleared == 0` |
| Stars are recorded much later | `ui/GameViewModel.kt:971` | `val newBest = prefs.recordStars(level, stars)` |
| The Daily history | `data/Prefs.kt:147` | `fun dailyHistory(): Map<Long, Int> =` |
| The card that draws the coins | `ui/overlays/Celebration.kt:568` | `private fun CelebrationWhiteCard(` |
| The card's own padding (12 top, 16 bottom) | `ui/overlays/Celebration.kt:600` | `.padding(start = 16.dp, top = 12.dp, end = 16.dp, bottom = 16.dp),` |
| The space above the coin row | `ui/overlays/Celebration.kt:618` | `Spacer(Modifier.height(10.dp))` |
| The name of the last Settings section | `app/src/main/res/values/strings.xml:95` | `<string name="settings_section_help_more">Help and more</string>` |
| The new row goes after this row | `ui/screens/SettingsScreen.kt:363` | `icon = Icons.Filled.StarRate,` |
| Settings' own toast pattern | `ui/screens/SettingsScreen.kt:146` | `}.onFailure { Toast.makeText(context, R.string.could_not_open_link, Toast.LENGTH_SHORT).show() }` |
| Row height | `ui/design/Controls.kt:233` | `.heightIn(min = 56.dp)` |
| The only permission | `app/src/main/AndroidManifest.xml:5` | `<uses-permission android:name="android.permission.VIBRATE" />` |

## 5. Build steps

1. **Boards.** In `Gardens.configFor`, right after the `lvl == 1` block, add:
   ```kotlin
   // Two gentle boards after the first (audit PAC-02, 26 Dec 2026).
   if (lvl == 2) {
       return LevelConfig(levelNumber = 2, rows = 6, cols = 5, minLength = 2, maxLength = 3, fill = 0.55f, straightness = 0.6f, maxArrows = 6, attempts = 1, inwardBias = 0f)
   }
   if (lvl == 3) {
       return LevelConfig(levelNumber = 3, rows = 7, cols = 5, minLength = 2, maxLength = 3, fill = 0.65f, straightness = 0.6f, maxArrows = 8, attempts = 1, inwardBias = 0.3f)
   }
   ```
   Update the `CAMPAIGN_LEVELS` comment: Levels 2 and 3 were made easier on 26 Dec 2026; all others of 1–2,000 are as shipped.
   These settings and the unchanged seed fully decide the two boards of 3.1. If a built board differs although the settings match, stop and report it. Do not tune the settings, the seed or the generator.
2. **Golden hash.** Set `GOLDEN_1_TO_2000` to `68ad44e882ef383d4eafc75e331161539dbf5c924eb7b67fdd81b29954df29d1`. Only the two config strings for Levels 2 and 3 differ from the old input. If your hash differs, your parameters differ: fix the code, do not paste your own hash. Update that test's comment.
3. **Old saves.** In `RunCodec`:
   - Add `private const val HEADER_GENTLE = "v3"`.
   - Add `private fun headerFor(mode: RunMode, level: Int) = if (mode == RunMode.LEVEL && (level == 2 || level == 3)) HEADER_GENTLE else HEADER`.
   - `encode` writes `headerFor(run.mode, run.level)`.
   - `decode` parses the mode and level, then returns null unless `p[0] == headerFor(mode, level)`.
   - Update the format comment.
   - In `saveFromAnOlderGenerator_isDropped`, change the second assertion's level from 3 to 4. This is the only change to that existing assertion.
4. **Reward rule.** At the end of `Economy` add a pure function, with `data class ClearReward(val coins: Int, val countsLevel: Boolean, val countsPerfect: Boolean)` in the same file:
   ```kotlin
   /** [previousBest] is null when this level or Daily date was never cleared. */
   fun clearReward(level: Int, stars: Int, difficulty: Difficulty, isDaily: Boolean, previousBest: Int?): ClearReward {
       val now = coinsForClear(level, stars, difficulty, isDaily)
       val before = previousBest?.let { coinsForClear(level, it, difficulty, isDaily) } ?: 0
       return ClearReward(
           coins = (now - before).coerceAtLeast(0),
           countsLevel = previousBest == null,
           countsPerfect = stars == Scoring.MAX_STARS && (previousBest ?: 0) < Scoring.MAX_STARS,
       )
   }
   ```
5. **`finishBoard`.** Directly after `val wasFirstClear = prefs.levelsCleared == 0` (before `levelsCleared += 1`, the quest bumps, `recordStars` and `recordDailyHistory`):
   ```kotlin
   val previousBest: Int? = if (mode == RunMode.DAILY) {
       prefs.dailyHistory()[dailyDate.toEpochDay()]
   } else {
       prefs.bestStars()[level] ?: if (level <= prevHighest) Scoring.MAX_STARS else null
   }
   val reward = Economy.clearReward(level, stars, difficulty, mode == RunMode.DAILY, previousBest)
   ```
   - `levelsCleared += 1` and the `CLEAR_LEVELS` bump run only when `reward.countsLevel`.
   - `perfectClears += 1` and the `PERFECT_CLEARS` bump run only when `reward.countsPerfect`.
   - `coinsEarned = reward.coins`.
   - `wasFirstClear`, `recordStars`, the streak code and the `DAILY_BLOOM` bump stay as they are.
6. **Celebration.** In `CelebrationWhiteCard`, wrap the `Spacer(Modifier.height(10.dp))` that follows `ClearedGardenBoard` and the coin `Row` after it in `if (outcome.coinsEarned > 0) { … }`. That composable has no `baseCoins`; `outcome.coinsEarned` is above 0 exactly when the base amount was, because doubling needs a positive amount. The "New best" chip is inside this row and hides with it.
   With U3 in, its build step 4 changes this part of the card. So:
   - The 10 dp spacer and the coin row no longer sit next to each other: the row is inside the measured column. Put the same condition on each. The spacer under the board is drawn only when the board is drawn **and** `outcome.coinsEarned > 0`. The 10 dp spacer under U3's "Daily Bloom is open" block (U3 step 9) stays: that card always pays coins.
   - The card's fixed part in the "rest" height is then **28 dp, not 38 dp**: 12 top padding + 16 bottom padding, without the 10 dp spacer. U3 already writes it as `if (outcome.coinsEarned > 0) 38 else 28`: check that it is there, and add it if it is not. With 38 dp the board would be 10 dp smaller than it can be, or hidden when it just fits.
   - Without U3 there is no such sum: leave today's `maxCardHeight - 134.dp` as it is.
7. **Reminders.** In `app/build.gradle.kts`, next to `BILLING_ENABLED`, add `buildConfigField("boolean", "REMINDERS_ENABLED", "false")`. In `SettingsContent`, wrap everything from the `Spacer(18.dp)` above the Reminders label to the end of the `!state.systemNotificationsAllowed` block in `if (BuildConfig.REMINDERS_ENABLED) { … }`. The `Spacer(18.dp)` before "Help and more" stays outside. When this is ported to 1.1.0, that branch sets the flag to `"true"`.
8. **Shop.** Change `Direction.UP` to `Direction.LEFT` for preview arrow 4. Make `SHOP_PREVIEW_BOARD` `internal` for the test.
9. **Chest.** In the star chest `Column` modifier, put the click first and the semantics after it:
   ```kotlin
   .weight(1f)
   .then(if (claimable) Modifier.pressable { onClaim(thr) } else Modifier)
   .clearAndSetSemantics {
       contentDescription = desc
       if (claimable) role = Role.Button
   },
   ```
   Import `androidx.compose.ui.semantics.Role` and `androidx.compose.ui.semantics.role`.
10. **Praise.** `MAX_CHAIN_LINES = 5`. Replace the old cap test as named in section 8.
11. **Feedback mail.** New file `FeedbackMail.kt`, package `com.aweagle.arrowbloom.ui.screens`, no Android imports:
    ```kotlin
    /** One-tap tester feedback (26 Dec 2026): Play shows no written tester feedback. The app sends nothing. */
    object FeedbackMail {
        /** The developer contact address on the Play listing (Ajay confirms). */
        const val ADDRESS = ""

        fun subject(versionName: String): String = "Arrow Bloom $versionName feedback"

        fun body(versionName: String, versionCode: Int, manufacturer: String, model: String): String =
            "\n\n---\nApp version: $versionName ($versionCode)\nDevice: $manufacturer $model"
    }
    ```
    Ask Ajay for the address (`10-questions-for-gemini.md`); do not guess it or take it from git settings. It is written in this one constant and nowhere else.
12. **The row.** Give `SettingsContent` an `onFeedback: () -> Unit` parameter (pass `{}` in the preview). Between the rate row and the privacy row, inside `if (FeedbackMail.ADDRESS.isNotBlank()) { … }`, add a `SettingsRow` with `icon = Icons.Filled.Email`, `label = stringResource(R.string.send_feedback)`, `onClick = onFeedback`. In `SettingsScreen`:
    ```kotlin
    onFeedback = {
        vm.feedback.tap()
        val subject = FeedbackMail.subject(BuildConfig.VERSION_NAME)
        val body = FeedbackMail.body(BuildConfig.VERSION_NAME, BuildConfig.VERSION_CODE, Build.MANUFACTURER, Build.MODEL)
        val mailto = "mailto:${FeedbackMail.ADDRESS}?subject=${Uri.encode(subject)}&body=${Uri.encode(body)}"
        runCatching {
            context.startActivity(
                Intent(Intent.ACTION_SENDTO, mailto.toUri())
                    .putExtra(Intent.EXTRA_SUBJECT, subject)
                    .putExtra(Intent.EXTRA_TEXT, body)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
            )
        }.onFailure { Toast.makeText(context, R.string.feedback_no_email_app, Toast.LENGTH_SHORT).show() }
    },
    ```
    Import `android.net.Uri`. Do not add `resolveActivity`, a `<queries>` entry or anything to the manifest.
13. Run `./gradlew testDebugUnitTest lintDebug`, then the release build (`./gradlew assembleRelease`).
14. Commit everything in this spec as one commit, so S9 can port it on its own.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass). No changed or removed keys.

| Key | English |
|---|---|
| `send_feedback` | Send feedback |
| `feedback_no_email_app` | No email app on this device |

| Locale | `send_feedback` | `feedback_no_email_app` |
|---|---|---|
| de | Feedback senden | Keine E-Mail-App auf diesem Gerät |
| es | Enviar comentarios | No hay app de correo en este dispositivo |
| ja | フィードバックを送る | この端末にメールアプリがありません |
| ko | 의견 보내기 | 이 기기에 이메일 앱이 없습니다 |
| pt-rBR | Enviar feedback | Nenhum app de e-mail neste dispositivo |
| tr | Geri bildirim gönder | Bu cihazda e-posta uygulaması yok |

The mail's subject and body are constants in `FeedbackMail`, not resources (3.7).

## 7. Settings, Remote Config and analytics

- New build flag `REMINDERS_ENABLED` (false in 1.0.x, true in 1.1.0). It is not a player setting.
- No new prefs, Remote Config keys or analytics events.

## 8. Tests

| Test | What it proves |
|---|---|
| `GardensTest.levelsTwoAndThree_areGentle` (new) | `generateLevel(2)` has 6 arrows and `generateLevel(3)` has 8, and each arrow, by its id, has the head and direction of the table in 3.1; on both boards at least 60% are free at the start (today: 25% and 62%, so also assert the arrow counts) |
| `GardensTest.levels1to2000_areUnchangedByThe40kJourney` (new hash) | No other board config moved |
| `RunCodecAndPrefsTest.oldSaveOnLevelTwoOrThree_isDropped` (new) | `v2\|LEVEL\|2…` and `v2\|LEVEL\|3…` decode to null; `v2\|LEVEL\|4…` and a `v2\|DAILY…` save still decode |
| `RunCodecAndPrefsTest.gentleLevels_roundTrip` (new) | A run saved on Level 2 or 3 by this build decodes to itself |
| `ClearRewardTest.firstClearPaysInFullAndCounts` | Level 1, 5 stars, EASY, never cleared: 47 coins, counts level and perfect |
| `ClearRewardTest.replayWithNoBetterStarsPaysNothing` | Best 5 replayed at 5 or 3, and best 3 at 3: 0 coins, counts nothing |
| `ClearRewardTest.improvementPaysTheDifference` | Best 3, now 5: 20 coins, counts perfect, not level |
| `ClearRewardTest.dailyFollowsTheSameRule` | A cleared date pays only the improvement |
| `ShopPreviewBoardTest.everyHeadPointsAwayFromItsOwnLine` | For every preview arrow, the cell `head.moved(direction.opposite)` is in its body (fails for today's arrow 4); no two arrows share a cell |
| `ReminderSectionTest.sectionShowsOnlyWhenTheAppCanPost` | `BuildConfig.REMINDERS_ENABLED` equals whether `src/main/AndroidManifest.xml` contains `POST_NOTIFICATIONS`; holds in 1.0.x and 1.1.0 |
| `PraiseDirectorTest.slowPlayerReachesTheTopTier` (replaces `maxThreeChainLinesPerBoard`) | Chains 3, 5, 8, 12, 16 at 4 s apart each give a line, the last "Unstoppable!" |
| `FeedbackMailTest.subjectAndBodyCarryVersionAndDevice` | `subject("1.0.6")` is `Arrow Bloom 1.0.6 feedback`; `body("1.0.6", 10, "Acme", "One")` contains `1.0.6 (10)` and `Acme One` |

All other existing tests pass unchanged, including `PlaythroughTest`. The chest fix has no unit test (no Compose UI test library, and AB-001 allows no new dependency); section 9 proves it. The string checker of A4 reads only S1–S8 files, so compare section 6 with the resources by hand and note it in the self-check.

## 9. Prove it

Save under `evidence/1.0.6/U5/`:

1. `l2.png`, `l3.png`: a fresh install, both boards at the start. Every arrow is where 3.1 and `img/level2-new-board.png`, `img/level3-new-board.png` put it.
2. `upgrade.mp4` (build 1.0.5 from `f9e59dd` and this build with the same signing, for example two debug builds): install 1.0.5, clear Level 1, make one move on Level 2, install 1.0.6 over it, open the level: the new board, three hearts, no crash.
3. `replay.mp4`: clear Level 1, note coins and Home stats, replay it with the same stars: no coin row, coins and counts unchanged. Screenshot the Home stats before and after. Also save `replay-celebration.png` at 360 × 640 dp, from a replay of Level 4 or higher with the same stars: no coin row, and the chest row 10 dp under the board. With U3 in, the card ends 12 dp above the main pill (8 dp gap and 4 dp for the shadow); 22 dp means the 28 dp rule of step 6 is missing.
4. `settings.png`: no Reminders section.
5. `shop.png`: the preview for two arrow styles.
6. `chest.xml` and `chest.png`: clear Levels 1–3 at 5 stars (15 stars), open Gardens, save `adb shell uiautomator dump`; the ready chest node is `clickable="true"` with "Chest ready!". With TalkBack on, double-tap claims it.
7. `tests.txt`: the unit test and lint output with counts.
8. `feedback-row.png`, `feedback-mail.png`, `feedback-no-app.png`: the row; the draft with subject and body, with the To line blacked out; the toast on an emulator with every email app disabled.

For check A5, compare the screenshots with section 3 and with the pictures in `specs-1.0.6/img/`. Where a picture and section 3 differ, section 3 wins.

No email address appears in any evidence file or in the self-check. If the A13 scan matches the one `ADDRESS` line in `FeedbackMail.kt`, that hit is expected; record it without the value. Any other hit fails.

## 10. Done when

- [ ] Levels 2 and 3 match section 3.1, arrow by arrow, and the golden hash matches step 2.
- [ ] A half-played Level 2 or 3 from 1.0.5 starts fresh; other saved runs resume.
- [ ] A replay with no new stars changes no coin and no count, for a level and for the Daily.
- [ ] No "+0" on any celebration. With U3 in, a card without the coin row counts 28 dp as its fixed part (step 6).
- [ ] Settings shows no Reminders section.
- [ ] The Shop preview has no broken arrow.
- [ ] TalkBack claims a ready chest.
- [ ] The praise cap is what Ajay confirmed (default 5).
- [ ] "Send feedback" opens a draft with the address Ajay confirmed, the subject and the body of 3.7; with no email app the toast shows.
- [ ] All tests pass, lint has 0 errors, the release build is OK, the manifest and dependencies are unchanged.
- [ ] One commit; evidence and self-check are saved where the header says.

## 11. Risks and decisions

**Risks**
- A tester who was on Level 2 or 3 loses the moves of that one board. It is at most 8 arrows.
- The new Levels 2 and 3 are rated Easy, so Level 2 pays 4 coins less than before (it was Normal).
- The fourth Shop preview arrow is now blocked by its neighbour. The preview cannot be tapped, so nothing shows it.
- If U5 misses 1 January, testers on 1.0.6 have no feedback row.

**Settled, build as written**
- "Clear N levels" now needs new levels or dates, as the audit says.
- Counts and coins already inflated on testers' phones are left as they are.
- A level at or below the highest cleared with no star record counts as already cleared at 5 stars (pays 0).

**Decisions for Ajay** (the default in bold is built unless he says otherwise)

Approved by Ajay on 26 Dec 2026 ("Go with all the defaults"): every default below is the decision. The feedback address itself still comes from Ajay to Gemini; it is never written in these notes.

| # | Question | Default |
|---|---|---|
| 1 | Praise cap. The approved sound spec says 3 lines a board; 5 lets every tier be heard. | **Raise to 5.** If he says no, leave the constant and its test as they are. |
| 2 | What a replay pays. A flat token would be a new number and could be farmed on Level 1. | **Only the difference for new stars.** |
| 3 | The level tiles in Gardens have the same semantics order as the chest (`ui/hubs/GardensScreen.kt:531`). The audit names only the chest. | **Leave them in this spec.** If he agrees, apply the same two-line order there. |
| 4 | A "Send feedback" row, so testers can write in one tap. | **Add it.** |
| 5 | Which address the draft goes to. | **The developer contact address on the Play listing.** He confirms it and gives it to Gemini. |
