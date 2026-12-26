// Arrow Bloom 1.0.6 mock-ups, group B: the celebrations. House style A (the kit default). 1 px = 1 dp.
// Run: node shots106.js             (all 22 pictures)
//      node shots106.js name1 name2 (only these)
// The base is the approved celebration (outcomeA in screens.js). What is new here:
// - the cleared board shows the rim garden of the app (one flower per exit point, just outside the grid edge, in the
//   garden's own petal colours), not a flower inside the cell where an arrow ended;
// - every word is the text of strings.xml or of the spec ("New best!" has its exclamation mark);
// - amounts follow Economy.kt: base (15 for a level, 60 for the Daily) + 4 a star + 12 for five stars + difficulty.
const K = require("./kit");
const { runAll } = require("./shot");
const { fireIcon } = require("./shared106");
const { P, ic, wordArt, starArc, chest, burst, phone, bar } = K;

const FLAME = "#FF7A00"; // the streak flame of the celebration (U3 3.3)

const CSS = `
.b-in{position:absolute;left:14px;right:14px;top:48px;bottom:52px;display:flex;flex-direction:column;align-items:center;z-index:2}
.b-head{width:100%;display:flex;flex-direction:column;align-items:center}
.b-card{width:100%;margin-top:12px;background:#fff;border-radius:26px;padding:12px 16px 16px;box-shadow:0 16px 36px rgba(8,28,60,.3);color:${P.ink}}
.b-coins{display:flex;align-items:center;justify-content:center;gap:10px;min-height:42px}
.b-line{display:flex;align-items:center;gap:8px;margin-top:10px;font:700 14px/20px Inter}
.b-line b{flex:1;font-weight:700}
.b-line .n{color:${P.text2}}
.b-line .m{color:${P.text2};font-size:12px;white-space:nowrap}
.b-tom{margin-top:8px;text-align:center;font:700 14px/20px Inter;color:${P.text2}}
.b-open{display:flex;flex-direction:column;align-items:center;text-align:center}
.b-open .t{font:900 20px/26px Nunito;color:${P.ink};margin-top:4px}
.b-open .s{font:400 14px/20px Inter;color:${P.text2};margin-top:2px}
.b-foot{margin-top:auto;width:100%}
.b-pill{height:56px;border-radius:28px;background:#fff;color:var(--acc);font:800 19px Inter;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 22px rgba(8,28,60,.3)}
.b-pill+.b-pill{margin-top:12px}
.b-acts{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:12px;height:48px;color:#fff;font:700 16px Inter;text-shadow:0 1px 2px rgba(5,20,40,.35)}
.b-acts span{display:inline-flex;align-items:center;gap:6px;height:48px;padding:0 12px}
`;

// ---- Boards. An arrow is [column, row, direction] of its head: enough to know where it flew out.
const DIRS = { U: [0, -1, 0], R: [1, 0, 1], D: [0, 1, 2], L: [-1, 0, 3] };
const ends = (s) => s.split(" ").map((a) => { const [c, r] = a.slice(1).split(",").map(Number); return [c, r, a[0]]; });
// Level 47 of the mock-ups: L47 in screens.js, 7 x 9, 13 arrows.
const L47 = { cols: 7, rows: 9, ends: ends("U0,0 R3,0 D6,2 D2,3 L3,2 R1,4 U4,3 D2,7 D1,8 L3,7 U4,5 D6,8 R5,8") };
// Level 46 as the app generates it: 9 x 12, 23 arrows.
const L46 = { cols: 9, rows: 12, ends: ends("D5,1 D6,2 D1,1 R1,5 L6,6 R1,8 D2,4 L7,11 L5,9 R7,7 L4,6 D2,8 D1,11 D3,8 R5,4 R8,9 L3,9 U8,1 L1,2 R7,4 L1,9 U0,0 L1,6") };
// Daily Bloom #47 (5 December 2026), a flower, and #48 (6 December 2026), a heart, as the app generates them.
const D47 = { cols: 11, rows: 14, ends: ends("U4,12 U4,1 R2,8 U1,5 R3,6 D9,5 U3,1 D8,7 L6,9 U6,0 L4,9 D10,7 R7,2 R5,10 D9,8 L2,9"),
  mask: "00001110000/00011111000/00011111000/00011111000/01111111110/11111111111/11111111111/11111111111/11111111111/01111111110/00011111000/00011111000/00011111000/00001110000" };
const D48 = { cols: 11, rows: 14, ends: ends("U4,11 D6,3 L5,5 L2,3 R3,8 U3,0 R8,10 R8,1 L8,4 U0,5 D6,8 U1,4 R6,11 L4,7 R10,3 D9,7 D1,8 U1,2 D3,11 U5,3 L1,1"),
  mask: "00111011100/01111111110/11111111111/11111111111/11111111111/11111111111/11111111111/01111111110/01111111110/00111111100/00111111100/00011111000/00001110000/00000100000" };
