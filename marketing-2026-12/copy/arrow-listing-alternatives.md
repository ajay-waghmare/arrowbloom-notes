# Arrow Bloom 1.1.0 store listing: choices, alternatives and what to verify

Files: `arrow-listing-1.1.0.json` (Play API listing shape, 8 locales, the same codes as `listing_v1.json`), `arrow-whatsnew-1.1.0.json` (release notes). Both are built from `src/*.src.js` with `node src/build.js` and checked with `node check-lengths.js` (result in `check.txt`: 0 failures).

## Title (en-US)

Pick: **Arrow Bloom: Arrow Puzzle** (25 characters)
Why: "arrow puzzle" is the genre's main search phrase and the title is the strongest ranking field. The current title ("Arrow Bloom – Tap Logic Puzzle") never says "arrow puzzle" as a phrase. The brand stays first, the keyword sits right after the colon, the pattern players expect in this genre.

| # | Alternative | Chars | Reasoning |
|---|---|---|---|
| 1 | Arrow Bloom: Tap Away Puzzle | 28 | Second biggest mechanic phrase ("tap away", 18 rival titles). Good fallback if Play reads our pick as too close to another app (see risk below). Loses the exact "arrow puzzle" phrase. |
| 2 | Arrow Bloom: Flower Puzzle | 26 | Owns the theme nobody else owns ("flower", "bloom"), low competition, very on-brand. Weak for the high-volume query; better as a later custom store listing for "flower puzzle" searches. |
| 3 | Arrow Bloom: Garden Puzzle | 26 | Same idea with "garden"; matches the journey of gardens and the rim garden. Same trade-off as 2, and "Arrow Garden: Arrow Puzzle" already exists, so slightly confusing. |

Risk to decide before launch: the ASO research found another app titled "Arrow Bloom: Arrow Maze Puzzle" (a different developer). Our pick reads very close to it. If you keep the brand, I still recommend the pick (players type "arrow puzzle", not the brand), but check the live Play search on launch day; if the two show side by side and look confusing, switch to alternative 1. A brand change is a product decision, not a copy one.

## Short description (en-US)

Pick: **Tap arrows out, watch flowers bloom. Calm arrow puzzle, no timer, plays offline.** (80)
Why: the first four words show the mechanic, the next three show the reward that is unique to us, then the main search phrase and the two promises players check (no timer, offline). Uses every one of the 80 characters, no call to action, nothing the build does not do.

| # | Alternative | Chars | Reasoning |
|---|---|---|---|
| 1 | Slide each arrow out and watch flowers bloom. Calm puzzle, no timer, offline. | 77 | The research's choice. Softer verb ("slide"), but drops the phrase "arrow puzzle". |
| 2 | A daily arrow puzzle where every escape blooms. No timer. Plays offline. | 72 | Leads with Daily Bloom and the long-tail "daily arrow puzzle". Good for a custom listing aimed at daily-puzzle searches; less clear about the mechanic for first-time visitors. |
| 3 | Every arrow that escapes opens a flower. A calm arrow puzzle with no timer. | 75 | The most poetic; matches positioning line A on the icon and the first screenshot. Drops "offline". |

## What changed from listing_v1, and why

- Kept: the clear "how it plays" (tap, slide, bump, hearts, stars), no timer, offline, garden names, Daily Bloom same for everyone, hints and grid, solvable levels, solo developer sign-off.
- Improved: the first two lines now sell the feeling (flower on the rim, garden grows) before the rules, because only those lines show before "more". Section headings carry keywords (DAILY BLOOM: A DAILY ARROW PUZZLE, FOR FANS OF ARROW PUZZLE GAMES). Emoji bullets replaced with plain bullets (cleaner on every device, no policy doubt).
- Added for 1.1.0: quests, garden milestones, coins and star chests, calendar, streak shield, arrow styles with preview, optional once-a-day reminder, an honest ads and purchases line.
- Removed: "2,000 levels" (now "thousands of levels", true for the 2,000-level campaign plus Infinite Bloom and still true if the larger level update ships), "a note that climbs with your combo" (not re-checked for 1.1.0), "Out of hearts? The same board starts again" (1.1.0 adds chances to continue, so the old sentence may no longer be exact), the request for a rating.
- en-US keyword count (title + short + full): arrow puzzle 5, garden 7, flower 5, daily 4, hint 4, no timer 3, offline 3, logic puzzle 2, arrow escape 1, tap away 1, unblock 1, brain teaser 1, relaxing 1. Natural sentences only, no keyword lists.
- Local titles follow the research's local search words: de "Pfeil-Rätsel", es-ES "Puzle de flechas", es-419 "Puzzle de flechas", ja "矢印パズル", ko "화살표 퍼즐", pt-BR "Jogo de Setas", tr "Ok Bulmaca". Feature names use the app's own translations (Tägliche Blüte, Flor diaria, デイリーブルーム, 데일리 블룸, Flor do dia, Günün Çiçeği; garden names from the 1.1.0 strings files).
- The `video` field is left out on purpose: the current video shows the 1.0 look. When you upload with the API, either add the old URL back or record a 1.1.0 clip first (a listing update without it clears the video).

