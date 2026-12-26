// Arrow Bloom 1.0.6 mock-ups, group A: Home, Calendar, the new-streak question, Settings. House style A (the kit
// default). 1 px = 1 dp.
// Run: node shots106.js             (all 22 pictures)
//      node shots106.js name1 name2 (only these)
// The text of a spec wins over these pictures. The player: day 12, Garden 3 Lagoon, Level 47, Daily Bloom #48 on
// Sunday 6 December 2026. In the repair pictures the last Daily cleared was Friday the 4th (#46), Saturday the 5th
// (#47) was missed, no shield is left, and the streak that can still be kept is 11 days.
const K = require("./kit");
const { runAll } = require("./shot");
const { PREVIEW_GONE, preview47, fireIcon } = require("./shared106");
const { P, G, theme, ic, miniFlower, chest, ring, phone, nav, pill, btn, bar, toggle } = K;
const LAG = G.LAGOON[2], ROSE = G.DAILY[2];
// Accent variables for a card that shows another garden than its screen (from screens.js).
const tv = (pal) => { const T = theme(pal); return `--acc:${T.acc};--accl:${T.line};--accr:${T.rgbs};--rim:${T.rim}`; };

// Icons the kit does not have, in its line style.
const line = (d, size = 24, sw = 2) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
  `stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ENVELOPE = '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.8 7.2 8.2 6 8.2-6"/>';
const STAR_LINE = '<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>';
const PRIVACY = '<path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6z"/><path d="M12 11.2v4.6M12 8.2h.01"/>';

// Copy (existing strings, and U2 section 6 with the kept streak of 11).
const REPAIR_LINE = "Play yesterday's Bloom to keep your 11-day streak.";

const CSS = `
.a-pill{height:auto;min-height:48px;border-radius:24px;padding:10px 12px;font-size:15px;line-height:1.25;text-align:center}
.a-link{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;text-align:center;color:var(--acc)}
.a-rep{display:flex;align-items:center;gap:6px;margin:10px 0 12px;font:400 12px/16px Inter;color:${P.text2}}
.a-rep .ic{flex:none;opacity:.55}
.a-col{display:flex;flex-direction:column}
.a-halo{width:54px;height:54px;border-radius:27px;background:rgba(255,201,77,.2);display:flex;align-items:center;justify-content:center}
.a-prev{display:flex;align-items:center;justify-content:center;height:118px;margin:6px 0 10px;border-radius:16px;background:linear-gradient(180deg,var(--t),#fff)}
.a-ink{font:700 13px/18px Inter;color:${P.ink}}
.a-month{display:flex;align-items:center;justify-content:space-between;height:48px;font:700 17px Inter}
.a-month span{width:48px;height:48px;display:flex;align-items:center;justify-content:center}
.a-legend{display:flex;justify-content:center;gap:16px;font-size:12.5px;color:${P.text2}}
.a-legend span{display:flex;align-items:center;gap:5px}
.a-dlg{position:absolute;left:20px;right:20px;top:calc(50% + 5px);transform:translateY(-50%);z-index:5;background:#fff;border-radius:20px;padding:24px;text-align:center;box-shadow:0 20px 50px rgba(29,42,77,.3)}
.a-dlg h4{margin:0;font:900 24px/1.2 Nunito;color:${P.ink}}
.a-dlg p{margin:8px 0 16px;font:400 16px/1.4 Inter;color:${P.text2}}
.a-solid.btn.s{position:relative;background:#FAEFF3}
.a-top{position:absolute;left:0;right:0;top:36px;height:56px;display:flex;align-items:center;gap:4px;padding:0 20px 0 8px}
.a-view{position:absolute;left:0;right:0;top:92px;bottom:26px;overflow:hidden}
.a-list{position:absolute;left:20px;right:20px}
.a-sec{font:800 12px/16px Inter;letter-spacing:.09em;text-transform:uppercase;color:var(--acc);padding:0 0 4px 4px}
.a-row{height:57px}
.a-row .ic{color:${P.text2}}
.a-row .a-val{font:500 14px Inter;color:${P.text2};margin-right:-6px}
.a-row .a-go .ic{color:${P.muted}}
.a-row .a-go{display:flex}
.a-noline{border-bottom-color:transparent}
.a-note{font:400 12px/16px Inter;color:${P.text2};text-align:center}
`;

// ---- Home (the approved recipe, S.home). o: cta (main button), flame (the streak pill at the top), daily and lucky
// (the inside of the two cards), gap (space around the pair of cards), q (padding of the quests card; in the repair
// pictures its text starts under the tab bar, so that no word is cut in half),
// gone (the escaped arrows of the preview: Home shows the half-done board while a Level run is saved).
const homeScreen = (o) => `<div class="pad">
  <div class="row sp"><div class="row" style="gap:6px">${pill("coin", "1,240")}${pill("bulb", "7", LAG)}${o.flame ? `<span class="pill">${fireIcon(20, P.heart)}11</span>` : ""}</div><span class="ibtn">${ic("gear", 26)}</span></div>
  <div class="card" style="margin-top:10px;padding:14px 16px">
    <div class="row sp"><div><div class="k2">Garden 3 · Lagoon</div><div class="t1" style="margin-top:6px">Level 47</div><div class="sub">7 of 20 in this garden</div></div>${ring(0.24, 78, LAG, "24★")}</div>
    <div class="a-prev">${preview47(o.gone)}</div>
    <div class="row" style="gap:10px;min-height:48px">${chest(26)}<div style="flex:1">${bar(80)}</div><span class="a-ink">6★ to chest</span></div>
    ${btn(o.cta, "", "play")}</div>
  <div class="row" style="gap:10px;margin-top:${o.gap}px;align-items:stretch">
    <div class="card a-col" style="flex:1.15;padding:${o.gap + 2}px 14px;background:linear-gradient(160deg,${G.DAILY[0]},#fff);${tv("DAILY")}">${o.daily}</div>
    <div class="card a-col" style="flex:1;padding:${o.gap + 2}px 14px;align-items:center;justify-content:space-between;background:linear-gradient(160deg,#FFF1D1,#fff)">${o.lucky}</div></div>
  <div class="card" style="margin-top:${o.gap}px;padding:${o.q}px 14px"><div class="row sp"><div class="row" style="gap:8px">${ic("trophy", 22, LAG)}<b>Today's quests</b></div><span class="sub">1 of 3</span></div>
    <div style="margin-top:8px">${bar(75)}</div><div class="sub" style="margin-top:6px">Clear 4 levels · 3/4</div></div>
  </div>${nav("Home")}`;
const openBtn = `<div class="btn o a-pill" style="width:100%;--acc:${P.goldText}">Open</div>`;
const luckyHead = `<div class="k2" style="color:${P.goldText}">Lucky chest</div>`;

const SCREENS = {};
const OPTS = {}; // per screen: { h: 640 } for a 360 x 640 dp screen, { css: "..." } for CSS of one picture

// U1 3.4: a Level run and today's Daily run are both saved. The spec changes only the two button labels:
// "Continue Level 47" keeps its play icon, the Daily card's "Continue" has none.
SCREENS["home-continue"] = () => phone(homeScreen({
  cta: "Continue Level 47", flame: true, gap: 12, q: 12, gone: PREVIEW_GONE["home-continue"],
  daily: `<div class="k2">Daily Bloom #48</div><div class="row" style="gap:5px;margin:6px 0 8px">${fireIcon(24, P.heart)}<span class="t2">11</span><span class="a-ink">day streak</span></div>
      <div class="btn a-pill" style="margin-top:auto">Continue</div>`,
  lucky: `${luckyHead}<div class="a-halo" style="margin:4px 0 8px">${chest(38)}</div>${openBtn}`,
}), { pal: "LAGOON" });

// U2 3.2: the Daily card while a repair is open. No streak pill at the top: the app hides it when the running streak
// is 0, and U2 leaves that as it is.
const homeRepair = () => homeScreen({
  cta: "Play Level 47", flame: false, gap: 12, q: 24, gone: PREVIEW_GONE["home-repair"],
  daily: `<div class="k2">Daily Bloom #48</div>
      <div class="a-rep">${fireIcon(22, ROSE)}<span>${REPAIR_LINE}</span></div>
      <div class="btn a-pill">Repair streak</div>
      <div class="a-link" style="margin-top:4px;font:600 13px/1.3 Inter">Play today instead</div>`,
  lucky: `${luckyHead}<div class="a-halo">${chest(38)}</div>${openBtn}`,
});
SCREENS["home-repair"] = () => phone(homeRepair(), { pal: "LAGOON" });

// U2 3.3: the month of the repair state: 1, 2 and 4 cleared, 3 saved by a shield, 5 the dashed day, 6 today.
function calGrid() {
  const head = ["S", "M", "T", "W", "T", "F", "S"].map((d) => `<div style="font:700 12px Inter;color:${P.muted};text-align:center">${d}</div>`).join("");
  let s = "<div></div><div></div>";
  for (let d = 1; d <= 31; d++) {
    let inner;
    if ([1, 2, 4].includes(d)) inner = miniFlower(30);
    else if (d === 3) inner = ic("shield", 26, "#2B4C7E");
    else if (d === 5) inner = `<span style="position:relative;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font:700 13px Inter"><svg width="34" height="34" viewBox="0 0 34 34" style="position:absolute;left:0;top:0"><circle cx="17" cy="17" r="16" fill="none" stroke="${ROSE}" stroke-width="2" stroke-dasharray="4.19 4.19"/></svg>5</span>`;
    else if (d === 6) inner = `<span style="width:38px;height:38px;border-radius:19px;border:3px solid var(--acc);box-shadow:0 0 0 4px rgba(var(--accr),.14);display:flex;align-items:center;justify-content:center;font:800 14px Inter">6</span>`;
    else inner = `<span style="font:600 14px Inter;color:${P.dot}">${d}</span>`;
    s += `<div style="height:48px;display:flex;align-items:center;justify-content:center">${inner}</div>`;
  }
  return `<div class="card" style="padding:10px 8px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${head}${s}</div></div>`;
}
// U2 3.3: the Calendar while a repair is open. The action block sits directly under the streak card; it is the only
// primary button. No shield, so no shield pill: the next milestone stands alone. The tab bar keeps the player's garden.
SCREENS["calendar-repair"] = () => phone(`<div class="pad">
  <div class="row sp"><div class="t1">Daily Bloom</div><span class="ibtn">${ic("share", 24)}</span></div>
  <div class="card" style="margin-top:6px;background:linear-gradient(150deg,${G.DAILY[0]},#fff);padding:14px 16px"><div class="row" style="gap:12px">${fireIcon(54, P.heart)}<div style="flex:1"><div class="t1">11-day streak</div><div class="sub">${REPAIR_LINE}</div></div></div>
    <div style="margin-top:8px;font:600 13px/18px Inter;color:${P.text2}">Next milestone: 30 days</div></div>
  <div style="margin-top:12px">${btn("Repair streak")}</div>
  <div class="a-link" style="font:700 14px/1.3 Inter">Play today instead</div>
  <div class="a-month"><span>${ic("back", 24, P.ink)}</span>December 2026<span>${ic("chev", 24, P.dot)}</span></div>
  ${calGrid()}
  <div class="a-legend" style="margin-top:8px"><span>${miniFlower(18)}Cleared</span><span>${ic("shield", 16, "#2B4C7E")}Saved by a shield</span><span><i style="width:16px;height:16px;border-radius:8px;border:2.5px solid var(--acc)"></i>Today</span></div>
  </div><div style="${tv("LAGOON")}">${nav("Calendar")}</div>`, { pal: "DAILY" });

// U2 3.4: the question before today's board, over the dimmed Home; the card is in the Daily garden's colours.
SCREENS["new-streak-confirm"] = () => phone(`${homeRepair()}<div class="scrim"></div>
  <div class="a-dlg" style="${tv("DAILY")}"><h4>Start a new streak?</h4>
    <p>If you clear today's Bloom first, your streak starts again at 1.</p>
    ${btn("Repair streak")}<div style="height:8px"></div><div class="btn s a-solid">Play today</div></div>`, { pal: "LAGOON" });

// U5 3.3 and 3.7: Settings of the offline build, scrolled to its end. No Reminders section; "Send feedback" sits
// between "Rate Arrow Bloom" and "Privacy policy". The two rows that are scrolled under the title carry data-deco, so
// that the clip check skips them; the divider of the last one is hidden, or it would read as a line under the title.
SCREENS["settings-106"] = () => {
  const row = (icon, label, end, cls = "") => `<div class="srow a-row ${cls}">${icon}<span class="l">${label}</span>${end}</div>`;
  const go = `<span class="a-go">${ic("chev", 22, P.muted)}</span>`;
  const sec = (t, first) => `<div class="a-sec"${first ? "" : ' style="margin-top:18px"'}>${t}</div>`;
  const I = (n) => ic(n, 24, P.text2);
  return phone(`<div class="a-top"><span class="ib">${ic("back", 26, "currentColor", 2.6)}</span><span style="font:900 26px/1.2 Nunito">Settings</span></div>
  <div class="a-view"><div class="a-list" style="bottom:24px">
    <div data-deco>${sec("Sound", true)}${row(I("speaker"), "Sound effects", toggle(true))}${row(I("music"), "Music", toggle(true), "a-noline")}</div>${row(I("voice"), "Voice praise", toggle(true))}
    ${sec("Comfort")}${row(I("vibrate"), "Haptics", toggle(true))}${row(I("motion"), "Reduce motion", toggle(false))}${row(I("text"), "Larger text", toggle(false))}
    ${sec("Help and more")}${row(I("help"), "How to play", go)}${row(I("globe"), "Language", `<span class="a-val">English</span>${go}`)}${row(line(STAR_LINE), "Rate Arrow Bloom", go)}${row(line(ENVELOPE), "Send feedback", go)}${row(line(PRIVACY), "Privacy policy", go)}
    <div class="a-note" style="margin-top:20px">Arrow Bloom plays fully offline and collects no data.</div>
    <div class="a-note" style="margin-top:8px">Arrow Bloom v1.0.6 (10)</div></div></div>`, { pal: "LAGOON" });
};

module.exports = { SCREENS, OPTS, CSS };
if (require.main === module) runAll(module.exports, process.argv.slice(2));
