// Arrow Bloom target screens. They render in the kit's direction: A ("Closest to the screenshots"), chosen by Ajay on
// 6 Dec 2026, evening, is the default. Mock-ups at 1 px = 1 dp.
// Data is illustrative: a returning player on day 12, Lagoon garden (levels 41-60), Level 47, Daily Bloom #48.
// Grafts from the other directions: praise word art sits ABOVE the board (never over an arrow) and the "5 left"
// wording and the "No hearts lost · No hints" checks come from C; the soft borderless chips come from A. Claude.
const K = require("./kit");
const { P, G, STYLES, theme, ic, miniFlower, arrowGlyph, decoFlower, board, wordArt, stars, starArc, hearts, chest, ring,
  burst, sprinkle, phone, tablet, nav, hud, chainChip, dock, pill, btn, bar, toggle } = K;
const LAG = G.LAGOON[2], MEA = G.MEADOW[2];
// Accent variables for a card that shows another garden than its screen.
const tv = (pal) => { const T = theme(pal); return `--acc:${T.acc};--accl:${T.line};--accr:${T.rgbs};--rim:${T.rim}`; };

// Level 47, 7 x 9. Solvable: free at start are 1, 8, 9 and 12; every other arrow frees up in turn.
const L47 = [
  { id: 1, p: [[0, 2], [0, 0]] }, { id: 2, p: [[1, 0], [3, 0]] }, { id: 3, p: [[5, 0], [6, 0], [6, 2]] },
  { id: 4, p: [[2, 1], [2, 3]] }, { id: 5, p: [[4, 1], [4, 2], [3, 2]] }, { id: 6, p: [[0, 4], [1, 4]] },
  { id: 7, p: [[6, 4], [4, 4], [4, 3]] }, { id: 8, p: [[2, 5], [2, 7]] }, { id: 9, p: [[1, 6], [1, 8]] },
  { id: 10, p: [[5, 5], [5, 7], [3, 7]] }, { id: 11, p: [[4, 6], [4, 5]] }, { id: 12, p: [[6, 6], [6, 8]] },
  { id: 13, p: [[3, 8], [5, 8]] },
];
const l47 = (states) => L47.map((a) => ({ p: a.p, s: states[a.id] || "n" }));
const PLAY = l47({ 1: "gone", 4: "gone", 5: "gone", 8: "gone", 9: "gone", 10: "gone", 12: "gone", 13: "gone", 7: "press" });
const STUCK = l47({ 1: "gone", 9: "gone", 2: "blocked", 12: "hint" });
const FAILB = l47({ 1: "gone", 3: "gone", 4: "gone", 5: "gone", 7: "gone", 8: "gone", 9: "gone", 10: "gone", 11: "gone", 12: "gone", 13: "gone" });
const ALLGONE = l47({ 1: "gone", 2: "gone", 3: "gone", 4: "gone", 5: "gone", 6: "gone", 7: "gone", 8: "gone", 9: "gone", 10: "gone", 11: "gone", 12: "gone", 13: "gone" });
const HERO = [{ p: [[0, 2], [0, 0]], s: "gone" }, { p: [[1, 1], [3, 1]] }, { p: [[5, 0], [5, 2]], s: "hint" }, { p: [[4, 0], [2, 0]] }];
// Level 1, 5 x 6, five free arrows (the tutorial board).
const L1 = [{ p: [[0, 1], [0, 0]] }, { p: [[2, 0], [4, 0]] }, { p: [[2, 2], [2, 3]] }, { p: [[4, 3], [4, 5]] }, { p: [[1, 4], [0, 4]] }];

// Game layout (dp): status 0-36, top bar 36-92, chips 92-142, praise zone 142-214, board card from 214, dock from 672.
const BT = 214;
const gameBoard = (arrows, acc = LAG) => `<div class="bc" style="top:${K.dir() === "A" ? 150 : BT}px">${board({ cols: 7, rows: 9, cell: 44, px: 13, py: 22, arrows, acc })}</div>`;
const praise = (word, pal) => K.dir() === "A" ? praiseLow(word) : `<div class="waf" style="top:${K.dir() === "C" ? "148px;height:66px" : "142px;height:72px"};align-items:center">${sprinkle()}${wordArt(word, 46, ...K.waCols(), "wp", K.rimFor(pal))}</div>`;
const tip = (html) => `<div class="waf" style="top:142px;height:72px;align-items:center"><span class="tipp">${ic("bulb", 20, "currentColor", 2.2)}${html}</span></div>`;
const L47HUD = { level: "Level 47", sub: "Lagoon · 7 of 20" };

