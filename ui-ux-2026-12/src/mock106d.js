// Arrow Bloom 1.0.6 mock-ups, group D: the board itself (hearts, the hint number, dock words, the new Levels 2 and 3).
// House style A (the kit default). 1 px = 1 dp, 360 x 800 dp.
// Run: node shots106.js             (all 22 pictures)
//      node shots106.js name1 name2 (only these)
// Specs: U4 sections 3.2, 3.3 and 3.6; U5 section 3.1. The text of a spec wins over a picture.
const K = require("./kit");
const { runAll } = require("./shot");
const { L47HUD, GONE47, appBoard, board47 } = require("./shared106");
const { P, G, ic, miniFlower, hearts, phone, hud, chainChip } = K;
const MEA = G.MEADOW[2];

// Extra CSS shared by every screen of this file.
const CSS = `
/* U4 3.3: the free-hints tag, bottom centre of the Hint circle, its bottom edge 8 dp below the circle;
   a 2 dp white ring outside it, like the number badge (the 8 dp and the 20 dp height do not count the ring) */
.d-tag{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);min-height:20px;padding:0 8px;border-radius:10px;
  display:flex;align-items:center;white-space:nowrap;font:800 12px/1.2 Inter;color:${P.ink};
  background:linear-gradient(rgba(var(--accr),.12),rgba(var(--accr),.12)),#fff;box-shadow:0 0 0 2px #fff}
/* U4 3.6: the dock with words. Three equal columns of 104 dp, 12 dp apart (336 dp in all), circles in one line */
.d-dkl{position:absolute;left:0;right:0;bottom:44px;display:flex;justify-content:center;align-items:flex-start;gap:12px}
.d-col{width:104px;flex:none;display:flex;flex-direction:column;align-items:center}
.d-lab{margin-top:12px;font:700 16.8px/20px Inter;color:${P.ink};text-align:center}
/* Larger text: every text size x 1.2 (14 -> 16.8, 16 -> 19.2, 24 -> 28.8, 12 -> 14.4) */
.d-lt .lv{font-size:28.8px;line-height:1.08}.d-lt .gd{font-size:16.8px;line-height:1.2;margin-top:1px}
.d-lt .chip{font-size:19.2px;height:41px}
.d-lt .dbt em{font-size:16.8px;line-height:24px;height:28px;border-radius:14px}
.d-lt .d-tag{font-size:14.4px}
/* U4 3.2: the revive glow (soft gold behind each heart that came back) */
.d-glow{position:relative;display:inline-flex}.d-glow>svg{position:absolute;left:-8px;top:-8px}.d-glow .hrow{position:relative}
.d-pulse{display:inline-flex;transform:scale(1.14)}
/* The app's toast: 98 dp above the navigation inset, so 16 dp above the dock circles */
.d-toast{position:absolute;left:16px;right:16px;bottom:124px;display:flex;justify-content:center;z-index:5}
.d-toast span{max-width:328px;padding:10px 16px;border-radius:16px;background:rgba(29,42,77,.92);color:#fff;font:600 15px/1.25 Inter;text-align:center}
/* The coach tip as the app draws it: a bold title line, then the body in the second text colour */
.d-coach{gap:10px;padding:8px 12px}.d-coach>svg{flex:none}
.d-coach b{display:block;font:700 16px/20px Inter;color:${P.ink}}
.d-coach span{display:block;font:400 15px/19px Inter;letter-spacing:-.15px;color:${P.text2}}
`;

// ---- The new Levels 2 and 3 (U5 3.1), as the generator lists them: "row,col" cells, head first.
// The kit wants [col, row] points, tail first, so each body is turned round.
const fromBody = (s) => ({ p: s.split(" ").map((x) => x.split(",").map(Number).reverse()).reverse(), s: "n" });
const L2 = ["2,2 2,1 2,0", "2,4 2,3", "5,1 4,1", "5,0 4,0", "3,4 3,3", "1,3 1,4 0,4"].map(fromBody);
const L3 = ["0,1 1,1 2,1", "4,1 3,1 3,0", "1,2 0,2 0,3", "6,2 6,3", "1,4 1,3", "1,0 2,0", "5,4 5,3", "5,0 5,1 5,2"].map(fromBody);

