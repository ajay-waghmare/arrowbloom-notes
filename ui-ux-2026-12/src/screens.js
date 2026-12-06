// Arrow Bloom target screens (mock-ups at 1 px = 1 dp). Data is illustrative: a returning player on day 12,
// Lagoon garden (levels 41-60), Level 47, Daily Bloom #48 (6 Dec 2026). Claude, 6 Dec 2026.
const K = require("./kit");
const { P, G, STYLES, ic, board, wordArt, stars, hearts, ring, phone, tablet, nav, pill, btn, bar, toggle } = K;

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
const HERO = [{ p: [[0, 2], [0, 0]], s: "gone" }, { p: [[1, 1], [3, 1]] }, { p: [[5, 0], [5, 2]] }, { p: [[4, 0], [2, 0]] }];
const LAG = G.LAGOON[2];

function gameTop(level, sub, chips) {
  return `<div class="row sp" style="padding:4px 8px 0"><span class="ibtn">${ic("back", 28)}</span>` +
    `<div style="text-align:center"><div class="t2" style="font-size:24px">${level}</div><div class="sub" style="color:var(--acc);font-weight:700">${sub}</div></div>` +
    `<span class="ibtn">${ic("gear", 26)}</span></div><div class="row sp" style="padding:10px 18px 0">${chips}</div>`;
}
function dock(hintBadge, glow) {
  return `<div class="dock"><div class="db${glow ? " glow" : ""}"><span>${ic("bulb", 28)}</span><em>${hintBadge}</em>Hint</div>` +
    `<div class="db"><span>${ic("grid", 28)}</span>Grid</div><div class="db"><span>${ic("restart", 28)}</span>Restart</div></div>`;
}

const S = {};
S.day0 = () => phone(`<div class="pad">
  <div class="row sp"><span></span><span class="ibtn">${ic("gear", 26)}</span></div>
  <div style="text-align:center;margin-top:6px"><div style="font:900 46px/1 Nunito;letter-spacing:.01em">ARROW <span style="color:var(--acc)">BLOOM</span></div>
  <div class="sub" style="font-size:17px;margin-top:6px">Tap. Clear. Bloom.</div></div>
  <div class="card" style="margin-top:26px;text-align:center;padding:18px 10px 14px">
    ${board({ cols: 6, rows: 3, cell: 50, arrows: HERO, tap: [5, 1], acc: G.MEADOW[2], w: 300 })}
    <div class="t3" style="margin-top:8px">Tap an arrow. It flies the way it points.</div>
    <div class="sub" style="margin-top:2px">This board is live. Try it.</div></div>
  <div style="margin-top:26px">${btn("Play Level 1", "", "play")}</div>
  <div class="sub" style="text-align:center;margin-top:12px">2,000 levels · no timer · plays offline</div></div>`, { pal: "MEADOW" });