const S = {};
S.day0 = () => phone(`<div class="pad">
  <div class="row sp"><span></span><span class="ibtn">${ic("gear", 26)}</span></div>
  <div style="text-align:center"><div style="display:flex;justify-content:center">${miniFlower(40)}</div>
  <div style="font:900 44px/1 Nunito;margin-top:8px">Arrow <span style="color:var(--acc)">Bloom</span></div>
  <div class="sub" style="font-size:17px;margin-top:6px">Tap. Clear. Bloom.</div></div>
  <div class="card" style="margin-top:20px;text-align:center;padding:12px 10px 14px">
    <div style="border-radius:16px;background:linear-gradient(180deg,var(--t),#fff);padding:4px 0">${board({ cols: 6, rows: 3, cell: 50, arrows: HERO, tap: [5, 1], acc: MEA, w: 290 })}</div>
    <div class="t3" style="margin-top:10px">Tap an arrow. It flies the way it points.</div>
    <div class="sub" style="margin-top:2px">This board is live. Try it.</div></div>
  <div style="margin-top:24px">${btn("Play Level 1", "", "play")}</div>
  <div class="sub" style="text-align:center;margin-top:12px">2,000 levels · no timer · plays offline</div></div>`, { pal: "MEADOW" });

S.home = () => phone(`<div class="pad">
  <div class="row sp"><div class="row" style="gap:6px">${pill("coin", "1,240")}${pill("bulb", "7", LAG)}${pill("flame", "11", P.heart)}</div><span class="ibtn">${ic("gear", 26)}</span></div>
  <div class="card" style="margin-top:10px;padding:14px 16px">
    <div class="row sp"><div><div class="k2">Garden 3 · Lagoon</div><div class="t1" style="margin-top:6px">Level 47</div><div class="sub">7 of 20 in this garden</div></div>${ring(0.24, 78, LAG, "24★")}</div>
    <div style="margin:6px 0 2px;border-radius:16px;background:linear-gradient(180deg,var(--t),#fff);padding:2px 0">${board({ cols: 7, rows: 3, cell: 34, acc: LAG, w: 262, arrows: [{ p: [[0, 0], [2, 0]] }, { p: [[3, 2], [3, 0]], s: "gone" }, { p: [[6, 0], [6, 2]] }, { p: [[1, 2], [1, 1], [2, 1]] }, { p: [[5, 2], [4, 2]] }] })}</div>
    <div class="row" style="gap:8px;margin:8px 0 12px">${chest(26)}<div style="flex:1">${bar(80)}</div><span class="sub" style="font-weight:700">6★ to chest</span></div>
    ${btn("Play Level 47", "", "play")}</div>
  <div class="row" style="gap:10px;margin-top:10px;align-items:stretch">
    <div class="card" style="flex:1.15;padding:12px 14px;background:linear-gradient(160deg,${G.DAILY[0]},#fff);${tv("DAILY")}">
      <div class="k2">Daily Bloom #48</div><div class="row" style="gap:4px;margin:6px 0 8px">${ic("flame", 26, P.heart)}<span class="t2">11</span><span class="sub">day streak</span></div>
      <div class="btn" style="height:44px;font-size:16px">Play today</div></div>
    <div class="card" style="flex:1;padding:12px 14px;text-align:center"><div class="k2" style="color:${P.goldText}">Lucky chest</div>
      <div style="margin:4px 0 2px;display:flex;justify-content:center">${chest(40)}</div><div class="btn o" style="height:44px;--acc:${P.goldText}">Open</div></div></div>
  <div class="card" style="margin-top:10px;padding:12px 14px"><div class="row sp"><div class="row" style="gap:8px">${ic("trophy", 22, LAG)}<b>Today's quests</b></div><span class="sub">1 of 3</span></div>
    <div style="margin-top:8px">${bar(60)}</div><div class="sub" style="margin-top:6px">Clear 5 boards · 3/5</div></div>
  </div>${nav("Home")}`, { pal: "LAGOON" });

S.board = () => phone(hud(Object.assign({ left: 5, hearts: hearts(3), right: chainChip(8) }, L47HUD)) +
  praise("Excellent!", "LAGOON") + gameBoard(PLAY) + dock({ badge: 3 }), { pal: "LAGOON" });

S.stuck = () => phone(hud(Object.assign({ left: 11, hearts: hearts(1, 26, 3, 1), right: chainChip(0) }, L47HUD)) +
  stuckTop() + gameBoard(STUCK) + dock({ badge: 2, on: true }), { pal: "LAGOON" });

