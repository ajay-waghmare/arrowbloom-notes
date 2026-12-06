# S6 · WP-4: hubs, Daily Bloom and coming back

> **For Gemini**
> - **Design:** Arrow Bloom design PDF v4, approved by Ajay on 6 Dec 2026, UI direction A (the look comes from S1's
>   tokens). Pages 10–12 (F5–F9), 20–21 (hub screens and the lock screen) and 26 (build changes). Screens: `img/gardens.png`, `img/calendar.png`, `img/quests.png`,
>   `img/shop.png`, `img/lock.png`.
> - **Decisions:** D6 (streak repair), D7 (no ad button before Level 3, never the biggest), D11 (no child-directed art or
>   voice).
> - **Branch:** `feat/v1.1-engagement-upgrade`. Build after S5.
> - **Size:** L. It may ship as two merge requests: (a) 3.1–3.4 the four hubs; (b) 3.5–3.6 Daily rules and coming back.

## 1. Why

The four hubs are where a session gets its shape and where players come back to. Today they are four lists of the same
flat cards (Section E root cause 4 and 5): Gardens does not open at the player's garden and shows 100 gardens in one
long list; the Calendar is a grey table with English month and weekday letters; Quests has equal-size "Claim" and
"Watch ad" buttons; the Shop shows no preview of a style before it costs 1,000 coins. Reminders fire at the usual
hour, the permission is asked from a Home card on day 1, and a missed day with no shield ends a streak.

The approved flows fix each of these: F5 (a daily ritual that forgives a missed day), F6 (a visible next goal for
months), F7 (a reason to play three more boards, then stop happy), F8 (personal arrows, honest prices) and F9 (bring
players back without nagging). It also covers Section E WP-4 and the AB-BUG-05 items in `HubScreens.kt`.

## 2. Scope

**In**
- Gardens: opens at the current garden; cleared gardens fold; the chest track; level tiles at 48 dp or more.
- Calendar (Daily Bloom): streak card, locale-aware month grid, legend, archive play, streak repair.
- Quests: segmented tabs, quest rows, Claim all, next achievement, the achievements list.
- Shop: live style preview, the style carousel, honest prices, Restore purchases.
- Coming back: permission timing, the reminder time, one message a day, the win-back after 3 days, the return gift,
  review prompt rules, `reminder_opened`.
- The Daily share text with the streak.

**Out**
- The garden-complete moment ("Full bloom!", `img/gardenDone.png`) and the Daily clear celebration: S7.
- Home's Daily and chest cards: S4.
- Settings layout: S1 (S6 only turns the reminder row into a time).
- Tablet layouts: S8.

**Files you own**
- `ui/screens/HubScreens.kt`. Split it into `ui/hubs/GardensScreen.kt`, `ui/hubs/CalendarScreen.kt`,
  `ui/hubs/QuestsScreen.kt` and `ui/hubs/ShopScreen.kt`.
- `engagement/ReviewAndNotif.kt` (`ReviewRules`, `NotifCardRules`, `WinBackScheduler`, `WinBackReceiver`).
- `data/StreakRules.kt`.

**Files you touch**
- `ui/GameViewModel.kt`: streak repair, Claim all, restore, return gift, the permission pre-prompt.
- `daily/DailyBloom.kt`: `shareText` gets the streak.
- `monetize/PlayBillingHost.kt`: a public `restore()`.
- `MainActivity.kt`: read the reminder extra for `reminder_opened`.
- `ui/screens/SettingsScreen.kt`: the reminder time row.
- `data/Prefs.kt`, `analytics/Analytics.kt`, `res/values*/strings.xml`.

**From earlier specs**
- S1: `BloomCard`, `CapsulePill`, `SegmentedTabs`, `SettingsRow`, pills, `ProgressRing`, `BloomProgressBar`,
  `GoldProgressBar`, `ChestIcon`, `MiniFlower`, `LocalGardenTheme`.
- S3: `ArrowCanvas(interactive = false)` and `BoardPreview` for the Shop preview.
- S4: `state.reveal` (`adOffers`). S5: the hoisted scroll states and the global toast.

## 3. The design

### 3.1 Gardens (F6, `img/gardens.png`)

Top to bottom, side padding 20 dp:

1. **Header:** `gardens_title` "Your gardens" (`NunitoBlack` 28 sp); below it `gardens_progress` "%1$s of %2$s levels
   bloomed" (14 sp `TextSecondary`; numbers with grouping: "47 of 2,000"). Gear on the right.