S.home = () => phone(`<div class="pad">
  <div class="row sp">${`<div class="row" style="gap:6px">${pill("coin", "1,240")}${pill("bulb", "7", LAG)}${pill("flame", "11", P.heart)}</div>`}<span class="ibtn">${ic("gear", 26)}</span></div>
  <div class="card" style="margin-top:10px;background:linear-gradient(160deg,${G.LAGOON[0]},#fff 70%);padding:14px 16px">
    <div class="row sp"><div><div class="k2">Garden 3 · Lagoon</div><div class="t1" style="margin-top:6px">Level 47</div><div class="sub">7 of 20 in this garden</div></div>${ring(0.24, 78, LAG, "24★")}</div>
    <div style="margin:4px 0 2px;text-align:center">${board({ cols: 7, rows: 3, cell: 34, lines: false, acc: LAG, w: 250, arrows: [{ p: [[0, 0], [2, 0]] }, { p: [[3, 2], [3, 0]], s: "gone" }, { p: [[6, 0], [6, 2]] }, { p: [[1, 2], [1, 1], [2, 1]] }, { p: [[5, 2], [4, 2]] }] })}</div>
    <div class="row" style="gap:8px;margin-bottom:10px">${ic("chest", 22, P.goldText)}<div style="flex:1">${bar(80, LAG)}</div><span class="sub" style="font-weight:700">6★ to chest</span></div>
    ${btn("Play Level 47", "", "play")}</div>
  <div class="row" style="gap:10px;margin-top:10px;align-items:stretch">
    <div class="card" style="flex:1.15;padding:12px 14px;background:linear-gradient(160deg,${G.DAILY[0]},#fff);--acc:${G.DAILY[2]}">
      <div class="k2">Daily Bloom #48</div><div class="row" style="gap:4px;margin:6px 0 8px">${ic("flame", 26, P.heart)}<span class="t2">11</span><span class="sub">day streak</span></div>
      <div class="btn" style="height:44px;font-size:16px">Play today</div></div>
    <div class="card" style="flex:1;padding:12px 14px;text-align:center"><div class="k2" style="color:${P.goldText}">Lucky chest</div>
      <div style="margin:4px 0 2px">${ic("chest", 40, P.goldText, 1.8)}</div><div class="btn o" style="height:44px;--acc:${P.goldText}">Open</div></div></div>
  <div class="card" style="margin-top:10px;padding:12px 14px"><div class="row sp"><div class="row" style="gap:8px">${ic("trophy", 22, LAG)}<b>Today's quests</b></div><span class="sub">1 of 3</span></div>
    <div style="margin-top:8px">${bar(60, LAG)}</div><div class="sub" style="margin-top:6px">Clear 5 boards · 3/5</div></div>
  </div>${nav("Home")}`, { pal: "LAGOON" });

S.board = () => phone(`${gameTop("Level 47", "Lagoon · 7/20", `<span class="chipp">${ic("arrows", 20)}5</span>${hearts(3)}<span class="chipp" style="color:var(--acc)">Chain ×8</span>`)}
  <div style="position:relative;margin-top:14px;text-align:center">${board({ cols: 7, rows: 9, cell: 42, arrows: PLAY, acc: LAG, w: 336 })}
    <div style="position:absolute;left:0;right:0;top:118px;display:flex;justify-content:center">${wordArt("Excellent!", 50, "#FFC94D", "#F0435A", "w1")}</div></div>
  ${dock(3)}`, { pal: "LAGOON" });

S.stuck = () => phone(`${gameTop("Level 47", "Lagoon · 7/20", `<span class="chipp">${ic("arrows", 20)}11</span>${hearts(1, 26, 3, 1)}<span class="chipp" style="color:${P.muted}">Chain ×0</span>`)}
  <div style="margin-top:14px;text-align:center;transform:translateX(-4px)">${board({ cols: 7, rows: 9, cell: 42, arrows: STUCK, acc: LAG, w: 336 })}</div>
  ${dock(2, true)}`, { pal: "LAGOON" });

