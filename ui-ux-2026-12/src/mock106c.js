// Arrow Bloom 1.0.6 mock-ups, group C: sheets over the board (spec U4). House style A (the kit default). 1 px = 1 dp.
// Run: node shots106.js             (all 22 pictures)
//      node shots106.js name1 name2 (only these)
// Seven states, all over Level 47 (Lagoon):
//   fail-nothing, fail-start-no-revive, fail-good-revive, fail-close-revive   U4 3.1, the fail sheet by progress band
//   restart-confirm                                                           U4 3.5
//   hint-offer-coins, hint-offer-no-coins                                     U4 3.7, rows 2 and 3
const K = require("./kit");
const { runAll } = require("./shot");
const { L47, L47HUD, GONE47, board47 } = require("./shared106");
const { G, ic, wordArt, hearts, ring, phone, hud, chainChip, dock, btn } = K;
const LAG = G.LAGOON[2];

// The game screen behind a sheet. name: the picture, for its list of escaped arrows (shared106.js);
// h: hearts left of three; chain; saved: the saved hints on the bulb (U4 3.3). The free-hints tag is
// not drawn under a sheet.
const game = ({ name, h, chain, saved }) => {
  const gone = GONE47[name];
  return hud(Object.assign({ left: L47.length - gone.length, hearts: hearts(h), right: chainChip(chain) }, L47HUD)) +
    board47(gone) +
    dock({ badge: saved });
};
const gap = (dp) => `<div style="height:${dp}px"></div>`;
const over = (g, cls, sheet) => phone(`${game(g)}<div class="scrim"></div><div class="sheet c-sheet ${cls}">${sheet}</div>`, { pal: "LAGOON" });

// The 8% accent tint of a soft or outlined button, on solid white: the glow of a filled button above does not show through.
const TINT = "linear-gradient(rgba(var(--accr),.08),rgba(var(--accr),.08)),#fff";

// Extra CSS shared by every screen of this file.
const CSS = `
.c-sheet{top:auto;bottom:50px;padding:20px}
.c-fail{padding:44px 20px 16px}
.c-art{position:absolute;left:0;right:0;display:flex;justify-content:center}
.c-art .wa{filter:drop-shadow(0 5px 9px rgba(29,42,77,.22))}
.c-ring{height:112px;display:flex;justify-content:center;margin-bottom:14px}
.c-line{font:700 16px/20px Inter}
.c-coins{display:flex;justify-content:center}
.c-keep{font-size:14px;line-height:20px}
.c-left{font-size:12px;line-height:16px}
.c-out{border:1.5px solid var(--acc);background:${TINT};color:${K.P.ink};font-size:14px;gap:5px;box-shadow:none}
.btn.s.c-flat{background:${TINT}}
/* Sheet titles: the stand-in for the system font (HintOffer.kt), not Nunito, which the app keeps for word art and numbers */
.c-title{font:900 20px/26px Inter}
.c-title22{font:900 22px/28px Inter}
.c-body16{font-size:16px;line-height:22px;max-width:210px;margin:0 auto}
.c-body14{font-size:14px;line-height:20px}
.c-bulb{height:40px;display:flex;justify-content:center;color:var(--acc)}
.btn.s.c-tall{height:56px;border-radius:24px}
`;

const SCREENS = {};
const OPTS = {}; // per screen: { h: 640 } for a 360 x 640 dp screen, { css: "..." } for CSS of one picture