// Board cleared: a full screen in the garden's colour; the cleared board becomes a small garden (stems + blooms).
S.outcome = (o = {}) => {
  const d = Object.assign({ pal: "LAGOON", word: "Fabulous!", chip: "Lagoon · Level 47", stars: 5, checks: ["No hearts lost", "No hints"],
    coins: "+54", best: true, x2: true, chestTxt: "1★ to the Lagoon chest", chestNum: "29/30", chestPct: 96.7,
    arrows: ALLGONE, cols: 7, rows: 9, cell: 27, next: "Next level", chestLong: "1 more star opens the Lagoon chest", perfect: true }, o);
  if (K.dir() !== "B") return K.dir() === "A" ? outcomeA(d) : outcomeC(d);
  const T = theme(d.pal);
  const ws = Math.min(58, Math.floor(330 / (d.word.length * 0.58 + 0.7)));
  const checks = d.checks.map((c) => `<span class="row" style="gap:5px">${ic("check", 18, "#fff", 3)}${c}</span>`).join('<span style="opacity:.6">·</span>');
  const tro = board({ cols: d.cols, rows: d.rows, cell: d.cell, pad: 10, arrows: d.arrows, stems: true, ground: [T.t, T.b], groundR: 16, bloomR: 0.5, acc: T.acc });
  return phone(`${burst(180, 380)}
  <div class="crow" style="top:46px"><span class="chip3">${miniFlower(16, "#fff", "#FFC94D")}${d.chip}</span></div>
  <div class="crow" style="top:${Math.round(160 - ws * 1.45)}px">${wordArt(d.word, ws, undefined, undefined, "wc", T.celRim)}</div>
  <div class="crow" style="top:148px">${starArc(d.stars)}</div>
  <div class="crow sl3" style="top:206px;gap:8px">${checks}</div>
  <div class="tro" style="top:242px">${tro}</div>
  <div class="rw" style="top:534px"><div class="r1">${ic("coin", 30)}<span class="amt">${d.coins}</span>${d.best ? '<span class="nb">New best</span>' : ""}${d.x2 ? `<span class="x2">${ic("ad", 20, "#fff")}2× coins</span>` : ""}</div>
    <div class="r2">${chest(30)}<div class="cb"><div class="cbt"><span>${d.chestTxt}</span><b>${d.chestNum}</b></div><div class="bar3"><i style="width:${d.chestPct}%"></i></div></div></div></div>
  <div class="nx" style="top:652px">${d.next}${ic("chev", 22, "currentColor", 2.8)}</div>
  <div class="sec" style="top:719px"><span>${ic("restart", 20, "#fff", 2.4)}Replay</span><span>${ic("home", 20, "#fff", 2.2)}Home</span></div>`, { pal: d.pal, cel: true });
};

S.l1 = () => phone(hud({ level: "Level 1", sub: "Meadow · 1 of 20", left: 5, hearts: hearts(3), right: K.tagChip("Easy") }) +
  `<div class="coach" style="top:146px">${ic("bulb", 26, MEA)}<div><b>Tap an arrow.</b> It flies out the way it points.</div></div>` +
  `<div class="bc" style="top:228px">${board({ cols: 5, rows: 6, cell: 54, px: 33, py: 20, arrows: L1.map((a, i) => ({ p: a.p, s: i === 1 ? "hint" : "n" })), tap: [3, 0], acc: MEA })}</div>` +
  dock({ badge: 3 }), { pal: "MEADOW" });

// First win: Level 1 cannot be failed; no 2x-coins ad before Level 3 (principle 8).
S.firstWin = () => S.outcome({ pal: "MEADOW", word: "You did it!", chip: "Meadow · Level 1", checks: ["First bloom", "No hints"], coins: "+47",
  best: false, x2: false, chestTxt: "10★ to the Meadow chest", chestNum: "5/15", chestPct: 33, arrows: L1.map((a) => ({ p: a.p, s: "gone" })),
  cols: 5, rows: 6, cell: 36, next: "Level 2", chestLong: "10 more stars open the Meadow chest", perfect: false });

S.fail = () => phone(hud(Object.assign({ left: 2, hearts: hearts(0, 26, 3, 0), right: chainChip(0) }, L47HUD)) + gameBoard(FAILB) + dock({ badge: 0 }) +
  `<div class="scrim"></div><div class="sheet" style="top:196px">
    <div style="display:flex;justify-content:center;margin-top:-54px">${wordArt("So close!", 50, "#FFD0DE", "#E0457B", "wf", K.rimFor("LAGOON"))}</div>
    <div style="margin:6px 0 2px;display:flex;justify-content:center">${ring(0.846, 112, LAG, "11/13")}</div>
    <div class="t3">You cleared 11 of 13 arrows</div><div class="sub" style="margin-top:2px">Keep your progress with a revive</div>
    <div class="row" style="gap:10px;margin:14px 0 10px"><div class="btn" style="flex:1;font-size:15px">${ic("ad", 20)}Revive +2 ${ic("heart", 18, "#fff")}</div><div class="btn" style="flex:1;font-size:15px">${ic("coin", 20)}150 · Revive</div></div>
    ${btn("Retry the board", "s")}<div style="height:6px"></div>${btn("Home", "g")}
    <div class="sub" style="margin-top:4px;font-size:12px">Revives left on this board: 3</div></div>`, { pal: "LAGOON" });

