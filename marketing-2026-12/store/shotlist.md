# Arrow Bloom 1.1.0: screenshot shot list

What to capture from the **1.1.0 build** so that `render-shots.js` can frame it. Captions and garden colours already
sit in `shots-1.1.0.json`; this file says what must be **on screen** under each caption, and how to get it.

Rule for every shot: the caption must be true for the screen under it. If a capture cannot show what its caption
says, change the caption in `shots-1.1.0.json` (5 words or fewer), never fake the screen. Anything marked
**[verify]** must be checked against the 1.1.0 build before upload.

Order matters: Play shows the first three shots in search results and on the listing before any scroll. They tell
the story: **1 the core loop** (tap, slide, bloom), **2 the satisfaction** (a board full of flowers with praise),
**3 the variety** (gardens; Daily Bloom follows in 4).

## Phone (8 shots, AVD 1080 x 2400, portrait, framed to 1080 x 1920)

| # | File (`captures-1.1.0/phone/`) | Caption / subcaption | Frame | Screen and exact state |
|---|---|---|---|---|
| 1 | `01-core.png` | **Tap. Slide. Bloom.** / Each arrow leaves along its own line | LAGOON | A Lagoon level (41 to 60; 47 is the design reference) about halfway through: 5 to 8 blooms already on the board, 8 or more arrows left. The capture catches one arrow **mid-slide**: the moving arrow highlighted in the garden accent, its head already past the board edge, the dotted flight path showing. Three hearts, the Chain chip showing a chain of 3 or more. Nothing pressed in the bottom bar. |
| 2 | `02-clear.png` | **Clear it. Watch it bloom.** / Every arrow that leaves opens a flower | MEADOW | A Meadow level (3 to 19, not a multiple of 5) with **2 or 3 arrows left** and 12 or more blooms on the board, captured while the chain praise word art is on screen: a chain of 8 shows "Excellent!", 12 shows "Awesome!" (chain tiers 3/5/8/12/16 in `PraiseDirector`). Three hearts. |
| 3 | `03-gardens.png` | **A journey of gardens** / Thousands of levels, then Infinite Bloom | ORCHARD | The **Gardens** tab: "Your gardens" header with the levels-bloomed count, Meadow done (stars shown), the current garden card open (Orchard or Lagoon) with several starred level tiles and the next garden locked below. The count on screen must match what ships (2,000 or the 40,000 update) **[verify]**; the subcaption stays "Thousands of levels" either way. |
| 4 | `04-daily.png` | **One Daily Bloom a day** / The same board for everyone | DAILY | Today's **Daily Bloom** board in the Daily palette, mid-play with 5 or more blooms, title "Daily Bloom #N" and the "Same board for everyone" line visible. Alternative if the board looks thin: the Home screen with the Daily Bloom card showing a streak of 3 or more days. |
| 5 | `05-shapes.png` | **Boards with heart** / Hearts, flowers and diamonds along the way | SAKURA | A **heart-shaped** board (shapes come on every 5th level from 5; level 20 was a heart in 1.0.1, check which multiple of 5 draws a heart in 1.1.0 **[verify]**), about a third cleared so the outline still reads as a heart and blooms sit inside it. |
| 6 | `06-hint.png` | **Stuck? A hint helps** / It lights an arrow that can leave now | AURORA | An Aurora level (81 to 100), dense board, right after tapping **Hint**: the hinted arrow lit, the Hint button showing its count. No dialog on screen (if the hint count is 0 a rewarded-ad offer appears: do not capture that). |
| 7 | `07-calm.png` | **No timer. Three hearts.** / A blocked arrow bumps back, nothing more | DUSK | A Dusk level (61 to 80) captured **during the bump** of a blocked arrow: the arrow drawn in the error colour, hearts showing 2 of 3. No fail screen, no dialog. |
| 8 | `08-quests.png` | **Fresh quests every day** / Clear levels, bloom arrows, build chains | AMBER | The **Quests** tab ("Fresh challenges every day") with 3 or more quests, one or two partly done and one complete. Check that no price or "Buy" text is visible (Play: no prices in screenshots). |

## Tablets (4 shots each, landscape)

**Orientation: landscape, 1920 x 1080 for 7-inch and 2560 x 1440 for 10-inch (both 16:9).** Why: 1.1.0 has a
dedicated wide layout (`GameScreenWide`, `GameLayoutMode.WIDE_LANDSCAPE`: board and praise on the left, level,
hearts, chain, chest progress and buttons on the right, the `tablet.png` design). The app locks phones to portrait
but lets tablets rotate (`OrientationRule`: portrait only below 600 dp smallest width), and the wide layout needs
an expanded width (840 dp or more) in landscape. Portrait tablet captures would only show a stretched phone
layout; landscape shows the one screen that is truly made for tablets, which is what Play's large-screen
reviewers and tablet users look for. The same template frames both sizes; 10-inch renders at 4/3 scale.

