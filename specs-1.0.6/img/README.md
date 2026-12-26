# Arrow Bloom 1.0.6: pictures of the new states

Claude, 26 Dec 2026. 22 mock-ups in the house style (direction A), drawn with the design kit at 1 px = 1 dp and saved at 2x.
They show what each build order asks for. **The text of a spec wins over its picture**: where they differ, build the
text and report the difference.

- **Example values.** Most pictures show one player: Garden 3 · Lagoon, Level 47 (13 arrows), 1,240 coins, 7 saved
  hints, an 11-day streak, Daily Bloom #48 on Sunday 6 December 2026. The Level 2, Level 3 and Daily-open pictures
  show a new player in the Meadow garden (2 saved hints), and the replay picture shows Level 46. The numbers come from
  the player's data; none of them is a fixed value.
- **Offline build.** 1.0.6 has no ads, so no picture shows one. The public 1.1.0 differs where each spec says so.
- **The boards are real.** The Level 47 board is one board in every picture, and each partly cleared state can be
  reached by legal moves (`states106.js` checks this). The boards of Levels 2 and 3 are exact: the app's own level
  generator (the engine files at `f9e59dd`, the level seed unchanged) was run with the settings of U5 section 3.1.
  The small board on Home is the app's own crop of the level: its top three rows.
- **Flowers grow on the board's rim,** as in the app since 10 Dec 2026. In-cell blooms in the older 1.1.0 pictures
  are out of date.
- **Drawn with the design kit, so three things differ from the app and must NOT be copied:** arrowheads are drawn
  longer than the app draws them (do not change `BoardGeometry.kt`); icons are drawn as outlines (keep the app's
  filled Material icons; the envelope of "Send feedback" is `Icons.Filled.Email`); quiet text buttons look bolder
  (keep `GhostButton` as it is).
- **The tab bar** keeps the colour of the player's garden on every tab, as in the app.
- **The win screens** show the header as U3 section 3.2 makes it: the stars sit just under the word art, because the
  petals no longer take height. In 1.0.5 there is an empty band between them.
- **Source:** `../../ui-ux-2026-12/src/`: `mock106a.js` to `mock106d.js` and `shared106.js`. In that folder
  `node shots106.js` renders the pictures here, `node check106.js` checks their words against the specs,
  `node states106.js` checks the board states and `node gallery106.js` writes this page.

## Home, Calendar and Settings

<table><tr>
<td width="33%" valign="top"><a href="home-continue.png"><img src="home-continue.png" width="250" alt="home-continue"></a></td>
<td width="33%" valign="top"><a href="home-repair.png"><img src="home-repair.png" width="250" alt="home-repair"></a></td>
<td width="33%" valign="top"><a href="calendar-repair.png"><img src="calendar-repair.png" width="250" alt="calendar-repair"></a></td>
</tr><tr>
<td valign="top"><b>home-continue</b><br>Home with a Level run and a Daily run both saved. Each button names the board it opens.<br><a href="../U1-one-saved-run-per-mode.md">U1 · 3.4</a></td>
<td valign="top"><b>home-repair</b><br>Home after a missed day. The Daily card offers "Repair streak"; today's board is a quiet link under it.<br><a href="../U2-streak-repair-you-can-trust.md">U2 · 3.2</a></td>
<td valign="top"><b>calendar-repair</b><br>Calendar after a missed day: the streak that can still be kept, one main button, the dashed day in the grid.<br><a href="../U2-streak-repair-you-can-trust.md">U2 · 3.3</a></td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><a href="new-streak-confirm.png"><img src="new-streak-confirm.png" width="250" alt="new-streak-confirm"></a></td>
<td width="33%" valign="top"><a href="settings-106.png"><img src="settings-106.png" width="250" alt="settings-106"></a></td>
</tr><tr>
<td valign="top"><b>new-streak-confirm</b><br>The question shown before today's board while a repair is still open.<br><a href="../U2-streak-repair-you-can-trust.md">U2 · 3.4</a></td>
<td valign="top"><b>settings-106</b><br>Settings in 1.0.6: no Reminders, and "Send feedback" between "Rate Arrow Bloom" and "Privacy policy".<br><a href="../U5-gentle-levels-honest-counts-small-fixes.md">U5 · 3.3, 3.7</a></td>
</tr></table>


## After a win