function tiles() {
  const st = [5, 4, 5, 3, 4, 3];
  let s = "";
  for (let i = 41; i <= 60; i++) {
    const j = i - 41;
    if (j < 6) s += `<div class="tile">${i}${stars(st[j], 9)}</div>`;
    else if (i === 47) s += `<div class="tile cur">${i}${ic("play", 14, "#fff")}</div>`;
    else s += `<div class="tile lk">${i}</div>`;
  }
  return `<div class="tiles">${s}</div>`;
}
function chestTrack(have) {
  const marks = [15, 30, 50, 80, 100];
  return `<div style="position:relative;height:56px;margin:10px 20px 6px"><div style="position:absolute;left:0;right:0;top:15px">${bar(have)}</div>` +
    marks.map((m) => `<div style="position:absolute;left:calc(${m}% - 18px);top:0;width:36px;text-align:center">` +
      `<div style="width:36px;height:36px;border-radius:18px;background:${m <= have ? LAG : "#fff"};box-shadow:0 2px 6px rgba(37,99,235,.18);display:flex;align-items:center;justify-content:center">${m <= have ? ic("check", 18, "#fff", 3) : chest(22)}</div>` +
      `<div style="font:700 11px Inter;color:${P.text2};margin-top:3px">${m}★</div></div>`).join("") + "</div>";
}
S.gardens = () => phone(`<div class="pad">
  <div class="row sp"><div><div class="t1">Your gardens</div><div class="sub">47 of 2,000 levels bloomed</div></div><span class="ibtn">${ic("gear", 26)}</span></div>
  <div class="card" style="margin-top:10px;padding:10px 14px;background:linear-gradient(90deg,${G.ORCHARD[0]},#fff);${tv("ORCHARD")}"><div class="row sp"><b class="row" style="gap:6px">${miniFlower(18, "#FFB27A", "#FFC94D")}2. Orchard · L21–40</b><span class="row" style="gap:4px;color:var(--acc);font-weight:800">${ic("check", 18, "currentColor", 3)} 92★</span></div></div>
  <div class="card" style="margin-top:8px;padding:12px 14px;border:2px solid var(--acc)">
    <div class="row sp"><div><div class="k2">Current garden</div><div class="t2" style="margin-top:4px">3. Lagoon · L41–60</div></div><div class="row" style="gap:4px">${ic("star", 20, P.gold)}<b>24/100</b></div></div>
    ${chestTrack(24)}${tiles()}</div>
  <div class="card" style="margin-top:8px;padding:12px 14px;background:linear-gradient(90deg,${G.DUSK[0]},#fff);${tv("DUSK")}"><div class="row sp"><div><b>4. Dusk · L61–80</b><div class="sub">Opens at Level 61</div></div>${ic("lock", 22, G.DUSK[2])}</div></div>
  </div>${nav("Gardens")}`, { pal: "LAGOON" });