const ALLGONE = l47({ 1: "gone", 2: "gone", 3: "gone", 4: "gone", 5: "gone", 6: "gone", 7: "gone", 8: "gone", 9: "gone", 10: "gone", 11: "gone", 12: "gone", 13: "gone" });
S.outcome = (o = {}) => {
  const d = Object.assign({ pal: "LAGOON", word: "Fabulous!", level: "Level 47", sub: "Lagoon · 7/20", line: "Lagoon · Level 47 · Perfect bloom",
    coins: "+54", chest: 96, chestTxt: "1★ to chest", best: true, arrows: ALLGONE, cols: 7, rows: 9, cell: 42 }, o);
  const acc = G[d.pal][2];
  return phone(`${gameTop(d.level, d.sub, "")}
  <div style="margin-top:20px;text-align:center;opacity:.9">${board({ cols: d.cols, rows: d.rows, cell: d.cell, arrows: d.arrows, w: d.cols * d.cell + d.cell })}</div>
  <div class="scrim"></div>
  <div class="sheet" style="top:92px">
    <div style="display:flex;justify-content:center;margin-top:-58px">${wordArt(d.word, 58, "#FFC94D", "#F0435A", "w2" + d.pal)}</div>
    <div class="sub" style="margin-top:-2px">${d.line}</div>
    <div style="margin:10px 0 4px">${stars(5, 44)}</div>
    <div class="sub">No hearts lost · No hints</div>
    <div class="row" style="justify-content:center;gap:8px;margin:12px 0 4px">${ic("coin", 30)}<span style="font:900 34px Nunito;color:${P.goldText}">${d.coins}</span>${d.best ? `<span class="tag" style="background:${G.MEADOW[0]};color:${G.MEADOW[2]};font-size:12px;padding:5px 8px">New best!</span>` : ""}</div>
    <div class="row" style="gap:8px;margin:10px 4px 14px">${ic("chest", 24, P.goldText)}<div style="flex:1">${bar(d.chest, acc)}</div><span class="sub" style="font-weight:700">${d.chestTxt}</span></div>
    ${btn("Next level")}
    <div class="row" style="gap:8px;margin-top:10px"><div class="btn o" style="flex:1.3;font-size:15px">${ic("ad", 20)} 2× coins</div><div class="btn g" style="flex:1">Replay</div><div class="btn g" style="flex:1">Home</div></div>
  </div>`, { pal: d.pal });
};

// Level 1, 5 x 6, five free arrows (the tutorial board).
const L1 = [{ p: [[0, 1], [0, 0]] }, { p: [[2, 0], [4, 0]] }, { p: [[2, 2], [2, 3]] }, { p: [[4, 3], [4, 5]] }, { p: [[1, 4], [0, 4]] }];
S.l1 = () => phone(`${gameTop("Level 1", "Meadow · 1/20", `<span class="chipp">${ic("arrows", 20)}5</span>${hearts(3)}<span class="chipp" style="color:var(--acc)">Easy</span>`)}
  <div class="card" style="margin:14px 20px 0;padding:12px 14px;display:flex;gap:10px;align-items:center;border:2px solid var(--acc)">${ic("bulb", 26, G.MEADOW[2])}<div><b>Tap an arrow.</b> It flies out the way it points.</div></div>
  <div style="margin-top:12px;text-align:center">${board({ cols: 5, rows: 6, cell: 54, arrows: L1, tap: [3, 0], acc: G.MEADOW[2], w: 324 })}</div>
  ${dock(3)}`, { pal: "MEADOW" });
S.firstWin = () => S.outcome({ pal: "MEADOW", word: "You did it!", level: "Level 1", sub: "Meadow · 1/20", line: "Meadow · Level 1 · First bloom",
  coins: "+47", chest: 33, chestTxt: "10★ to chest", best: false, arrows: L1.map((a) => ({ p: a.p, s: "gone" })), cols: 5, rows: 6, cell: 54 });