2. **Cleared gardens, folded:** one compact card each (padding 10 / 14 dp, the garden's tint as a 90° gradient to
   white): `MiniFlower(18.dp)` in that garden's petal colours, "2. Orchard · L21–40" (`garden_row` "%1$d. %2$s ·
   L%3$d–%4$d", Bold), and on the right a check + "92★" in that garden's accent. Tapping one expands it in place (its
   chest track and tiles); one expanded at a time.
3. **Current garden card:** 2 dp accent border, padding 12 / 14 dp.
   - `.k2` `garden_current` "Current garden"; below it "3. Lagoon · L41–60" (`NunitoBlack` 20 sp).
   - On the right: star 20 dp (`StarGold`) + "24/100" Bold.
   - **Chest track:** a `BloomProgressBar` (stars / 100) with five 36 dp markers at 15, 30, 50, 80 and 100%:
     - claimed: accent circle with a white check;
     - not yet: white circle with `ChestIcon(22.dp)`;
     - claimable: the chest bounces (scale 1 → 1.12 → 1, every 900 ms) inside a gold glow; tap → `vm.claimStarChest`
       (unchanged), the lid opens (S1), the toast shows (S5), the coins count up on the capsule;
     - under each marker "15★" (11 sp Bold `TextSecondary`).
   - **Level tiles:** 5 columns, gap 8 dp, each tile 52 dp high, 16 dp radius:
     - cleared: the number (15 sp ExtraBold) and its best stars (9 dp stars) below; tap replays it (`vm.startLevel`);
     - current: accent fill, white number and a play icon; tap plays;
     - locked: the number in the dot colour, not tappable;
     - content description `a11y_level_tile` "Level %1$d, %2$d of 5 stars" / "Level %1$d, locked".
4. **The next locked garden:** card with that garden's tint gradient, "4. Dusk · L61–80" Bold, `garden_opens_at` "Opens
   at Level %1$d", a lock icon in that garden's accent.
5. **All later gardens:** collapsed behind a `GhostButton` `gardens_show_more` "%1$d more gardens". Expanded, they
   are compact locked rows.
6. **Endless** (after level 2,000): the current card shows `garden_endless_label` (S4), the level number, and a Play
   pill instead of the chest track and tiles.

**Scroll:** opened from the bar, Gardens scrolls so the current garden card sits 8 dp under the header (animated,
300 ms; Reduce motion: jump). Back from a game that was started from Gardens, it keeps S5's saved position.

Removes AB-BUG-05: the hardcoded "Tier" line (`HubScreens.kt:184`) goes (tiers are not in the design); the unused
`accent` (`HubScreens.kt:139`) is now the border and markers; the 6 dp chest chips become 36 dp markers inside a 48 dp
touch area.

### 3.2 Calendar: the Daily Bloom almanac (F5, `img/calendar.png`, palette DAILY)

1. **Header:** `daily_bloom` "Daily Bloom" (28 sp) and a share icon button (shares today's result when played,
   else `share_invite`).
2. **Streak card** (DAILY tint at 150° to white, padding 14 / 16 dp):
   - flame 54 dp (`HeartRed`) and `streak_days` "11-day streak" (the existing plurals, `NunitoBlack` 28 sp);
   - the line under it:
     - not played today: `streak_play_to_extend` "Play today to make it %1$d";
     - played today: `streak_done_today` "Done today. See you tomorrow!";
     - repair available (3.5): `streak_repair_line` "You missed yesterday. Play it now to keep your streak.";
     - no streak: `streak_start` (exists).
   - A row: when a shield is ready, a `CapsulePill` with a navy shield (`#2B4C7E`) and `shield_ready_pill` "1 shield
     ready"; then `streak_next_milestone` "Next milestone: %1$d days" (the next of 7, 30, 100; hidden above 100).
3. **Month title:** the month and year from `DateTimeFormatter.ofPattern("LLLL yyyy", locale)` (17 sp Bold), with back
   and forward chevrons (48 dp) from October 2026 (the Daily epoch) to the current month.
4. **Grid** (`BloomCard`, padding 10 / 8 dp): 7 columns. The header row uses
   `DayOfWeek.getDisplayName(TextStyle.NARROW, locale)` starting at `WeekFields.of(locale).firstDayOfWeek` (12 sp Bold
   `TextMuted`). Day cells are 48 dp high:
   - cleared: `MiniFlower(30.dp)`;
   - saved by a shield: the shield icon (26 dp, `#2B4C7E`);
   - today: a 38 dp ring (3 dp accent, 4 dp halo at 14%) around the number (14 sp ExtraBold);
   - a past day not played: the number in `TextMuted`, tappable (archive);
   - the repair day (3.5): the number with a small accent dot and the ring dashed;
   - future days and days before the epoch: the number in the dot colour, not tappable.
   Content descriptions: `a11y_day_cleared` "%1$s, cleared, %2$d stars", `a11y_day_shield` "%1$s, saved by a shield",
   `a11y_day_missed` "%1$s, not played", `a11y_day_today` "%1$s, today".