// Garden complete: all twenty levels drawn as a little bed of blooms.
function gardenBed(cols = 5, rows = 4, k = 46) {
  const cs = ["#FF8FB1", "#FF6E9D", "#FFB3CA"];
  let s = `<defs><linearGradient id="gbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G.MEADOW[0]}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="${cols * k}" height="${rows * k}" rx="16" fill="url(#gbg)"/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = k * (c + 0.5), y = k * (r + 0.5) - 3, i = r * cols + c;
    s += `<path d="M${x} ${y + 21}C${x - 3} ${y + 14} ${x + 3} ${y + 9} ${x} ${y + 4}" stroke="${P.stem}" stroke-width="3.4" fill="none" stroke-linecap="round"/>` +
      `<path d="M${x} ${y + 16}c5-6 11-6 13-3-4 4-9 5-13 3z" fill="${P.leaf}"/>` +
      decoFlower(x, y, 14, (i * 23) % 72, cs[i % 3], "#FFC94D") + `<circle cx="${x - 1.6}" cy="${y - 1.8}" r="1.5" fill="#fff" opacity=".8"/>`;
  }
  return `<svg width="${cols * k}" height="${rows * k}" viewBox="0 0 ${cols * k} ${rows * k}" style="display:block">${s}</svg>`;
}
S.gardenDone = () => phone(`${burst(180, 300)}
  <div class="crow" style="top:46px"><span class="chip3">${miniFlower(16, "#fff", "#FFC94D")}Garden 1 · Meadow</span></div>
  <div class="crow" style="top:78px">${wordArt("Full bloom!", 52, ...K.waCols(), "wg", K.rimFor("MEADOW", true))}</div>
  <div class="crow sl3" style="top:160px">20 of 20 levels · 100/100★</div>
  <div class="tro" style="top:196px">${gardenBed()}</div>
  <div class="rw" style="top:410px"><div class="r1" style="height:60px">${chest(42)}<div><div class="cbt" style="margin:0 0 6px">100★ chest opened</div><div class="amt" style="font-size:22px;white-space:nowrap">+400 coins · +4 hints</div></div></div></div>
  <div style="position:absolute;left:12px;right:12px;top:498px;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 14px 30px rgba(8,28,60,.3);z-index:2;${tv("ORCHARD")}">
    <div style="height:84px;background:linear-gradient(135deg,${G.ORCHARD[0]},#FFD3AE);position:relative"><svg width="336" height="84" style="position:absolute;left:0;top:0">${decoFlower(292, 40, 22, 10, "#FFB27A", "#FFC94D")}${decoFlower(250, 58, 13, 40, "#FF9A5A", "#FFE08A", 0.9)}${decoFlower(204, 22, 10, 20, "#FFC79E", "#FFC94D", 0.8)}</svg>
      <div style="position:absolute;left:18px;top:16px"><div class="k2">Next garden</div><div class="t1" style="color:var(--acc);margin-top:4px">Orchard</div></div></div>
    <div class="sub" style="padding:10px 18px 12px;text-shadow:none">Levels 21–40 · new colours, new board shapes</div></div>
  <div class="nx" style="top:652px;color:${G.ORCHARD[2]}">Enter Orchard${ic("chev", 22, "currentColor", 2.8)}</div>
  <div class="sec" style="top:719px"><span>${ic("share", 20, "#fff", 2.2)}Share</span><span>${ic("home", 20, "#fff", 2.2)}Home</span></div>`, { pal: "MEADOW", cel: true });

function calGrid() {
  const head = ["S", "M", "T", "W", "T", "F", "S"].map((d) => `<div style="font:700 12px Inter;color:${P.muted};text-align:center">${d}</div>`).join("");
  let s = "<div></div><div></div>";
  for (let d = 1; d <= 31; d++) {
    let inner;
    if ([1, 2, 4, 5].includes(d)) inner = miniFlower(30);
    else if (d === 3) inner = ic("shield", 26, "#2B4C7E");
    else if (d === 6) inner = `<span style="width:38px;height:38px;border-radius:19px;border:3px solid var(--acc);box-shadow:0 0 0 4px rgba(var(--accr),.14);display:flex;align-items:center;justify-content:center;font:800 14px Inter">6</span>`;
    else inner = `<span style="font:600 14px Inter;color:${P.dot}">${d}</span>`;
    s += `<div style="height:40px;display:flex;align-items:center;justify-content:center">${inner}</div>`;
  }
  return `<div class="card" style="padding:10px 8px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${head}${s}</div></div>`;
}
S.calendar = () => phone(`<div class="pad">
  <div class="row sp"><div class="t1">Daily Bloom</div><span class="ibtn">${ic("share", 24)}</span></div>
  <div class="card" style="margin-top:10px;background:linear-gradient(150deg,${G.DAILY[0]},#fff);padding:14px 16px"><div class="row" style="gap:12px">${ic("flame", 54, P.heart)}<div><div class="t1">11-day streak</div><div class="sub">Play today to make it 12</div></div></div>
  <div class="row" style="gap:8px;margin-top:10px">${pill("shield", "1 shield ready", "#2B4C7E")}<span class="sub" style="font-size:13px">Next at 14 days</span></div></div>
  <div class="row sp" style="margin:12px 4px 6px"><b style="font-size:17px">December 2026</b><span class="row" style="gap:2px;color:${P.text2}">${ic("back", 22)}${ic("chev", 22)}</span></div>
  ${calGrid()}
  <div class="row" style="gap:14px;margin:8px 4px 10px;font-size:12.5px;color:${P.text2}"><span class="row" style="gap:4px">${miniFlower(18)}Cleared</span><span class="row" style="gap:4px">${ic("shield", 16, "#2B4C7E")}Saved by a shield</span><span class="row" style="gap:4px"><i style="width:14px;height:14px;border-radius:7px;border:2px solid var(--acc)"></i>Today</span></div>
  ${btn("Play Daily Bloom #48", "", "play")}
  </div>${nav("Calendar")}`, { pal: "DAILY" });

function quest(icon, title, prog, pct, reward, done) {
  return `<div class="card" style="padding:12px 14px;margin-top:8px"><div class="row" style="gap:12px">` +
    `<span style="width:44px;height:44px;border-radius:14px;background:rgba(var(--accr),.10);display:flex;align-items:center;justify-content:center">${ic(icon, 24, LAG)}</span>` +
    `<div style="flex:1;min-width:0"><div class="row sp"><b style="font-size:15px">${title}</b><span class="sub">${prog}</span></div><div style="margin-top:7px">${bar(pct, done ? MEA : "var(--acc)")}</div></div>` +
    `${done ? `<div class="btn" style="height:40px;padding:0 14px;font-size:14px;background:${MEA};box-shadow:0 6px 14px rgba(35,122,75,.3)">Claim</div>` : `<span class="pill" style="height:34px;font-size:13px">${reward}</span>`}</div></div>`;
}
S.quests = () => phone(`<div class="pad">
  <div class="row sp"><div class="t1">Quests</div>${pill("coin", "1,240")}</div>
  <div class="seg" style="margin-top:10px"><div class="on">Today</div><div>Achievements</div></div>
  <div class="sub" style="margin:8px 4px 0">New quests in 7 h 12 m</div>
  ${quest("restart", "Clear 5 boards", "3/5", 60, `${ic("coin", 16)} 40`)}
  ${quest("arrows", "Reach a ×8 chain", "1/1", 100, "", true)}
  ${quest("cal", "Play today's Daily Bloom", "0/1", 0, `${ic("bulb", 16, LAG)} 1`)}
  <div class="card" style="margin-top:14px;padding:12px 14px"><div class="k2">Next achievement</div><div class="row sp" style="margin-top:6px"><b class="row" style="gap:6px">${starMiniRow()}Perfect gardener</b><span class="sub">7 of 10</span></div><div style="margin-top:8px">${bar(70, P.gold)}</div></div>
  </div>${nav("Quests")}`, { pal: "LAGOON" });