S.fail = () => phone(`${gameTop("Level 47", "Lagoon · 7/20", "")}
  <div style="margin-top:20px;text-align:center">${board({ cols: 7, rows: 9, cell: 42, arrows: l47({ 1: "gone", 3: "gone", 4: "gone", 5: "gone", 7: "gone", 8: "gone", 9: "gone", 10: "gone", 11: "gone", 12: "gone", 13: "gone" }), w: 336 })}</div>
  <div class="scrim"></div>
  <div class="sheet" style="top:130px">
    <div style="display:flex;justify-content:center;margin-top:-50px">${wordArt("So close!", 50, "#FF8FB1", "#C23468", "w3")}</div>
    <div style="margin:10px 0 2px">${ring(0.846, 112, LAG, "11/13")}</div>
    <div class="t3">You cleared 11 of 13 arrows</div><div class="sub" style="margin-top:2px">Keep your progress with a revive</div>
    <div class="row" style="gap:10px;margin:14px 0 10px"><div class="btn" style="flex:1;font-size:15px">${ic("ad", 20)} Revive +2 ♥</div><div class="btn" style="flex:1;font-size:15px">${ic("coin", 20)} 150 · Revive</div></div>
    ${btn("Retry the board", "s")}<div style="height:6px"></div>${btn("Home", "g")}
    <div class="sub" style="margin-top:4px;font-size:12px">Revives left on this board: 3</div>
  </div>`, { pal: "LAGOON" });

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
  return `<div style="position:relative;height:54px;margin:10px 20px 6px"><div style="position:absolute;left:0;right:0;top:15px">${bar(have, LAG)}</div>` +
    marks.map((m) => `<div style="position:absolute;left:calc(${m}% - 18px);top:0;width:36px;text-align:center">` +
      `<div style="width:36px;height:36px;border-radius:18px;background:${m <= have ? LAG : "#fff"};border:2px solid ${m <= have ? LAG : P.border};display:flex;align-items:center;justify-content:center">${ic(m <= have ? "check" : "chest", 18, m <= have ? "#fff" : P.goldText)}</div>` +
      `<div style="font:700 11px Inter;color:${P.text2};margin-top:2px">${m}★</div></div>`).join("") + "</div>";
}
S.gardens = () => phone(`<div class="pad">
  <div class="row sp"><div><div class="t1">Your gardens</div><div class="sub">47 of 2,000 levels bloomed</div></div><span class="ibtn">${ic("gear", 26)}</span></div>
  <div class="card" style="margin-top:10px;padding:10px 14px;background:linear-gradient(90deg,${G.ORCHARD[0]},#fff);--acc:${G.ORCHARD[2]}"><div class="row sp"><b>2. Orchard · L21–40</b><span class="row" style="gap:4px;color:${G.ORCHARD[2]};font-weight:800">${ic("check", 18)} 92★</span></div></div>
  <div class="card" style="margin-top:8px;padding:12px 14px;border:2px solid ${LAG}">
    <div class="row sp"><div><div class="k2">Current garden</div><div class="t2" style="margin-top:4px">3. Lagoon · L41–60</div></div><div class="row" style="gap:4px">${ic("star", 20, P.gold)}<b>24/100</b></div></div>
    ${chestTrack(24)}${tiles()}</div>
  <div class="card" style="margin-top:8px;padding:12px 14px;background:linear-gradient(90deg,${G.DUSK[0]},#fff)"><div class="row sp"><div><b>4. Dusk · L61–80</b><div class="sub">Opens at Level 61</div></div>${ic("lock", 22, G.DUSK[2])}</div></div>
  </div>${nav("Gardens")}`, { pal: "LAGOON" });

S.gardenDone = () => {
  let petals = "";
  [[30, 70, 16], [300, 90, 22], [60, 330, 14], [320, 300, 18], [40, 560, 20], [300, 600, 15], [170, 40, 12], [250, 470, 12]]
    .forEach(([x, y, r], i) => { petals += `<svg style="position:absolute;left:${x}px;top:${y}px" width="${r * 2}" height="${r * 2}">${K.flower(r, r, r, i % 2 ? P.petal : "#FFB3C9")}</svg>`; });
  return phone(`${petals}<div class="pad" style="text-align:center;position:relative">
  <div style="display:flex;justify-content:center;margin-top:44px">${wordArt("Full bloom!", 56, "#FFC94D", G.MEADOW[2], "w4")}</div>
  <div class="t2" style="margin-top:2px">Meadow is in full bloom</div><div class="sub">20 of 20 levels · 100/100★</div>
  <div class="card" style="margin-top:22px;padding:16px"><div class="row" style="justify-content:center;gap:12px">${ic("chest", 54, P.goldText, 1.7)}<div style="text-align:left"><div class="k2" style="color:${P.goldText}">100★ chest</div><div class="t3" style="margin-top:4px">+400 coins · +4 hints</div></div></div></div>
  <div class="card" style="margin-top:14px;padding:0;overflow:hidden;--acc:${G.ORCHARD[2]}"><div style="height:86px;background:linear-gradient(135deg,${G.ORCHARD[0]},${G.ORCHARD[2]}55);display:flex;align-items:center;justify-content:center"><span class="t2" style="color:${G.ORCHARD[2]}">Orchard</span></div>
  <div style="padding:12px 16px"><div class="sub">Next garden · Levels 21–40</div><div style="margin-top:10px">${btn("Enter Orchard")}</div></div></div>
  </div>`, { pal: "MEADOW" });
};