const PETALS = { MEADOW: ["#3DBE7A", "#FF8FB1"], LAGOON: ["#5B9BFF", "#5CE1E6"], DAILY: ["#FF8FB1", "#FF5C93"] };

const r2 = (v) => Math.round(v * 100) / 100;
// The app's flat blossom: five round petals, a gold ring, a white heart.
function blossom(x, y, r, rot, col) {
  let s = `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${rot})">`;
  const ring = (attr, rad) => { for (let i = 0; i < 5; i++) s += `<circle cy="${r2(-r * 0.5)}" r="${r2(rad)}" ${attr} transform="rotate(${i * 72})"/>`; };
  ring(`fill="${K.mix(col, 0.8, P.ink)}"`, r * 0.46 + 0.35);
  ring(`fill="${col}"`, r * 0.46);
  return s + `<circle r="${r2(r * 0.32)}" fill="#FFC94D"/><circle r="${r2(r * 0.15)}" fill="#fff"/></g>`;
}
// The cleared board: a flat panel, a dot on every playable cell and the rim garden round it. `maxH` is the height the
// panel may take; the cell is min(36, 276 / columns, (maxH - 24) / rows) as in the app, half a cell is kept for the rim.
function cleared(b, pal, maxH = 260) {
  const box = Math.min(36, 276 / b.cols, (maxH - 24) / b.rows), iw = box * b.cols, ih = box * b.rows;
  const W = iw + 24, H = ih + 24, k = Math.min(iw / (b.cols + 1), ih / (b.rows + 1));
  const ox = (W - b.cols * k) / 2, oy = (H - b.rows * k) / 2, rows = b.mask && b.mask.split("/");
  let s = `<rect width="${r2(W)}" height="${r2(H)}" rx="16" fill="#F1F4FB"/>`;
  for (let r = 0; r < b.rows; r++) for (let c = 0; c < b.cols; c++) {
    if (rows && rows[r][c] !== "1") continue;
    s += `<circle cx="${r2(ox + (c + 0.5) * k)}" cy="${r2(oy + (r + 0.5) * k)}" r="${r2(Math.min(k * 0.07, 3))}" fill="#C5CBD8"/>`;
  }
  const lanes = new Map(); // arrows that left through one exit share one bigger flower
  b.ends.forEach(([c, r, d]) => {
    const key = d + ("LR".includes(d) ? r : c);
    if (lanes.has(key)) lanes.get(key).n++; else lanes.set(key, { c, r, d, n: 1 });
  });
  lanes.forEach(({ c, r, d, n }) => {
    const [dx, dy, ord] = DIRS[d], side = dx !== 0;
    const gx = side ? (dx > 0 ? b.cols + 0.12 : -0.12) : c + 0.5, gy = side ? r + 0.5 : dy > 0 ? b.rows + 0.12 : -0.12;
    const size = n === 1 ? 1 : n === 2 ? 1.15 : 1.25;
    s += blossom(ox + gx * k, oy + gy * k, k * 0.36 * size, (c * 29 + r * 47) % 72, PETALS[pal][((side ? r : c) + ord) % 2]);
  });
  return `<svg class="board" width="${r2(W)}" height="${r2(H)}" viewBox="0 0 ${r2(W)} ${r2(H)}" style="display:block;margin:0 auto">${s}</svg>`;
}

// ---- Parts of the white card
const coins = (n, best) => `<div class="b-coins">${ic("coin", 30)}<span class="amtA">+${n}</span>` +
  `${best ? `<span class="nbA">${ic("check", 14, "#237A4B", 3)}New best!</span>` : ""}</div>`;
const chestRow = (garden, have, of) => `<div class="b-line">${chest(22)}<b>${of - have}★ to the ${garden} chest</b><span class="n">${have}/${of}★</span></div>` +
  `<div style="margin-top:8px">${bar(have / of * 100)}</div>`;
const streakRow = (days, next) => `<div class="b-line">${fireIcon(22, FLAME)}<b>${days}-day streak</b><span class="m">Next milestone: ${next} days</span></div>`;
const GAP = '<div style="height:10px"></div>';
// ---- Parts of the footer
const NEXT = ic("chev", 22, "currentColor", 2.8);
// The icon always leads, as in the app: 22 dp, 8 dp before the text, in the garden's accent colour.
const whitePill = (text, lead) => `<div class="b-pill">${lead}${text}</div>`;
const action = (icon, text) => `<span>${ic(icon, 19, "#fff", 2.3)}${text}</span>`;