function starMiniRow() { return K.starMini(18, P.gold); }

const swatch = (t, h) => `<svg width="60" height="26" viewBox="0 0 60 26"><path d="M7 21V12a4 4 0 0 1 4-4h26" fill="none" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M53 8 39 1.5v13z" fill="${h}" stroke="${h}" stroke-width="2" stroke-linejoin="round"/></svg>`;
S.shop = () => {
  const [, , tail, headC] = STYLES[2];
  const sw = STYLES.map(([n, price, t, h], i) => `<div style="flex:none;width:96px;border-radius:16px;border:${i === 2 ? `3px solid ${h}` : "1px solid var(--accl)"};background:#fff;padding:8px 6px;text-align:center;box-shadow:0 2px 6px rgba(var(--accr),.06)">` +
    `${swatch(t, h)}<div style="font:700 12px Inter">${n}</div><div style="font:600 11px Inter;color:${i === 0 ? MEA : P.goldText}">${i === 0 ? "In use" : price.toLocaleString("en-US")}</div></div>`).join("");
  const row = (name, price) => `<div class="srow" style="height:44px"><span class="l">${name}</span><b style="font-size:15px">${price}</b></div>`;
  return phone(`<div class="pad">
  <div class="row sp"><div class="t1">Shop</div>${pill("coin", "1,240")}</div>
  <div class="k2" style="margin-top:12px">Arrow styles</div>
  <div class="card" style="margin-top:8px;padding:12px;text-align:center">
    <div style="border-radius:16px;background:linear-gradient(180deg,${G.SAKURA[0]},#fff)">${board({ cols: 6, rows: 3, cell: 40, ink: tail, head: headC, acc: headC, w: 240, arrows: [{ p: [[0, 2], [0, 0], [2, 0]] }, { p: [[3, 1], [1, 1]] }, { p: [[5, 0], [5, 2]] }, { p: [[2, 2], [4, 2]] }] })}</div>
    <div class="row sp" style="margin-top:8px"><div style="text-align:left"><div class="t2">Sakura</div><div class="sub">Preview on a real board</div></div><div class="btn" style="width:150px;height:48px;font-size:16px;background:${headC};box-shadow:0 6px 14px rgba(217,63,135,.3)">${ic("coin", 20)} 400</div></div></div>
  <div class="row" style="gap:8px;margin-top:10px;overflow:hidden">${sw}</div>
  <div class="k2" style="margin-top:14px">Support the garden</div>
  ${row("Remove ads", "Store price")}${row("Hint pack, small", "$0.99")}${row("Hint pack, large", "$2.99")}${row("Garden starter", "$4.99")}
  <div class="sub" style="text-align:center;margin-top:8px;text-decoration:underline">Restore purchases</div>
  </div>${nav("Shop")}`, { pal: "LAGOON" });
};

S.settings = () => {
  const r = (icon, label, on, isNew) => `<div class="srow">${ic(icon, 24)}<span class="l">${label}${isNew ? '<span class="new">NEW</span>' : ""}</span>${typeof on === "string" ? `<span class="sub" style="font-weight:700">${on}</span>` : toggle(on)}</div>`;
  const h = (t) => `<div class="k2" style="margin:16px 4px 2px">${t}</div>`;
  return phone(`<div class="row" style="padding:4px 8px 0"><span class="ib">${ic("back", 26, "currentColor", 2.6)}</span><span class="t2">Settings</span></div><div class="pad" style="padding-top:0">
  ${h("Sound")}${r("speaker", "Sound effects", true)}${r("music", "Music", true)}${r("voice", "Voice praise", true, true)}
  ${h("Comfort")}${r("vibrate", "Haptics", true)}${r("motion", "Reduce motion", false, true)}${r("text", "Larger text", false, true)}
  ${h("Reminders")}${r("bell", "Daily Bloom reminder", "7:00 PM")}
  ${h("Help and more")}${r("help", "How to play", "")}${r("globe", "Language", "English")}
  </div>`, { pal: "MEADOW" });
};