## Separate English listings (en-GB, en-AU, en-CA): not added

The ASO research found no spelling or vocabulary difference in the key terms (arrow, puzzle, tap, escape), and the en-US listing is already shown to every English-speaking country. A second English locale only helps if its text differs, and the research rates that as low value before launch. For Tier-1 players a better tool later is a country-targeted custom store listing (up to 50, can change the icon, screenshots and text) once there is traffic to compare. The low-cost-market ads use British-style spelling ("colourful"); the en-US listing and the Tier-1 ad set use US spelling.

## Native review

All seven languages were written in house style but need a quick native read before upload, especially the titles (Turkish "Ok Bulmaca", Portuguese "Jogo de Setas") and the Japanese and Korean short descriptions.

## [verify] before upload: claims checked against origin/feat/v1.1-engagement-upgrade (ec695b6, 9 Dec)

| # | Claim in the copy | Status | Where checked / what to do |
|---|---|---|---|
| 1 | "A warm praise voice" (listing, social AB-V01, AB-V07, Reddit) | [verify] BLOCKER | On the 1.1.0 branch the 30 `res/raw/voice_*.ogg` files are about 5 KB each: the 200 ms chime placeholders named in `docs/voice-licence.md`. The real clips (about 8-10 KB) are on `internal/v1.0.5-vc9` and must be cherry-picked into 1.1.0. If they do not ship, remove the voice phrase in all 8 locales. The voice is synthesised speech (Kokoro TTS, Apache-2.0), so never call it "human". New installs get voice on or off by a 50/50 Remote Config test; the copy only says it exists with a switch. |
| 2 | Thousands of levels, then Infinite Bloom | true | `Gardens.kt`: `CAMPAIGN_LEVELS = 2000`, 20 per garden, endless garden after. |
| 3 | Garden names | true | `values*/strings.xml` garden_* (Meadow ... Moonlight Cove, Infinite Bloom, all 7 languages). |
| 4 | Shaped boards every few levels: hearts, flowers, diamonds, circles | true | `Gardens.kt` (every fifth level takes a shape). |
| 5 | Streak shield can save a day | [verify] | `shield_used` string exists; check how a shield is earned and that it is on in 1.1.0. |
| 6 | Calendar replays this month's Daily Blooms | true | `calendar_subtitle`; some days may cost coins (`unlock_day_coins`), the copy does not say they are free. |
| 7 | Share stars without spoiling the board | true | `DailyBloom.shareText`: stars, arrow count, hearts and hints, no board. |
| 8 | Quests daily, garden milestones, coins, star chests, arrow styles with preview | true | `quests_subtitle`, `achievements_title`, `star_chest_btn`, `shop_styles`, `shop_preview_line`. |
| 9 | Optional reminder, at most once a day, around the usual play time | [verify] | `ReviewAndNotif.kt` picks the usual hour; confirm the daily reminder and the streak notice never both fire on one day. |
| 10 | Plays offline; ads and purchases need a connection | true / [verify] | Levels and the Daily Bloom are generated on the device (`DailyBloom.kt`). Smoke-test 1.1.0 in airplane mode. |
| 11 | Ad-supported, optional rewarded videos for hints and coins | true / [verify] | No banner code in Arrow 1.1.0; interstitials exist behind the Remote Config key `ads_interstitial_enabled`. The copy stays true either way, but the whatsnew line "optional videos, only when you choose" assumes interstitials stay off at launch. Rewarded ads never before Level 3: not claimed. |
| 12 | Purchases: Remove Ads, hint packs, garden starter pack | [verify] | Strings exist (`shop_remove_ads`, `pack_hint_small/large`, `pack_garden_starter`); confirm the SKUs are active in Play Console. |
| 13 | 7 languages | true | `values-de, es, ja, ko, pt-rBR, tr`. |
| 14 | Every level generated and checked solvable | true | `PuzzleGenerator.kt` calls `PuzzleSolver`. |
| 15 | Settings text "plays fully offline and collects no data" (`offline_note`) | app issue, not copy | 1.1.0 adds Firebase and ads, so "collects no data" in the app's Settings screen is likely no longer true and may contradict the Data safety form. Pass to the app owner; the listing does not repeat it. |
| 16 | Block Bloom Winter Bloom 14-21 Dec and its frosty reward; Holiday Bloom 24 Dec - 3 Jan with double coins | [verify] | Dates and multiplier live in Remote Config (Block Bloom log: RC v14, Holiday Bloom promo card ID saved as Draft). Confirm before scheduling pushes, ads and posts. |
| 17 | Block Bloom theme names (Aurora Glass, Royal Bloom, Neon Pulse, Petal Pop, Midnight Zen) | [verify] | Taken from the live store listing; `strings.xml` on release/vc51 still lists older skin names. |
| 18 | Arrow pushes from Firebase Messaging; return gift after 3+ days is a hint | [verify] | Confirm FCM ships in 1.1.0 and what the return gift gives (`ReviewAndNotif.kt`, `MIN_DAYS_AWAY = 3`). |