function calGrid() {
  const head = ["S", "M", "T", "W", "T", "F", "S"].map((d) => `<div style="font:700 12px Inter;color:${P.muted};text-align:center">${d}</div>`).join("");
  let s = "<div></div><div></div>";
  for (let d = 1; d <= 31; d++) {
    let inner;
    if ([1, 2, 4, 5].includes(d)) inner = `<svg width="30" height="30">${K.flower(15, 15, 13)}</svg>`;
    else if (d === 3) inner = ic("shield", 26, "#2B4C7E");
    else if (d === 6) inner = `<span style="width:36px;height:36px;border-radius:18px;border:3px solid ${G.DAILY[2]};display:flex;align-items:center;justify-content:center;font:800 14px Inter">6</span>`;
    else inner = `<span style="font:600 14px Inter;color:${P.dot}">${d}</span>`;
    s += `<div style="height:40px;display:flex;align-items:center;justify-content:center">${inner}</div>`;
  }
  return `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${head}${s}</div>`;
}
S.calendar = () => phone(`<div class="pad" style="--acc:${G.DAILY[2]}">
  <div class="row sp"><div class="t1">Daily Bloom</div><span class="ibtn">${ic("share", 24)}</span></div>
  <div class="card" style="margin-top:10px;background:linear-gradient(150deg,${G.DAILY[0]},#fff);padding:14px 16px"><div class="row" style="gap:12px">${ic("flame", 54, P.heart)}<div><div class="t1">11-day streak</div><div class="sub">Play today to make it 12</div></div></div>
  <div class="row" style="gap:8px;margin-top:10px">${pill("shield", "1 shield ready", "#2B4C7E")}<span class="sub" style="font-size:13px">Next at 14 days</span></div></div>
  <div class="row sp" style="margin:14px 4px 6px"><b style="font-size:17px">December 2026</b><span class="row" style="gap:2px;color:${P.text2}">${ic("back", 22)}${ic("chev", 22)}</span></div>
  ${calGrid()}
  <div class="row" style="gap:14px;margin:8px 4px 12px;font-size:12.5px;color:${P.text2}"><span class="row" style="gap:4px"><svg width="18" height="18">${K.flower(9, 9, 8)}</svg>Cleared</span><span class="row" style="gap:4px">${ic("shield", 16, "#2B4C7E")}Saved by a shield</span><span class="row" style="gap:4px"><i style="width:14px;height:14px;border-radius:7px;border:2px solid ${G.DAILY[2]}"></i>Today</span></div>
  ${btn("Play Daily Bloom #48", "", "play")}
  </div>${nav("Calendar")}`, { pal: "DAILY" });