// ---- The dock. o: saved (the badge: always the saved hints), free (the tag, or none), on (glowing), words (U4 3.6).
function gameDock(o) {
  const tag = o.free ? `<i class="d-tag" style="font-style:normal">${o.free}</i>` : "";
  const items = [["bulb", 28, 2.2, "Hint", `<em>${o.saved}</em>${tag}`], ["grid", 28, 2.2, "Grid", ""], ["restart", 26, 2.3, "Restart", ""]];
  const one = ([icon, size, sw, word, extra], i) => `<div class="dbt${o.on && i === 0 ? " on" : ""}"><span class="c">${ic(icon, size, "currentColor", sw)}${extra}</span></div>` +
    (o.words ? `<div class="d-lab">${word}</div>` : "");
  return o.words ? `<div class="d-dkl">${items.map((x, i) => `<div class="d-col">${one(x, i)}</div>`).join("")}</div>`
    : `<div class="dk">${items.map(one).join("")}</div>`;
}
const coach = (title, body) => `<div class="coach d-coach" style="top:146px">${ic("bulb", 26, MEA)}<div><b>${title}</b><span>${body}</span></div></div>`;
const reviveGlow = (n, html) => `<span class="d-glow"><svg data-deco width="98" height="42" viewBox="0 0 98 42">${Array.from({ length: n }, (_, i) =>
  `<circle cx="${21 + i * 30}" cy="21" r="21" fill="${P.petalGold}" fill-opacity=".34"/>`).join("")}</svg>${html}</span>`;
const toast = (text) => `<div class="d-toast"><span>${text}</span></div>`;

const SCREENS = {};
const OPTS = {};

// U4 3.3: Level 47 at its start. The badge is the saved hints (7); the free hints of this board are a tag of their own.
SCREENS["board-hint-free-tag"] = () => phone(hud(Object.assign({ left: 13, hearts: hearts(3), right: chainChip(0) }, L47HUD)) +
  board47(GONE47["board-hint-free-tag"]) + gameDock({ saved: 7, free: "3 free" }), { pal: "LAGOON" });

// U4 3.2: just after a coin revive with 11 of 13 cleared. Three heart slots, 2 full and 1 empty; the chip keeps its word.
// Arrows 2 and 3 are left, as on the fail sheet before it: 3 blocks 2.
SCREENS["board-after-revive"] = () => phone(hud(Object.assign({ left: 2, hearts: reviveGlow(2, hearts(2)), right: chainChip(0) }, L47HUD)) +
  board47(GONE47["board-after-revive"]) + toast("+2 hearts restored! Keep going") + gameDock({ saved: 7 }), { pal: "LAGOON" });

// U4 3.6: Larger text on (x 1.2). Words under the three circles; the free tag and the word do not touch.
SCREENS["dock-labels-larger-text"] = () => phone(`<div class="d-lt">` + hud(Object.assign({ left: 5, hearts: hearts(3),
  right: `<span class="chip hot">${miniFlower(16, "#fff", "#FFC94D")}×8</span>` }, L47HUD)) +
  board47(GONE47["dock-labels-larger-text"], 570) + gameDock({ saved: 7, free: "3 free", words: true }) + "</div>", { pal: "LAGOON" });

// U5 3.1: the new Level 2, 5 x 6, six arrows, five free. The hearts tip and its gentle pulse on the hearts are today's.
SCREENS["level2-new-board"] = () => phone(hud({ level: "Level 2", sub: "Meadow · 2 of 20", left: 6, hearts: `<span class="d-pulse">${hearts(3)}</span>`, right: K.tagChip("Easy") }) +
  coach("You have three hearts.", "Tapping a blocked arrow costs one. Look before you tap.") +
  appBoard({ arrows: L2, cols: 5, rows: 6, cell: 53, top: 228, bottom: 600, pal: "MEADOW" }) + gameDock({ saved: 2, free: "3 free" }), { pal: "MEADOW" });

// U5 3.1: the new Level 3, 5 x 7, eight arrows, six free. The hint tip makes the bulb glow, as today.
SCREENS["level3-new-board"] = () => phone(hud({ level: "Level 3", sub: "Meadow · 3 of 20", left: 8, hearts: hearts(3), right: K.tagChip("Easy") }) +
  coach("Stuck? Tap the bulb.", "It lights an arrow that can fly out. A&nbsp;hint costs one star.") +
  appBoard({ arrows: L3, cols: 5, rows: 7, cell: 46, top: 228, bottom: 600, pal: "MEADOW" }) + gameDock({ saved: 2, free: "3 free", on: true }), { pal: "MEADOW" });

module.exports = { SCREENS, OPTS, CSS, L2, L3 };
if (require.main === module) runAll(module.exports, process.argv.slice(2));