// Tablet: board on the left (word art above it), status and the round buttons on the right.
S.tablet = () => K.dir() !== "B" ? tabletDir() : tablet(`<div class="row sp" style="padding:14px 22px 0"><span class="ib">${ic("back", 30, "currentColor", 2.6)}</span><span class="ib">${ic("gear", 30, "currentColor", 2.2)}</span></div>
  <div class="waf" style="left:80px;right:auto;width:500px;top:44px;height:84px;align-items:center">${wordArt("Excellent!", 56, undefined, undefined, "wt", theme("LAGOON").rim)}</div>
  <div class="bc" style="left:80px;right:auto;width:500px;top:134px;padding:0">${board({ cols: 7, rows: 9, cell: 60, px: 20, py: 20, arrows: PLAY, acc: LAG })}</div>
  <div style="position:absolute;left:660px;right:70px;top:150px">
    <div class="k2">Garden 3 · Lagoon</div><div class="t1" style="font-size:46px;margin:8px 0 4px">Level 47</div><div class="sub" style="font-size:18px">7 of 20 · 24/100★</div>
    <div class="row" style="gap:14px;margin:26px 0">${hearts(3, 40)}<span class="chip" style="height:48px;font-size:18px"><span class="ag">${arrowGlyph(22, "currentColor")}</span>5 left</span>${chainChip(8)}</div>
    <div class="card"><div class="row" style="gap:10px">${chest(30)}<div style="flex:1">${bar(80)}</div><b>6★ to the Lagoon chest</b></div></div>
    ${dock({ badge: 3 }).replace('class="dk"', 'class="dk" style="position:static;justify-content:flex-start;gap:40px;margin-top:40px"')}
  </div>`, { pal: "LAGOON" });

S.lock = () => phone(`<div style="text-align:center;color:#fff;margin-top:40px"><div style="font:300 84px/1 Inter">7:00</div><div style="font:500 17px Inter;opacity:.85;margin-top:6px">Sunday, 6 December</div></div>
  <div style="padding:40px 14px 0;display:flex;flex-direction:column;gap:10px">
  ${[["Daily Bloom #48 is ready", "Keep your 11-day streak growing. About 2 minutes."], ["Your Lagoon chest is 1★ away", "One more bloom opens it."], ["Your garden misses you", "We kept a hint for you. Come back and bloom."]]
    .map(([t, b], i) => `<div class="notif" style="opacity:${i ? 0.92 : 1}"><span class="ai">${miniFlower(24, "#FFB3CA", "#FFC94D")}</span><div style="flex:1"><div class="row sp"><b style="font-size:13px;color:${P.text2}">Arrow Bloom</b><span style="font-size:12px;color:${P.muted}">${["Daily", "Chest nudge", "Win-back"][i]}</span></div><div style="font-weight:700;margin-top:2px">${t}</div><div style="color:${P.text2}">${b}</div></div></div>`).join("")}
  </div>`, { pal: "MEADOW", darkBar: true }).replace('class="scr" style="', 'class="scr" style="background:linear-gradient(170deg,#2B4C7E,#1D2A4D 70%);');