function quest(icon, title, prog, pct, reward, done) {
  return `<div class="card" style="padding:12px 14px;margin-top:8px"><div class="row" style="gap:12px">` +
    `<span style="width:44px;height:44px;border-radius:14px;background:${P.soft};display:flex;align-items:center;justify-content:center">${ic(icon, 24, LAG)}</span>` +
    `<div style="flex:1;min-width:0"><div class="row sp"><b style="font-size:15px">${title}</b><span class="sub">${prog}</span></div><div style="margin-top:7px">${bar(pct, done ? G.MEADOW[2] : LAG)}</div></div>` +
    `${done ? `<div class="btn" style="height:40px;padding:0 14px;font-size:14px;background:${G.MEADOW[2]}">Claim</div>` : `<span class="pill" style="height:34px;font-size:13px">${reward}</span>`}</div></div>`;
}
S.quests = () => phone(`<div class="pad">
  <div class="row sp"><div class="t1">Quests</div>${pill("coin", "1,240")}</div>
  <div class="seg" style="margin-top:10px"><div class="on">Today</div><div>Achievements</div></div>
  <div class="sub" style="margin:8px 4px 0">New quests in 7 h 12 m</div>
  ${quest("restart", "Clear 5 boards", "3/5", 60, `${ic("coin", 16)} 40`)}
  ${quest("arrows", "Reach a ×8 chain", "1/1", 100, "", true)}
  ${quest("cal", "Play today's Daily Bloom", "0/1", 0, `${ic("bulb", 16, LAG)} 1`)}
  <div class="card" style="margin-top:14px;padding:12px 14px"><div class="k2">Next achievement</div><div class="row sp" style="margin-top:6px"><b>Perfect gardener</b><span class="sub">7/10 perfect blooms</span></div><div style="margin-top:8px">${bar(70, P.gold)}</div></div>
  </div>${nav("Quests")}`, { pal: "LAGOON" });

S.shop = () => {
  const [, , tail, headC] = STYLES[2];
  const sw = STYLES.map(([n, price, t, h], i) => `<div style="flex:none;width:96px;border-radius:16px;border:${i === 2 ? `3px solid ${h}` : `1.5px solid ${P.border}`};background:#fff;padding:8px 6px;text-align:center">` +
    `<svg width="60" height="26" viewBox="0 0 60 26"><polyline points="6,20 6,8 40,8" fill="none" stroke="${t}" stroke-width="5"/><polygon points="54,8 40,1 40,15" fill="${h}"/></svg>` +
    `<div style="font:700 12px Inter">${n}</div><div style="font:600 11px Inter;color:${i === 0 ? G.MEADOW[2] : P.goldText}">${i === 0 ? "In use" : price.toLocaleString("en-US")}</div></div>`).join("");
  const row = (name, price) => `<div class="srow" style="height:44px"><span class="l">${name}</span><b style="font-size:15px">${price}</b></div>`;
  return phone(`<div class="pad">
  <div class="row sp"><div class="t1">Shop</div>${pill("coin", "1,240")}</div>
  <div class="k2" style="margin-top:12px">Arrow styles</div>
  <div class="card" style="margin-top:8px;padding:12px;text-align:center">${board({ cols: 6, rows: 3, cell: 40, ink: tail, head: headC, lines: false, w: 230, arrows: [{ p: [[0, 2], [0, 0], [2, 0]] }, { p: [[3, 1], [1, 1]] }, { p: [[5, 0], [5, 2]] }, { p: [[2, 2], [4, 2]] }] })}
  <div class="row sp" style="margin-top:6px"><div style="text-align:left"><div class="t2">Sakura</div><div class="sub">Preview on a real board</div></div><div class="btn" style="width:150px;height:48px;font-size:16px;background:${headC}">${ic("coin", 20)} 400</div></div></div>
  <div class="row" style="gap:8px;margin-top:10px;overflow:hidden">${sw}</div>
  <div class="k2" style="margin-top:14px">Support the garden</div>
  ${row("Remove ads", "Store price")}${row("Hint pack, small", "$0.99")}${row("Hint pack, large", "$2.99")}${row("Garden starter", "$4.99")}
  <div class="sub" style="text-align:center;margin-top:8px;text-decoration:underline">Restore purchases</div>
  </div>${nav("Shop")}`, { pal: "LAGOON" });
};