5. **Legend:** `MiniFlower(18.dp)` `legend_cleared` "Cleared" · shield `legend_shield` "Saved by a shield" · ring
   `legend_today` "Today" (12.5 sp `TextSecondary`).
6. **Button:** not played today: `PrimaryPill` `daily_play_number` "Play Daily Bloom #%1$d". Played: `SoftPill`
   `daily_done_stars` (S4) and the share button.
7. **A selected past day** (tap a missed day): a card under the grid with the date, then:
   - the repair day: `PrimaryPill` `streak_repair_play` "Play to repair your streak" (free, 3.5);
   - other days: `SoftPill` `unlock_day_coins` (exists, 100 coins) and, only when `reveal.adOffers` and an ad is ready,
     a text link `unlock_day_ad` "Or watch an ad". Today's two calls stay: `vm.playArchivedDailyWithCoins`,
     `vm.playArchivedDailyWithAd`.

Removes AB-BUG-05: the English month name (`HubScreens.kt:296`) and the weekday letters (`HubScreens.kt:299`); the
8 dp day cells become 48 dp.

### 3.3 Quests (F7, `img/quests.png`)

1. **Header:** `quests_title` "Quests" (28 sp) and a coin `CapsulePill`.
2. **`SegmentedTabs`** (48 dp): `quests_tab_today` "Today" | `quests_tab_achievements` "Achievements". The selected tab
   survives rotation (`rememberSaveable`).
3. **Today tab:**
   - `quests_refresh_in` "New quests in %1$d h %2$d m" (to local midnight; refresh each minute).
   - Three quest cards (padding 12 / 14 dp): a 44 dp icon tile (14 dp radius, accent at 10%) with the type's icon; the
     quest text (`describe()`, 15 sp Bold) and "3/5" on the right; a `BloomProgressBar` (MEADOW green when done).
     On the right:
     - not done: a reward pill (34 dp): coin + amount, or bulb + hints;
     - done, not claimed: a `PrimaryPill` `claim_free` "Claim" (40 dp, MEADOW green). Under it, only when
       `reveal.adOffers` and an ad is ready, a text link `claim_2x_link` "2× with an ad" (`vm.claimQuest(idx, true)`).
       This replaces today's two equal buttons (`HubScreens.kt:416`–`417`);
     - claimed: a check and `claimed_label` (exists).
   - **Claim all** (F7): when two or more quests are claimable, a `PrimaryPill` `quests_claim_all` "Claim all" above
     the list. `vm.claimAllQuests()` claims each one without the 2× and shows one toast with the total.
   - **Next achievement card:** `.k2` `achievement_next` "Next achievement"; the unclaimed achievement with the highest
     progress fraction: its name, "7 of 10", and a `GoldProgressBar`.
4. **Achievements tab:** all 14 rows, each with its name, a `GoldProgressBar` and "7 of 10". Claimable rows get a
   2 dp MEADOW border and a `Claim` pill; claimed rows are muted with a check.
5. **Quest done during play** (F7 "a toast and a chime"): when a quest becomes done mid-board, show the toast
   `quest_done_toast` "Quest done: %1$s" and play S2's `coinTick`, once per quest per day.

### 3.4 Shop (F8, `img/shop.png`)

1. **Header:** `shop_title` "Shop" (28 sp) and a coin `CapsulePill`. This replaces the hardcoded "Coins · Hints" line
   (`HubScreens.kt:458`).