// ---- Directions A and C (6 Dec 2026, evening): the same screens and data in the other two looks, for Ajay's choice.
// A: praise sits low, between the board and the buttons (the board starts right under the chips).
function praiseLow(word) {
  return `<div class="waf" style="top:600px;height:72px;align-items:center">${sprinkle()}<div style="transform:rotate(-4deg)">${wordArt(word, 46, ...K.waCols(), "wp", K.rimFor())}</div></div>`;
}
// Blocked tap: A shows nothing above the board, B a tip, C a banner that names the mistake.
function stuckTop() {
  if (K.dir() === "A") return "";
  if (K.dir() === "C") return `<div class="waf" style="top:142px;height:72px;align-items:center"><span class="blk">${K.heartBroken(22)}Blocked<span>· 1 heart left</span></span></div>`;
  return tip("<b>The glowing arrow is free</b>");
}
// A's clear: full screen in the garden colour; one white card holds the board, coins, New best and the chest bar;
// 2× coins, Replay and Home are small buttons under a white Next level.
function outcomeA(d) {
  const T = theme(d.pal);
  const ws = Math.min(58, Math.floor(330 / (d.word.length * 0.58 + 0.7)));
  const fb = board({ cols: d.cols, rows: d.rows, cell: Math.round(d.cell * 0.96), pad: 12, arrows: d.arrows, ground: ["#F1F4FB", "#F1F4FB"], groundR: 16, bloomR: 0.36, acc: T.acc });
  const line = d.checks.join(" · "); // each check stays its own translated string (no lower-casing, no comma grammar)
  return phone(`${burst(180, 330)}<div class="acol">
  <span class="chip3">${d.chip}</span>
  <div style="margin-top:4px">${wordArt(d.word, ws, ...K.waCols(), "wc", K.rimFor(d.pal, true))}</div>
  <div style="margin-top:-14px">${starArc(d.stars, 0.8)}</div>
  <div class="sl3" style="margin-top:10px">${line}</div>
  <div class="wcard">${fb}
    <div class="row" style="justify-content:center;gap:10px;margin-top:10px">${ic("coin", 30)}<span class="amtA">${d.coins}</span>${d.best ? `<span class="nbA">${ic("check", 14, "#237A4B", 3)}New best</span>` : ""}</div>
    <div class="row" style="gap:8px;margin-top:10px">${chest(22)}<b style="flex:1;font-size:14px">${d.chestTxt}</b><span style="font:700 14px Inter;color:${P.text2}">${d.chestNum}★</span></div>
    <div style="margin-top:8px">${bar(d.chestPct)}</div></div>
  <div style="margin-top:auto;width:100%"><div class="nxA">${d.next}${ic("chev", 22, "currentColor", 2.8)}</div>
    <div class="arow">${d.x2 ? `<span class="x2o">${ic("ad", 18, "#fff")}2× coins</span>` : ""}<span>${ic("restart", 18, "#fff", 2.4)}Replay</span><span>${ic("home", 18, "#fff", 2.2)}Home</span></div></div>
  </div>`, { pal: d.pal, cel: true });
}
// C's clear: a light screen that reads like a scorecard: ticks, a small board card with a badge, one reward card, and
// a filled Next level over outlined Replay and Home.
function outcomeC(d) {
  const T = theme(d.pal);
  const ws = Math.min(56, Math.floor(320 / (d.word.length * 0.58 + 0.7)));
  const small = board({ cols: d.cols, rows: d.rows, cell: Math.round(d.cell * 0.7), pad: 8, arrows: d.arrows, bloomR: 0.45, acc: T.acc });
  const ticks = d.checks.map((c) => `<span class="ckp">${ic("check", 16, "#237A4B", 3)}${c}</span>`).join("");
  return phone(`${burst(180, 300)}<div class="ccol">
  <div class="clab">${d.chip}</div>
  <div style="margin-top:2px">${wordArt(d.word, ws, ...K.waCols(), "wc", K.rimFor(d.pal, true))}</div>
  <div style="margin-top:-16px">${starArc(d.stars, 0.8)}</div>
  <div class="row" style="gap:8px;margin-top:10px">${ticks}</div>
  <div class="bcard">${small}${d.perfect ? `<span class="pb">${miniFlower(16, "#fff", "#FFC94D")}Perfect bloom</span>` : ""}</div>
  <div class="rc"><div class="row">${ic("coin", 30)}<span class="amtC">${d.coins}</span><span style="font:600 15px Inter;color:${P.text2}">coins</span>${d.best ? '<span class="nbC">New best</span>' : ""}</div>
    <div class="row" style="margin-top:10px">${chest(24)}<div style="flex:1">${bar(d.chestPct)}</div><b style="font-size:14px;white-space:nowrap">${d.chestNum} ${K.starMini(14, P.gold)}</b></div>
    <div style="text-align:center;font:500 14px Inter;color:${P.text2};margin-top:6px">${d.chestLong}</div>
    ${d.x2 ? `<div style="display:flex;justify-content:center;margin-top:10px"><span class="adp">${ic("ad", 18, "#6B4A00")}Watch an ad · 2× coins</span></div>` : ""}</div>
  <div style="margin-top:auto;width:100%">${btn(d.next + ic("chev", 22, "currentColor", 2.8))}<div class="row" style="gap:10px;margin-top:10px"><div style="flex:1">${btn("Replay", "s", "restart")}</div><div style="flex:1">${btn("Home", "s", "home")}</div></div></div>
  </div>`, { pal: d.pal, cel: true });
}
// Tablet in A (board on the page, praise under it, soft chips) and C (round white buttons, the white status bar).
function tabletDir() {
  const a = K.dir() === "A";
  const ib = (n, w) => `<span class="ib${a ? "" : " rb"}">${ic(n, a ? 30 : 26, "currentColor", w)}</span>`;
  const status = a
    ? `<div class="row" style="gap:14px;margin:26px 0">${hearts(3, 40)}<span class="chip" style="height:48px;font-size:18px"><span class="ag">${ic("arrows", 22, "currentColor", 2.6)}</span>5</span>${chainChip(8)}</div>`
    : `<div class="hbar" style="margin:26px 0;height:58px"><span class="hs" style="font-size:17px"><span class="ag">${arrowGlyph(22, "currentColor")}</span><b>5</b>left</span><span class="hs">${hearts(3, 30)}</span>${chainChip(8)}</div>`;
  return tablet(`<div class="row sp" style="padding:14px 22px 0">${ib("back", 2.6)}${ib("gear", 2.2)}</div>
  <div class="waf" style="left:80px;right:auto;width:500px;top:${a ? 652 : 44}px;height:84px;align-items:center"><div${a ? ' style="transform:rotate(-4deg)"' : ""}>${wordArt("Excellent!", 56, ...K.waCols(), "wt", K.rimFor("LAGOON"))}</div></div>
  <div class="bc" style="left:80px;right:auto;width:500px;top:${a ? 58 : 134}px;padding:0">${board({ cols: 7, rows: 9, cell: 60, px: 20, py: 20, arrows: PLAY, acc: LAG })}</div>
  <div style="position:absolute;left:660px;right:70px;top:150px">
    <div class="k2">Garden 3 · Lagoon</div><div class="t1" style="font-size:46px;margin:8px 0 4px">Level 47</div><div class="sub" style="font-size:18px">7 of 20 · 24/100★</div>
    ${status}
    <div class="card"><div class="row" style="gap:10px">${chest(30)}<div style="flex:1">${bar(80)}</div><b>6★ to the Lagoon chest</b></div></div>
    ${dock({ badge: 3, bare: true }).replace('class="dk"', 'class="dk" style="position:static;justify-content:flex-start;gap:40px;margin-top:40px"')}
  </div>`, { pal: "LAGOON" });
}

module.exports = S;