S.settings = () => {
  const r = (icon, label, on, isNew) => `<div class="srow">${ic(icon, 24)}<span class="l">${label}${isNew ? '<span class="new">NEW</span>' : ""}</span>${typeof on === "string" ? `<span class="sub" style="font-weight:700">${on}</span>` : toggle(on)}</div>`;
  const h = (t) => `<div class="k2" style="margin:16px 4px 2px">${t}</div>`;
  return phone(`<div class="row" style="padding:4px 8px 0"><span class="ibtn">${ic("back", 28)}</span><span class="t2">Settings</span></div><div class="pad" style="padding-top:0">
  ${h("Sound")}${r("speaker", "Sound effects", true)}${r("music", "Music", true)}${r("voice", "Voice praise", true, true)}
  ${h("Comfort")}${r("vibrate", "Haptics", true)}${r("motion", "Reduce motion", false, true)}${r("text", "Larger text", false, true)}
  ${h("Reminders")}${r("bell", "Daily Bloom reminder", "7:00 PM")}
  ${h("Help and more")}${r("help", "How to play", "")}${r("globe", "Language", "English")}
  </div>`, { pal: "MEADOW" });
};

S.tablet = () => tablet(`<div class="row sp" style="padding:20px 28px 0"><span class="ibtn">${ic("back", 30)}</span><span class="ibtn">${ic("gear", 28)}</span></div>
  <div class="row" style="align-items:flex-start;gap:30px;padding:0 50px">
   <div style="flex:none;position:relative">${board({ cols: 7, rows: 9, cell: 66, arrows: PLAY, acc: LAG, w: 528 })}
     <div style="position:absolute;left:0;right:0;top:190px;display:flex;justify-content:center">${wordArt("Excellent!", 70, "#FFC94D", "#F0435A", "w5")}</div></div>
   <div style="flex:1;padding-top:40px">
     <div class="k2">Garden 3 · Lagoon</div><div class="t1" style="font-size:46px;margin:8px 0 4px">Level 47</div><div class="sub" style="font-size:18px">7 of 20 · 24/100★</div>
     <div class="row" style="gap:14px;margin:26px 0">${hearts(3, 40)}<span class="chipp" style="height:48px;font-size:18px">${ic("arrows", 22)}5</span><span class="chipp" style="height:48px;font-size:18px;color:var(--acc)">Chain ×8</span></div>
     <div class="card"><div class="row" style="gap:10px">${ic("chest", 26, P.goldText)}<div style="flex:1">${bar(80, LAG)}</div><b>6★ to the Lagoon chest</b></div></div>
     <div class="row" style="gap:40px;margin-top:40px;justify-content:flex-start">${["bulb", "grid", "restart"].map((i, n) => `<div class="db" style="font-size:16px"><span style="width:76px;height:76px">${ic(i, 32)}</span>${["Hint", "Grid", "Restart"][n]}</div>`).join("")}</div>
   </div></div>`, { pal: "LAGOON" });

S.lock = () => phone(`<div style="text-align:center;color:#fff;margin-top:40px"><div style="font:300 84px/1 Inter">7:00</div><div style="font:500 17px Inter;opacity:.85;margin-top:6px">Sunday, 6 December</div></div>
  <div style="padding:40px 14px 0;display:flex;flex-direction:column;gap:10px">
  ${[["Daily Bloom #48 is ready", "Keep your 11-day streak growing. About 2 minutes."], ["Your Lagoon chest is 1★ away", "One more bloom opens it."], ["Your garden misses you", "We kept a hint for you. Come back and bloom."]]
    .map(([t, b], i) => `<div class="notif" style="opacity:${i ? 0.92 : 1}"><span class="ai">${ic("star", 20, "#fff")}</span><div style="flex:1"><div class="row sp"><b style="font-size:13px;color:${P.text2}">Arrow Bloom</b><span style="font-size:12px;color:${P.muted}">${["Daily", "Chest nudge", "Win-back"][i]}</span></div><div style="font-weight:700;margin-top:2px">${t}</div><div style="color:${P.text2}">${b}</div></div></div>`).join("")}
  </div>`, { pal: "MEADOW", darkBar: true }).replace('class="scr" style="', 'class="scr" style="background:linear-gradient(170deg,#2B4C7E,#1D2A4D 70%);');

module.exports = S;
