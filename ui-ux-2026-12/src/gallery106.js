// Writes ../../specs-1.0.6/img/README.md: every 1.0.6 picture with one line on what it shows and the spec section it
// follows. Usage: node gallery106.js [path to the img folder]
const fs = require("fs");
const path = require("path");
const OUT = process.argv[2] || path.join(__dirname, "..", "..", "specs-1.0.6", "img");
const FAMILIES = [
  ["Home, Calendar and Settings", [
    ["home-continue", "Home with a Level run and a Daily run both saved. Each button names the board it opens.", "U1 · 3.4", "U1-one-saved-run-per-mode.md"],
    ["home-repair", "Home after a missed day. The Daily card offers \"Repair streak\"; today's board is a quiet link under it.", "U2 · 3.2", "U2-streak-repair-you-can-trust.md"],
    ["calendar-repair", "Calendar after a missed day: the streak that can still be kept, one main button, the dashed day in the grid.", "U2 · 3.3", "U2-streak-repair-you-can-trust.md"],
    ["new-streak-confirm", "The question shown before today's board while a repair is still open.", "U2 · 3.4", "U2-streak-repair-you-can-trust.md"],
    ["settings-106", "Settings in 1.0.6: no Reminders, and \"Send feedback\" between \"Rate Arrow Bloom\" and \"Privacy policy\".", "U5 · 3.3, 3.7", "U5-gentle-levels-honest-counts-small-fixes.md"],
  ]],
  ["After a win", [
    ["cel-small-360x640", "The win screen on a 360 × 640 dp phone: the chest row is whole and the buttons stay at the bottom.", "U3 · 3.2", "U3-celebration.md"],
    ["cel-daily-open", "The Level 3 win that opens Daily Bloom: the card says so, and two equal buttons offer the next level or today's board.", "U3 · 3.3", "U3-celebration.md"],
    ["cel-daily-done-today", "Today's Daily Bloom cleared: \"Done today. See you tomorrow!\" under the streak.", "U3 · 3.4", "U3-celebration.md"],
    ["cel-streak-saved", "After the repair board: \"Streak saved!\", then \"Play today's Bloom\". No Replay, no Share.", "U2 · 3.5", "U2-streak-repair-you-can-trust.md"],
    ["cel-replay-no-coins", "A replay that pays nothing: the coin row is not drawn.", "U5 · 3.2", "U5-gentle-levels-honest-counts-small-fixes.md"],
  ]],
  ["Sheets over the board", [
    ["fail-nothing", "Fail sheet, nothing cleared: \"Have another go!\", no ring, a tip, Retry first. No revive.", "U4 · 3.1", "U4-fail-sheet-hearts-hints-restart.md"],
    ["fail-start-no-revive", "Fail sheet, a little cleared and under 150 coins: no revive parts at all.", "U4 · 3.1", "U4-fail-sheet-hearts-hints-restart.md"],
    ["fail-good-revive", "Fail sheet, about half cleared: \"Good start!\", Retry first, the revive outlined under it.", "U4 · 3.1", "U4-fail-sheet-hearts-hints-restart.md"],
    ["fail-close-revive", "Fail sheet, nearly done: \"So close!\", the revive filled and first.", "U4 · 3.1", "U4-fail-sheet-hearts-hints-restart.md"],
    ["restart-confirm", "The question before a board with progress is started again. \"Keep playing\" is the calm default.", "U4 · 3.5", "U4-fail-sheet-hearts-hints-restart.md"],
    ["hint-offer-coins", "Hint offer in the offline build with 80 coins or more.", "U4 · 3.7", "U4-fail-sheet-hearts-hints-restart.md"],
    ["hint-offer-no-coins", "Hint offer in the offline build with fewer than 80 coins: an explanation and \"Not now\" only.", "U4 · 3.7", "U4-fail-sheet-hearts-hints-restart.md"],
  ]],
  ["The board", [
    ["board-hint-free-tag", "One hint number: the bulb shows the saved hints, and the free hints of this board are a small tag.", "U4 · 3.3", "U4-fail-sheet-hearts-hints-restart.md"],
    ["board-after-revive", "After a revive: three heart slots, two full and one empty.", "U4 · 3.2", "U4-fail-sheet-hearts-hints-restart.md"],
    ["dock-labels-larger-text", "With Larger text the three round buttons get their words.", "U4 · 3.6", "U4-fail-sheet-hearts-hints-restart.md"],
    ["level2-new-board", "The new Level 2 (the real board): 6 arrows, 5 of them free at the start.", "U5 · 3.1", "U5-gentle-levels-honest-counts-small-fixes.md"],
    ["level3-new-board", "The new Level 3 (the real board): 8 arrows, 6 of them free at the start.", "U5 · 3.1", "U5-gentle-levels-honest-counts-small-fixes.md"],
  ]],
];
let md = `# Arrow Bloom 1.0.6: pictures of the new states

Claude, 26 Dec 2026. ${FAMILIES.reduce((n, f) => n + f[1].length, 0)} mock-ups in the house style (direction A), drawn with the design kit at 1 px = 1 dp and saved at 2x.
They show what each build order asks for. **The text of a spec wins over its picture**: where they differ, build the
text and report the difference.

- **Example values.** Most pictures show one player: Garden 3 · Lagoon, Level 47 (13 arrows), 1,240 coins, 7 saved
  hints, an 11-day streak, Daily Bloom #48 on Sunday 6 December 2026. The Level 2, Level 3 and Daily-open pictures
  show a new player in the Meadow garden (2 saved hints), and the replay picture shows Level 46. The numbers come from
  the player's data; none of them is a fixed value.
- **Offline build.** 1.0.6 has no ads, so no picture shows one. The public 1.1.0 differs where each spec says so.
- **The boards are real.** The Level 47 board is one board in every picture, and each partly cleared state can be
  reached by legal moves (\`states106.js\` checks this). The boards of Levels 2 and 3 are exact: the app's own level
  generator (the engine files at \`f9e59dd\`, the level seed unchanged) was run with the settings of U5 section 3.1.
  The small board on Home is the app's own crop of the level: its top three rows.
- **Flowers grow on the board's rim,** as in the app since 10 Dec 2026. In-cell blooms in the older 1.1.0 pictures
  are out of date.
- **Drawn with the design kit, so three things differ from the app and must NOT be copied:** arrowheads are drawn
  longer than the app draws them (do not change \`BoardGeometry.kt\`); icons are drawn as outlines (keep the app's
  filled Material icons; the envelope of "Send feedback" is \`Icons.Filled.Email\`); quiet text buttons look bolder
  (keep \`GhostButton\` as it is).
- **The tab bar** keeps the colour of the player's garden on every tab, as in the app.
- **The win screens** show the header as U3 section 3.2 makes it: the stars sit just under the word art, because the
  petals no longer take height. In 1.0.5 there is an empty band between them.
- **Source:** \`../../ui-ux-2026-12/src/\`: \`mock106a.js\` to \`mock106d.js\` and \`shared106.js\`. In that folder
  \`node shots106.js\` renders the pictures here, \`node check106.js\` checks their words against the specs,
  \`node states106.js\` checks the board states and \`node gallery106.js\` writes this page.
`;
for (const [title, rows] of FAMILIES) {
  md += `\n## ${title}\n\n`;
  for (let i = 0; i < rows.length; i += 3) {
    const part = rows.slice(i, i + 3);
    md += "<table><tr>\n" + part.map(([n]) => `<td width="33%" valign="top"><a href="${n}.png"><img src="${n}.png" width="250" alt="${n}"></a></td>`).join("\n") + "\n</tr><tr>\n" +
      part.map(([n, cap, sec, file]) => `<td valign="top"><b>${n}</b><br>${cap}<br><a href="../${file}">${sec}</a></td>`).join("\n") + "\n</tr></table>\n\n";
  }
}
const missing = FAMILIES.flatMap((f) => f[1]).filter(([n]) => !fs.existsSync(path.join(OUT, n + ".png"))).map(([n]) => n);
if (missing.length) { console.log("MISSING pictures: " + missing.join(", ")); process.exit(1); }
fs.writeFileSync(path.join(OUT, "README.md"), md, "utf8");
console.log("gallery written: " + FAMILIES.reduce((n, f) => n + f[1].length, 0) + " pictures");