| # | File (`captures-1.1.0/tablet-7in/` and `tablet-10in/`) | Caption / subcaption | Frame | Screen and exact state |
|---|---|---|---|---|
| 1 | `01-core.png` | **Tap. Slide. Bloom.** / Each arrow leaves along its own line | LAGOON | Wide game screen on a Lagoon level, an arrow mid-slide with its flight path, blooms on the board, the right panel showing "Garden 3 · Lagoon", Level number, hearts, chain chip, chest progress. |
| 2 | `02-clear.png` | **Clear it. Watch it bloom.** / Every arrow that leaves opens a flower | MEADOW | Wide game screen, 2 or 3 arrows left, many blooms, the praise word art ("Excellent!" or "Awesome!") under the board. |
| 3 | `03-garden.png` | **A journey of gardens** / Finish one and it bursts into full bloom | ORCHARD | The **garden complete** celebration in its two-column wide layout (`GardenComplete`, `twoColWide`): "Full bloom!", the 20-flower garden, the chest reward and the next garden card. Capture after the confetti settles, before tapping on. |
| 4 | `04-daily.png` | **One Daily Bloom a day** / The same board for everyone | DAILY | The Daily Bloom board in the wide layout, mid-play. |

## Capture recipe (emulator, 1.1.0 debug build)

The debug build draws the same UI as release; its long-press hooks only help to navigate. Run from Git Bash in
the ArrowBloom repo with an emulator already running. The repo's `tools/emulator/common.sh` has the helpers
(`fresh`, `tapon`, `lp`, `autotap`, `cap`).

1. **Build and install** the 1.1.0 debug APK: `./gradlew :app:assembleDebug`, then `fresh` (reinstall, clear
   data, launch). English (United States) device language.
2. **AVDs.** Phone: `bloomtest` (1080 x 2400, 420 dpi), as today. 7-inch: a 1200 x 1920, 320 dpi tablet AVD
   (600 x 960 dp; in landscape 960 dp wide). 10-inch: a 2560 x 1600, 320 dpi tablet AVD (Pixel Tablet class,
   1280 x 800 dp). Rotate tablets to landscape and lock it:
   `adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1`.
   Check the wide layout is active (board left, panel right) before capturing; the 7-inch AVD must give the wide
   layout too **[verify]**: if it shows the stacked layout, use a 7-inch AVD with more dp or capture the
   7-inch set on the 10-inch AVD and render it as `tablet7`.
3. **Clean status bar (System UI demo mode):**
   ```bash
   adb shell settings put global sysui_demo_allowed 1
   adb shell am broadcast -a com.android.systemui.demo -e command enter
   adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0941
   adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false
   adb shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4 -e mobile show -e datatype none -e level 4
   adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
   # when done:  adb shell am broadcast -a com.android.systemui.demo -e command exit
   ```
4. **Settings in the game:** Reduce motion **off** (blooms and praise animate), voice and sound on, grid off
   unless the shot needs it, no reminder prompt open.
5. **Navigate with the debug hooks** (long-press): level title = first level of the next garden; garden subtitle
   = next multiple-of-5 level (a shaped board); arrows-left chip = tap the hinted arrow; hearts = a wrong tap.
   The 1.1.0 top bar moved, so **re-read the hook coordinates** from a dump first
   (`adb shell uiautomator dump /sdcard/ui.xml`, pull it, `node tools/emulator/uitap.js ui.xml "<text>"`) and
   update `HOOK_*` in `common.sh` for each AVD. The wide tablet layout has its own hook targets
   (`GameScreenWide.kt`, the two `BuildConfig.DEBUG` modifiers).
6. **Catching a moment** (mid-slide, praise, bump): run tap and capture in one device shell so there is no
   host round trip, and take a few delays, then keep the best frame:
   ```bash
   for d in 0.06 0.10 0.14 0.20; do
     adb shell "input tap X Y; sleep $d; screencap -p /sdcard/s_$d.png"; sleep 1.5
     adb pull /sdcard/s_$d.png ./  # then restart the board (Restart) before the next try
   done
   ```
   For praise: build the chain with repeated `autotap` (hint hook) and capture right after the 8th (or 12th)
   escape. For the bump: long-press the hearts hook and capture at about 0.1 s.
7. **Plain captures:** `adb shell screencap -p /sdcard/s.png && adb pull /sdcard/s.png captures-1.1.0/phone/NN-name.png`.
   Keep the full-resolution PNG (1080 x 2400 phone; 1920 x 1200 or 2560 x 1600 tablet). Do not crop: the
   template frames it.
8. **Check every capture** before rendering: no debug text, no test-ad banner or rewarded-ad offer, no
   system dialog, no keyboard, no price, the right garden and level. Then
   `node render-shots.js shots-1.1.0.json` and look at every PNG.

## Not to show

- Any price, "Buy", coin pack or "Remove Ads" screen (Play metadata policy: no prices or promotions in screenshots).
- Rewarded-ad offers or an ad itself.
- The fail screen (kind tone: we never show losing).
- Numbers that may change before release (level totals) unless the capture is from the shipping build.