2. `.k2` `shop_styles` "Arrow styles".
3. **Preview card** (`BloomCard`, padding 12 dp): a 6 × 3 board (cell 40 dp) drawn with S3's
   `ArrowCanvas(interactive = false)` in the **selected style** on a tint panel (the style's own tint, 180° to white).
   Below: the style name (`NunitoBlack` 20 sp) with `shop_preview_line` "Preview on a real board", and the action
   button (48 dp, 150 dp wide) in the style's head colour:
   - not owned: coin icon + price ("400"); not enough coins: disabled, with `shop_need_more` "%1$d more coins" under it;
   - owned: `shop_use` "Use";
   - in use: `shop_in_use` "In use", disabled.
   Tapping a style in the carousel only changes the preview; nothing is bought without the button.
4. **Carousel:** a `LazyRow` of 96 dp style cards (16 dp radius): a small arrow swatch in the style's colours, the name
   (12 sp Bold) and the price in `GoldText` (or `shop_in_use` in MEADOW green). The previewed one has a 3 dp border in
   its head colour. Prices from `ArrowStyles` (0, 250, 400, 550, 750, 1,000), with grouping.
5. **Free coins** (only when `reveal.adOffers` and ads are on): a `SoftPill` row `shop_free_coins_row` "Watch an ad ·
   +%1$d coins" (`COINS_AD_TOP_UP`). Never a primary button (D7). Replaces `HubScreens.kt:464`.
6. `.k2` `shop_support` "Support the garden", then 56 dp rows (only when `BillingHost.available`):
   - Remove ads: `shop_remove_ads` (exists) and the store price; when bought, `shop_ads_removed` "Ads removed ✓";
   - each pack in `sellablePacks`: its name (`pack_hint_small` "Hint pack, small", `pack_hint_large` "Hint pack,
     large", `pack_garden_starter` "Garden starter"), a contents line `pack_contents` "%1$d hints + %2$d coins", and
     the price from Play (`ProductDetails.formattedPrice`). Never show the fallback `priceLabel` text. Hide a pack
     whose details did not load. Replaces the hardcoded "Hints + Coins" text (`HubScreens.kt:506`).
7. **Restore purchases:** an underlined `GhostButton` `shop_restore` "Restore purchases". Make
   `PlayBillingHost.restorePurchases()` public as `restore(onDone: (Int) -> Unit)` (add it to the `BillingHost`
   interface with a no-op in the disabled host). Toasts: `restore_done` "Purchases restored" or `restore_none` "No
   purchases to restore".
8. **Honesty rules (F8):** no countdown offers, no "best value" or crossed-out prices, no random rewards for money.

### 3.5 Daily Bloom rules: streak repair and the share text (F5, D6)

**Streak repair** (pure, in `StreakRules`):

```kotlin
enum class StreakState { NONE, ACTIVE, SHIELDED, REPAIRABLE, BROKEN }

/** Where the streak stands today, before anything is played. */
fun state(lastDay: Long, today: Long, streak: Int, shieldUsed: Boolean, repairUsedForDay: Long): StreakState

/** Clearing yesterday's board today keeps the streak: yesterday counts, then today can count too. */
fun repair(lastDay: Long, today: Long, streak: Int): Outcome   // Outcome(streak + 1, usedShield = false, resetShield = false)
```

- `REPAIRABLE` when exactly one day was missed (`today - lastDay == 2`), no shield covers it, the streak was at least 1,
  and no repair was used for that missed day (`repairUsedForDay != today - 1`).
- `current()` keeps returning 0 for a repairable streak (nothing else changes), but Home (S4) and the Calendar show the
  repair line while `state == REPAIRABLE`.
- Playing the repair: `vm.startDaily(yesterday)` with a `repair = true` flag; free (no coins, no ad). On clear:
  `lastDailyDay = yesterday`, `dailyStreak = streak + 1`, `streakRepairDay = yesterday`, then today's board can be
  played as usual. Log `streak_repaired`.
- The repair window ends at local midnight (F5: "within 24 h").

**Share text** (`DailyBloom.shareText` gets `streak: Int`), kept in English as today:

```
🌸 Arrow Bloom Daily #48 · 5★ · 12-day streak
⭐⭐⭐⭐⭐ · 23 arrows · perfect clear
Can you get all five stars? <store url>
```

The " · 12-day streak" part shows only when the streak is 2 or more.

### 3.6 Coming back (F9, `img/lock.png`)

1. **Permission timing.** Never on day 0, and never as a Home card before the first Daily clear.
   - After the **first Daily Bloom clear ever**, when the celebration closes (S7 calls `vm.onDailyCelebrationClosed()`),
     show a bottom sheet (`BloomCard`, 32 dp top radius): `notif_ask_title` "Want a nudge for tomorrow's Daily Bloom?",
     `notif_ask_body` "One message a day at most. You pick the time.", a time chip (default: the usual play hour), and
     `notif_ask_yes` "Remind me" / `not_now` "Not now".
   - "Remind me": on API 33 and up, launch the system permission request (`MainActivity.kt:85`–`91`); on grant, save
     the time, set `notificationsOn`, `reschedule`. "Not now": ask again after 7 days, at most 3 times.
   - Home's notification card (S4 restyles it) follows the same rule: `NotifCardRules` gets `dailyClearedOnce` and shows
     nothing before it.
2. **The reminder time.** Settings' "Daily Bloom reminder" row (S1) shows the time ("7:00 pm") or "Off"; tap opens a
   Material 3 time picker with an Off button. Pref `reminder_minute` (minute of the day; −1 = the usual hour, as
   today's `usualHour`). `reschedule` uses it.
3. **One message a day.** `reschedule` plans at most one notice per calendar day:
   - **tomorrow at the reminder time:** `STREAK_GUARD` when the streak is **3 or more** and today is cleared (today's
     rule uses 2, `ReviewAndNotif.kt:237`), else `DAILY_CHALLENGE`;
   - **day +3 at the reminder time:** `WIN_BACK` (today it is day +2, `ReviewAndNotif.kt:234`).
   Each app open reschedules, so a player who plays daily never gets the win-back.
4. **Texts** (from the lock screen):

   | Kind | Title | Text |
   |---|---|---|
   | `DAILY_CHALLENGE` | `notif_daily_title` "Daily Bloom #%1$d is ready" | streak ≥ 2: `notif_daily_text_streak` "Keep your %1$d-day streak growing. About 2 minutes."; else `notif_daily_text` "About 2 minutes. The same board for everyone." |
   | `STREAK_GUARD` | `notif_streak_title` "Protect your %1$d-day streak" (exists) | `notif_streak_text` "Today's Daily Bloom is waiting. About 2 minutes." |
   | `WIN_BACK` | `notif_winback_title` "Your garden misses you" | `notif_winback_text` "We kept a hint for you. Come back and bloom." |

   `PlannedNotice` and the receiver carry the format argument (the Daily number for tomorrow's date, or the streak).
5. **The return gift** (F9 "a gift, not guilt"): on an app open after 3 or more days away (`last_active_day`), add
   1 hint to the bank, once per absence, and show the toast `return_gift_toast` "Welcome back! A hint is waiting for
   you." Log `return_gift` with `days_away`. It does not depend on the notification.
6. **`reminder_opened`** (AB-BUG-03; `Analytics.kt:55` exists but never fires): the receiver's content intent carries
   `EXTRA_KIND`; `MainActivity` logs `reminder_opened` with `kind` in `onCreate` and `onNewIntent`.
7. **Review prompt** (F9: "after a 5★ clear, from day 1, after 3+ games, never after a fail"). Change
   `ReviewRules.evaluate` so the only trigger is a 5★ clear (a level from Level 2 on, or the Daily). The
   `LEVEL_WIN` and `RETURNING_MILESTONE` moments go. The other guards stay (enabled, not rated, not day 0, 3+ games,
   5 days between prompts). S7 calls it after the celebration closes, never from the fail sheet.

## 4. Today in the code (`85682bc`)

| What | Where | Line today |
|---|---|---|
| Gardens accent declared | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:139` | `val accent = state.palette.accent` |
| Hardcoded tier line | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:184` | `Text("Tier ${g.tier} · $stars / $maxStars ★", color = TextSecondary, fontSize = 12.sp)` |
| Chest chip claim | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:210` | `.clickable(enabled = ready) { vm.claimStarChest(g.index, thr) }` |
| Level tile tap | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:245` | `.clickable(enabled = lvlUnlocked) { vm.startLevel(lvl) }` |
| English month name | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:296` | `Text("${ym.month.name.lowercase().replaceFirstChar { it.uppercase() }} ${ym.year}", fontWeight = FontWeight.Bold, color = accent, fontSize = 16.sp)` |
| English weekday letters | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:299` | `listOf("M", "T", "W", "T", "F", "S", "S").forEach {` |
| Small day cells | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:329` | `.padding(vertical = 8.dp),` |
| Equal claim and ad buttons | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:417` | `PrimaryButton(stringResource(R.string.claim_2x_ad), container = accent, enabled = !state.adBusy, onClick = { vm.claimQuest(idx, doubled = true) }, modifier = Modifier.weigh` |
| Hardcoded coins and hints | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:458` | `Text("${state.coins} Coins · ${state.hintBank} Hints", color = GoldText, fontWeight = FontWeight.Bold, fontSize = 12.sp, modifier = Modifier.padding(horizontal = 10.dp, vertical =` |
| Free coins as the primary button | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:464` | `PrimaryButton(stringResource(R.string.shop_free_coins), leading = Icons.Filled.PlayCircle, container = accent, enabled = !state.adBusy, onClick = { vm.watchAdForCoins() })` |
| Hardcoded pack text | `app/src/main/java/com/aweagle/arrowbloom/ui/screens/HubScreens.kt:506` | `SoftButton("${pack.hints} Hints + ${pack.coins} Coins · ${pack.priceLabel}", onClick = { vm.purchasePack(pack) })` |
| Pack fallback prices | `app/src/main/java/com/aweagle/arrowbloom/monetize/PlayBillingHost.kt:31` | `StorePack("hint_pack_small", hints = 5, coins = 100, priceLabel = "$0.99"),` |
| Restore is private | `app/src/main/java/com/aweagle/arrowbloom/monetize/PlayBillingHost.kt:122` | `private fun restorePurchases() {` |
| Shield rule | `app/src/main/java/com/aweagle/arrowbloom/data/StreakRules.kt:16` | `fun shieldAvailable(streak: Int, shieldUsed: Boolean): Boolean = !shieldUsed && streak >= SHIELD_MIN_STREAK` |
| Daily epoch | `app/src/main/java/com/aweagle/arrowbloom/daily/DailyBloom.kt:16` | `val EPOCH: LocalDate = LocalDate.of(2026, 10, 20)` |
| Share text signature | `app/src/main/java/com/aweagle/arrowbloom/daily/DailyBloom.kt:29` | `fun shareText(number: Int, stars: Int, arrows: Int, blockedTaps: Int, hintsUsed: Int, storeUrl: String): String {` |
| Win-back at day +2 | `app/src/main/java/com/aweagle/arrowbloom/engagement/ReviewAndNotif.kt:234` | `val winBackAt = today.plusDays(2).atTime(hour, 0).atZone(zone).toInstant().toEpochMilli()` |
| Streak guard from 2 | `app/src/main/java/com/aweagle/arrowbloom/engagement/ReviewAndNotif.kt:237` | `if (prefs.dailyStreak >= 2 && prefs.lastDailyDay == today.toEpochDay()) {` |
| Home notif card from day 1 | `app/src/main/java/com/aweagle/arrowbloom/engagement/ReviewAndNotif.kt:164` | `if (firstOpenDay <= 0L \|\| today <= firstOpenDay) return false` |
| Review on any level win | `app/src/main/java/com/aweagle/arrowbloom/engagement/ReviewAndNotif.kt:43` | `fun evaluate(` |
| `reminder_opened` never fired | `app/src/main/java/com/aweagle/arrowbloom/analytics/Analytics.kt:55` | `const val REMINDER_OPENED = "reminder_opened"` |
| Win-back text today | `app/src/main/res/values/strings.xml:215` | `<string name="notif_winback_title">Your gardens miss you</string>` |

## 5. Build steps

**Merge request (a): the four hubs**
1. Split `HubScreens.kt` into the four files; each takes S5's hoisted scroll state.
2. Gardens (3.1): pure helpers first (`GardenRows.of(currentLevel, bestStars, claimed)` → folded, current, next,
   rest), then the UI and the auto-scroll.
3. Calendar (3.2): the grid from a pure `MonthGrid.of(yearMonth, locale, history, today, repairDay)`.
4. Quests (3.3): `claimAllQuests()`, the done toast, the next-achievement pick.
5. Shop (3.4): preview, carousel, support rows, `restore()`.

**Merge request (b): Daily rules and coming back**
6. `StreakRules.state()` and `repair()` with tests; the repair flag through `startDaily`/`finishBoard`.
7. `shareText` with the streak.
8. `WinBackScheduler.reschedule`: reminder time, one per day, streak guard from 3, win-back at day +3; the texts and
   their arguments.
9. The permission sheet, `NotifCardRules` with `dailyClearedOnce`, the Settings time row.
10. The return gift, `reminder_opened`, `ReviewRules.evaluate`.
11. Strings, tests, proof.

## 6. Strings

New (English; add de, es, ja, ko, pt-rBR and tr; `AllStringsTranslatedTest` must pass):

| Key | English |
|---|---|
| `gardens_progress` | %1$s of %2$s levels bloomed |
| `garden_row` | %1$d. %2$s · L%3$d–%4$d |
| `garden_current` | Current garden |
| `garden_opens_at` | Opens at Level %1$d |
| `gardens_show_more` | %1$d more gardens |
| `a11y_level_tile` | Level %1$d, %2$d of 5 stars |
| `a11y_level_locked` | Level %1$d, locked |
| `streak_play_to_extend` | Play today to make it %1$d |
| `streak_done_today` | Done today. See you tomorrow! |
| `streak_repair_line` | You missed yesterday. Play it now to keep your streak. |
| `streak_repair_play` | Play to repair your streak |
| `shield_ready_pill` | 1 shield ready |
| `streak_next_milestone` | Next milestone: %1$d days |
| `legend_cleared` | Cleared |
| `legend_shield` | Saved by a shield |
| `legend_today` | Today |
| `daily_play_number` | Play Daily Bloom #%1$d |
| `a11y_day_cleared` | %1$s, cleared, %2$d stars |
| `a11y_day_shield` | %1$s, saved by a shield |
| `a11y_day_missed` | %1$s, not played |
| `a11y_day_today` | %1$s, today |
| `share_invite` | Try today's Arrow Bloom Daily, the same board for everyone. |
| `quests_tab_today` | Today |
| `quests_tab_achievements` | Achievements |
| `quests_refresh_in` | New quests in %1$d h %2$d m |
| `quests_claim_all` | Claim all |
| `claim_2x_link` | 2× with an ad |
| `achievement_next` | Next achievement |
| `quest_done_toast` | Quest done: %1$s |
| `shop_preview_line` | Preview on a real board |
| `shop_need_more` | %1$d more coins |
| `shop_use` | Use |
| `shop_in_use` | In use |
| `shop_free_coins_row` | Watch an ad · +%1$d coins |
| `shop_support` | Support the garden |
| `shop_ads_removed` | Ads removed ✓ |
| `pack_hint_small` | Hint pack, small |
| `pack_hint_large` | Hint pack, large |
| `pack_garden_starter` | Garden starter |
| `pack_contents` | %1$d hints + %2$d coins |
| `shop_restore` | Restore purchases |
| `restore_done` | Purchases restored |
| `restore_none` | No purchases to restore |
| `notif_ask_title` | Want a nudge for tomorrow's Daily Bloom? |
| `notif_ask_body` | One message a day at most. You pick the time. |
| `notif_ask_yes` | Remind me |
| `notif_daily_text_streak` | Keep your %1$d-day streak growing. About 2 minutes. |
| `return_gift_toast` | Welcome back! A hint is waiting for you. |
| `settings_reminder_off` | Off |

Changed text (existing keys; update all seven languages):

| Key | Today | New |
|---|---|---|
| `gardens_title` | 2,000-Level Journey | Your gardens |
| `unlock_day_ad` | Watch Ad to Play | Or watch an ad |
| `quests_title` | Daily Quests | Quests |
| `shop_title` | Garden Workshop | Shop |
| `shop_styles` | Arrow Ink & Petal Styles | Arrow styles |
| `notif_daily_title` | Today's Daily Bloom is ready | Daily Bloom #%1$d is ready |
| `notif_daily_text` | Take a calm break — clear today's arrow path and grow your streak. | About 2 minutes. The same board for everyone. |
| `notif_streak_text` | Quick Daily Bloom puzzle is waiting on your board. | Today's Daily Bloom is waiting. About 2 minutes. |
| `notif_winback_title` | Your gardens miss you | Your garden misses you |
| `notif_winback_text` | Come clear a calm arrow board — fresh puzzles and chests await. | We kept a hint for you. Come back and bloom. |

Reused: `daily_bloom` (Calendar header), `streak_days` (plurals, streak card), `not_now` (permission sheet),
`claim_free`, `claimed_label`, `unlock_day_coins`, `shop_remove_ads`, `streak_start`, `daily_done_stars` (S4),
`garden_endless_label` (S4). Retire when no caller is left: `claim_2x_ad`, `shop_free_coins`, and `shield_ready` (the
long Home line, which S4's Home no longer shows).

## 7. Settings, Remote Config and analytics

| Kind | Name | Default | Notes |
|---|---|---|---|
| Pref | `reminder_minute` | −1 | minute of the day; −1 = the usual play hour |
| Pref | `streak_repair_day` | −1 | the missed epoch day a repair was used for |
| Pref | `daily_cleared_once` | false | set at the first Daily clear; the upgrade step (S4) sets it when the Daily history is not empty |
| Pref | `notif_ask_count`, `notif_ask_last_day` | 0, 0 | the permission sheet, at most 3 times, 7 days apart |
| Pref | `last_active_day`, `return_gift_day` | 0, 0 | the return gift |
| Event | `streak_repair_offered` / `streak_repaired` | | `streak` |
| Event | `notif_ask` | | `result` (`shown`, `yes`, `no`, `granted`, `denied`) |
| Event | `reminder_time_set` | | `minute` (or −2 for Off) |
| Event | `return_gift` | | `days_away` |
| Event | `quest_claim_all` | | `count` |
| Event | `shop_preview` | | `style` |
| Event | `reminder_opened` (exists) | | `kind` |

No Remote Config keys. The existing `reminder_mode` and `reminder_variant` keys keep working.

## 8. Tests

- `StreakRulesTest` (extend): `repairableAfterOneMissedDayWithoutShield`; `shieldCoversInsteadOfRepair`;
  `notRepairableAfterTwoMissedDays`; `repairOnlyOncePerMissedDay`; `repairThenTodayCountsTwice` (streak 5, miss one
  day, repair → 6, clear today → 7); `repairWindowEndsAtMidnight`.
- `DailyShareTextTest`: the streak part from 2; none at 0 or 1; the first line format.
- `WinBackPlanTest` (pure `plan(...)` extracted from `reschedule`): one notice per day; streak guard only from 3; win-back
  at day +3; the reminder minute is used when set; nothing when notifications are off.
- `NotifCardRulesTest`: nothing before the first Daily clear.
- `NotifAskRulesTest`: after the first Daily clear only; 7 days apart; at most 3.
- `ReturnGiftTest`: 3 days away gives 1 hint once; 2 days gives nothing.
- `ReviewRulesTest`: 5★ level from Level 2 and 5★ Daily trigger; a 4★ win, Level 1 and any fail never do.
- `MonthGridTest`: Sunday-first (en-US) and Monday-first (de) layouts; the epoch month starts at 20 October; today's cell.
- `GardenRowsTest`: folding, the next locked garden, the count of the rest, endless.
- `ClaimAllTest`: claims only claimable quests, no 2×, one total.

## 9. Prove it

Pixel 8 AVD, API 35. Save under `evidence/1.1.0/S6/`:

- `gardens.png`, `calendar.png`, `quests.png`, `shop.png`, each next to its `img/` mock-up, with a seeded save
  (Level 47, 24★ in Lagoon, an 11-day streak with a shield, 1,240 coins).
- `gardens-open.mp4`: open Gardens from the bar, the auto-scroll, expand a folded garden, claim a chest.
- `calendar-de.png`: the Calendar in German (month name and Monday-first weekdays).
- `repair.mp4`: a seeded streak of 5 with yesterday missed and no shield: the repair line, play yesterday, the streak
  becomes 6, then play today: 7.
- `quests-claim-all.png` with two claimable quests.
- `shop-preview.mp4`: tap through three styles; the preview board changes; buy one.
- `notif-ask.png`: the sheet after the first Daily clear; `notif-lock.png`: the three notifications forced from a debug
  action (`adb shell am broadcast` to the receiver with each kind).
- `reminder-opened.txt`: the `reminder_opened` event in DebugView or logcat after tapping a notification.
- `tests.txt`.

## 10. Done when

- Every screen matches its mock-up at 360 dp; no hardcoded English is left in the hub files; touch targets are 48 dp
  or more; `AllStringsTranslatedTest` passes.
- Gardens opens at the current garden; Claim all works; the Shop previews before buying and restores purchases.
- A missed day can be repaired once, free, until midnight; the share text carries the streak.
- At most one notification a day; the permission is asked only after the first Daily clear; the win-back comes at
  day +3 with a gift on return; `reminder_opened` fires.
- The review prompt comes only after a 5★ clear.
- The tests in section 8 pass; the evidence in section 9 is committed.

## 11. Risks and decisions (the default in bold is approved: Ajay, 6 Dec)

| Risk or question | Decision |
|---|---|
| The Calendar mock-up says "Next at 14 days", but the milestones are 7, 30 and 100. | **Show the next milestone (30). No new shield rule.** |
| The lock-screen mock-up shows "Your Lagoon chest is 1★ away"; F9's rules have no such notice. | **Not built in 1.1.0 (one message a day stays Daily or streak).** |
| The return gift could be farmed by changing the device date. | **Accept: one hint; `last_active_day` only moves forward.** |
| Asking for the permission later lowers how many players get reminders in week 1. | **Follow F9; measure with `notif_ask` and `notification_permission`.** |
| Removing the tier text hides the tier number. | **Accept: the garden number and name carry progress in B.** |
| Archive days before 20 Oct 2026 do not exist. | **The grid starts at the epoch month; earlier days are not tappable.** |

When this spec is done, run the self-check ([`SELF-CHECK.md`](SELF-CHECK.md)), write it to `reviews/S6-self-check.md`, and tell
Ajay: "S6 done, self-check passed", with the branch, the commit(s), the evidence folder and the self-check file.