// ---- The fail sheet (U4 3.1) ----
// Word art: today's pink fill and rim, at most 50 dp and at most 330 dp wide; its middle sits on the sheet's top edge.
const failArt = (word) => {
  const size = Math.min(50, Math.floor(330 / (word.length * 0.58 + 0.7)));
  return `<div class="c-art" style="top:${Math.round(2 - size * 0.76)}px">${wordArt(word, size, "#FFD0DE", "#E0457B", "wf", K.rimFor("LAGOON"))}</div>`;
};
// Coin revive. Outlined: today's coin button (14 sp ExtraBold, 17 dp coin, 5 dp gap). Filled: 18 sp, like the primary pill.
const COIN_REVIVE = ic("coin", 20) + "150 · Revive";
const REVIVES_LEFT = gap(4) + '<div class="sub c-left">Revives left on this board: 3</div>';
const HOME = gap(4) + btn("Home", "g");
// top: everything down to the coin balance; the buttons of each case follow 16 dp under it.
// The coin glyph is drawn at 22 so that its disc measures the 18 dp of the spec (the icon has a margin).
const failTop = (word, cleared, coins) => failArt(word) +
  (cleared ? `<div class="c-ring">${ring(cleared / 13, 112, LAG, `${cleared}/13`)}</div><div class="c-line">You cleared ${cleared} of 13 arrows</div>`
    : '<div class="c-line">Look for an arrow with a clear path.</div>') +
  gap(8) + `<div class="c-coins"><span class="pill">${ic("coin", 22)}${coins}</span></div>` + gap(16);

// Band NOTHING: no ring, no revive, Retry is the one filled button.
SCREENS["fail-nothing"] = () => over({ name: "fail-nothing", h: 0, chain: 0, saved: 7 }, "c-fail",
  failTop("Have another go!", 0, "1,240") + btn("Retry the board") + HOME);

// Band START with 90 coins: a revive cannot be taken, so nothing about a revive is shown.
SCREENS["fail-start-no-revive"] = () => over({ name: "fail-start-no-revive", h: 0, chain: 0, saved: 7 }, "c-fail",
  failTop("Have another go!", 2, "90") + btn("Retry the board") + HOME);

// Band GOOD with coins: Retry first (filled), the coin revive outlined under it.
SCREENS["fail-good-revive"] = () => over({ name: "fail-good-revive", h: 0, chain: 0, saved: 7 }, "c-fail",
  failTop("Good start!", 6, "1,240") + btn("Retry the board") + gap(12) + btn(COIN_REVIVE, "c-out") + HOME + REVIVES_LEFT);

// Band CLOSE with coins: the revive first (filled), Retry soft.
SCREENS["fail-close-revive"] = () => over({ name: "fail-close-revive", h: 0, chain: 0, saved: 7 }, "c-fail",
  failTop("So close!", 11, "1,240") + '<div class="sub c-keep">Keep your progress with a revive</div>' + gap(12) +
  btn(COIN_REVIVE) + gap(12) + btn("Retry the board", "s c-flat") + HOME + REVIVES_LEFT);

// ---- Restart asks first (U4 3.5): only after an arrow has escaped; Keep playing is the calm default ----
// The body uses the full width of the sheet and takes one or two lines; the narrower text block (.c-body16) only sets the line break of this picture.
SCREENS["restart-confirm"] = () => over({ name: "restart-confirm", h: 3, chain: 8, saved: 7 }, "",
  '<div class="c-title">Start this board again?</div>' + gap(8) + '<div class="sub c-body16">The arrows you cleared will come back.</div>' +
  gap(18) + btn("Keep playing") + gap(8) + btn("Start again", "g"));

// ---- The hint offer without ads (U4 3.7): no saved hints, and the free hints of this board are used ----
const needHints = (name) => ({ name, h: 2, chain: 2, saved: 0 });
// The sheet's bulb is filled, 40 dp, in the accent, as in the app today (the kit's bulb outline, filled).
const BULB = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="currentColor"/><path d="M10 20.6h4"/></svg>';
const hintTop = (body) => `<div class="c-bulb">${BULB}</div>${gap(10)}<div class="c-title22">Need another hint?</div>` +
  `${gap(6)}<div class="sub c-body14">${body}</div>${gap(18)}`;
// 80 coins or more.
SCREENS["hint-offer-coins"] = () => over(needHints("hint-offer-coins"), "",
  hintTop("Get 1 hint with 80 coins.") + btn("1 Hint · 80 Coins", "s c-tall") + gap(6) + btn("Not now", "g"));
// Fewer than 80 coins: no button that cannot be used.
SCREENS["hint-offer-no-coins"] = () => over(needHints("hint-offer-no-coins"), "",
  hintTop("Each new board starts with 3 free hints. Clear boards to earn coins.") + btn("Not now", "g"));

module.exports = { SCREENS, OPTS, CSS };
if (require.main === module) runAll(module.exports, process.argv.slice(2));