<table><tr>
<td width="33%" valign="top"><a href="cel-small-360x640.png"><img src="cel-small-360x640.png" width="250" alt="cel-small-360x640"></a></td>
<td width="33%" valign="top"><a href="cel-daily-open.png"><img src="cel-daily-open.png" width="250" alt="cel-daily-open"></a></td>
<td width="33%" valign="top"><a href="cel-daily-done-today.png"><img src="cel-daily-done-today.png" width="250" alt="cel-daily-done-today"></a></td>
</tr><tr>
<td valign="top"><b>cel-small-360x640</b><br>The win screen on a 360 × 640 dp phone: the chest row is whole and the buttons stay at the bottom.<br><a href="../U3-celebration.md">U3 · 3.2</a></td>
<td valign="top"><b>cel-daily-open</b><br>The Level 3 win that opens Daily Bloom: the card says so, and two equal buttons offer the next level or today's board.<br><a href="../U3-celebration.md">U3 · 3.3</a></td>
<td valign="top"><b>cel-daily-done-today</b><br>Today's Daily Bloom cleared: "Done today. See you tomorrow!" under the streak.<br><a href="../U3-celebration.md">U3 · 3.4</a></td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><a href="cel-streak-saved.png"><img src="cel-streak-saved.png" width="250" alt="cel-streak-saved"></a></td>
<td width="33%" valign="top"><a href="cel-replay-no-coins.png"><img src="cel-replay-no-coins.png" width="250" alt="cel-replay-no-coins"></a></td>
</tr><tr>
<td valign="top"><b>cel-streak-saved</b><br>After the repair board: "Streak saved!", then "Play today's Bloom". No Replay, no Share.<br><a href="../U2-streak-repair-you-can-trust.md">U2 · 3.5</a></td>
<td valign="top"><b>cel-replay-no-coins</b><br>A replay that pays nothing: the coin row is not drawn.<br><a href="../U5-gentle-levels-honest-counts-small-fixes.md">U5 · 3.2</a></td>
</tr></table>


## Sheets over the board

<table><tr>
<td width="33%" valign="top"><a href="fail-nothing.png"><img src="fail-nothing.png" width="250" alt="fail-nothing"></a></td>
<td width="33%" valign="top"><a href="fail-start-no-revive.png"><img src="fail-start-no-revive.png" width="250" alt="fail-start-no-revive"></a></td>
<td width="33%" valign="top"><a href="fail-good-revive.png"><img src="fail-good-revive.png" width="250" alt="fail-good-revive"></a></td>
</tr><tr>
<td valign="top"><b>fail-nothing</b><br>Fail sheet, nothing cleared: "Have another go!", no ring, a tip, Retry first. No revive.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.1</a></td>
<td valign="top"><b>fail-start-no-revive</b><br>Fail sheet, a little cleared and under 150 coins: no revive parts at all.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.1</a></td>
<td valign="top"><b>fail-good-revive</b><br>Fail sheet, about half cleared: "Good start!", Retry first, the revive outlined under it.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.1</a></td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><a href="fail-close-revive.png"><img src="fail-close-revive.png" width="250" alt="fail-close-revive"></a></td>
<td width="33%" valign="top"><a href="restart-confirm.png"><img src="restart-confirm.png" width="250" alt="restart-confirm"></a></td>
<td width="33%" valign="top"><a href="hint-offer-coins.png"><img src="hint-offer-coins.png" width="250" alt="hint-offer-coins"></a></td>
</tr><tr>
<td valign="top"><b>fail-close-revive</b><br>Fail sheet, nearly done: "So close!", the revive filled and first.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.1</a></td>
<td valign="top"><b>restart-confirm</b><br>The question before a board with progress is started again. "Keep playing" is the calm default.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.5</a></td>
<td valign="top"><b>hint-offer-coins</b><br>Hint offer in the offline build with 80 coins or more.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.7</a></td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><a href="hint-offer-no-coins.png"><img src="hint-offer-no-coins.png" width="250" alt="hint-offer-no-coins"></a></td>
</tr><tr>
<td valign="top"><b>hint-offer-no-coins</b><br>Hint offer in the offline build with fewer than 80 coins: an explanation and "Not now" only.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.7</a></td>
</tr></table>


## The board

<table><tr>
<td width="33%" valign="top"><a href="board-hint-free-tag.png"><img src="board-hint-free-tag.png" width="250" alt="board-hint-free-tag"></a></td>
<td width="33%" valign="top"><a href="board-after-revive.png"><img src="board-after-revive.png" width="250" alt="board-after-revive"></a></td>
<td width="33%" valign="top"><a href="dock-labels-larger-text.png"><img src="dock-labels-larger-text.png" width="250" alt="dock-labels-larger-text"></a></td>
</tr><tr>
<td valign="top"><b>board-hint-free-tag</b><br>One hint number: the bulb shows the saved hints, and the free hints of this board are a small tag.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.3</a></td>
<td valign="top"><b>board-after-revive</b><br>After a revive: three heart slots, two full and one empty.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.2</a></td>
<td valign="top"><b>dock-labels-larger-text</b><br>With Larger text the three round buttons get their words.<br><a href="../U4-fail-sheet-hearts-hints-restart.md">U4 · 3.6</a></td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><a href="level2-new-board.png"><img src="level2-new-board.png" width="250" alt="level2-new-board"></a></td>
<td width="33%" valign="top"><a href="level3-new-board.png"><img src="level3-new-board.png" width="250" alt="level3-new-board"></a></td>
</tr><tr>
<td valign="top"><b>level2-new-board</b><br>The new Level 2 (the real board): 6 arrows, 5 of them free at the start.<br><a href="../U5-gentle-levels-honest-counts-small-fixes.md">U5 · 3.1</a></td>
<td valign="top"><b>level3-new-board</b><br>The new Level 3 (the real board): 8 arrows, 6 of them free at the start.<br><a href="../U5-gentle-levels-honest-counts-small-fixes.md">U5 · 3.1</a></td>
</tr></table>