// The outer padding (12 dp at the top, 28 dp at the bottom) starts at the safe area: under the 36 dp status bar and above
// the 24 dp gesture area. The header is chip 32, 4, word art, stars tucked under it (S7), checks: petals take no height.
// One celebration: header, white card, footer. o: pal, chip, word, stars, card (html), pills (html), acts (html), max (word art).
function celebration(o) {
  const ws = Math.min(o.max || 58, Math.floor(330 / (o.word.length * 0.58 + 0.7)));
  return phone(`${burst(180, o.cy || 330)}<div class="b-in${o.cls ? " " + o.cls : ""}"><div class="b-head">
    <span class="chip3" style="padding:0 14px">${o.chip}</span>
    <div style="margin-top:4px">${wordArt(o.word, ws, ...K.waCols(), "wc", K.rimFor(o.pal, true))}</div>
    <div style="margin-top:-14px">${starArc(o.stars || 5, 0.8)}</div>
    <div class="sl3" style="margin-top:10px">No hearts lost · No hints</div></div>
  <div class="b-card">${o.card}</div>
  <div class="b-foot">${o.pills}<div class="b-acts">${o.acts}</div></div></div>`, { pal: o.pal, cel: true });
}
const REPLAY_HOME = action("restart", "Replay") + action("home", "Home");
const CALENDAR_HOME = action("cal", "Calendar") + action("home", "Home");

const SCREENS = {};
const OPTS = {}; // per screen: { h: 640 } for a 360 x 640 dp screen, { css: "..." } for CSS of one picture

// U3 3.2, "under 700 dp" column: outer padding 8 / 12 dp, word art up to 44 dp, 8 dp gaps, and the cleared board gives
// way (here 134 dp high) so that the coin row, the chest row and the bar are whole and the footer stays on screen.
// The 12 dp at the bottom sit above the 24 dp of the system's gesture area.
SCREENS["cel-small-360x640"] = () => celebration({ pal: "LAGOON", chip: "Lagoon · Level 47", word: "Fabulous!", max: 44, cy: 271, cls: "b-small",
  card: cleared(L47, "LAGOON", 134) + GAP + coins(51, true) + chestRow("Lagoon", 29, 30),
  pills: whitePill("Next level", NEXT), acts: REPLAY_HOME });
OPTS["cel-small-360x640"] = { h: 640, css: ".b-small{top:44px;bottom:36px}.b-small .b-card{margin-top:8px}" };

// U3 3.3: the clear that opens the Daily Bloom (Level 3, a new player). The board makes room for the news.
SCREENS["cel-daily-open"] = () => celebration({ pal: "MEADOW", chip: "Meadow · Level 3", word: "Fabulous!",
  card: `<div class="b-open">${fireIcon(32, FLAME)}<div class="t">Daily Bloom is open</div>` +
    `<div class="s">Play today's bloom and start your streak.</div></div>` + GAP + coins(47, true) + chestRow("Meadow", 13, 15),
  pills: whitePill("Next level", NEXT) + whitePill("Play today", fireIcon(22, "currentColor")), acts: REPLAY_HOME });

// U3 3.4: today's Daily Bloom. One new line under the streak row; Share stays the main pill. 247 dp is what the fit rule
// of U3 3.2 leaves for the board here; the other tall celebrations have room for the full 260 dp.
SCREENS["cel-daily-done-today"] = () => celebration({ pal: "DAILY", chip: "Daily Bloom #48", word: "Brilliant!",
  card: cleared(D48, "DAILY", 247) + GAP + coins(96) + streakRow(12, 30) + `<div class="b-tom">Done today. See you tomorrow!</div>`,
  pills: whitePill("Share", ic("share", 22, "currentColor", 2.4)), acts: CALENDAR_HOME });

// U2 3.5: yesterday's board has just repaired the streak. The main pill leads to today's board; no Share, no Replay.
SCREENS["cel-streak-saved"] = () => celebration({ pal: "DAILY", chip: "Daily Bloom #47", word: "Streak saved!",
  card: cleared(D47, "DAILY") + GAP + coins(96) + streakRow(12, 30),
  pills: whitePill("Play today's Bloom", NEXT), acts: CALENDAR_HOME });

// U5 3.2: a replay with the same stars as the best pays nothing: no coin row, no "+0", no "New best!".
SCREENS["cel-replay-no-coins"] = () => celebration({ pal: "LAGOON", chip: "Lagoon · Level 46", word: "Fabulous!",
  card: cleared(L46, "LAGOON") + chestRow("Lagoon", 24, 30),
  pills: whitePill("Next level", NEXT), acts: REPLAY_HOME });

module.exports = { SCREENS, OPTS, CSS };
if (require.main === module) runAll(module.exports, process.argv.slice(2));
