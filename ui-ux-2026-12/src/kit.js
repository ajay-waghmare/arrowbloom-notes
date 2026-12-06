// Arrow Bloom flows, sound and UI/UX document: shared palette, CSS and UI components (Claude, 6 Dec 2026).
// Colours are the app's own (ui/theme/Color.kt on feat/v1.1-engagement-upgrade). Phone screens are authored at
// 1 CSS px = 1 dp (360 x 800 dp) and scaled with CSS zoom, so sizes in the mock-ups are real Android sizes.

const P = {
  paper: "#F6F8FC", card: "#FFFFFF", soft: "#EEF1F7", border: "#E3E7F0", ink: "#1D2A4D", text2: "#5E6A86",
  muted: "#8E98AE", dot: "#C0C7D6", grid: "#E2E6EF", err: "#E5484D", heart: "#F0435A", heartEmpty: "#D5DAE4",
  gold: "#FFB400", goldText: "#9A6A00", starEmpty: "#DDE2EC", petal: "#FF8FB1", petalGold: "#FFC94D",
};
// GardenPalette(bgTop, bgBottom, accent), in garden order; INFINITE is the Endless palette, DAILY the Daily Bloom.
const G = {
  MEADOW: ["#E6F4E9", "#FAFDFB", "#237A4B"], ORCHARD: ["#FFEEDC", "#FFFCF8", "#B85A12"],
  LAGOON: ["#E2EEFD", "#FAFCFF", "#2563EB"], DUSK: ["#EDE7FA", "#FCFBFF", "#6A3FC4"],
  AURORA: ["#E0F4F1", "#FAFEFD", "#0B7C75"], SAKURA: ["#FDE8EF", "#FFFBFD", "#B52B65"],
  BAMBOO: ["#E4F2E7", "#FAFDFA", "#1F6E43"], TERRACOTTA: ["#FAECE6", "#FFFCFA", "#AE4322"],
  LAVENDER: ["#EFEAF9", "#FCFBFE", "#5E3AA8"], AMBER: ["#FDF3DC", "#FFFDF8", "#A45B0A"],
  MOONLIGHT: ["#E5ECF6", "#FAFBFD", "#2B4C7E"], INFINITE: ["#E9EDF8", "#FBFCFE", "#3049D8"],
  DAILY: ["#FCE6EF", "#FFFBFD", "#C23468"],
};
// ArrowStyles.kt: name, price in coins, tail colour, head colour.
const STYLES = [["Ink", 0, "#1D2A4D", "#1D2A4D"], ["Bamboo", 250, "#174E31", "#288855"],
  ["Sakura", 400, "#6B1D45", "#D93F87"], ["Amber", 550, "#5A3409", "#D97706"],
  ["Amethyst", 750, "#3E2478", "#7C3AED"], ["Moonlight", 1000, "#1E3A5F", "#2563EB"]];

const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
  garden: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20.5h7M10 17h4"/>',
  shop: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8"/>',
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.6"/><path d="M12 2.6v2.8M12 18.6v2.8M2.6 12h2.8M18.6 12h2.8M5.4 5.4l2 2M16.6 16.6l2 2M5.4 18.6l2-2M16.6 7.4l2-2"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  restart: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
  grid: '<path d="M9 4v16M15 4v16M4 9h16M4 15h16"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  flame: '<path fill="currentColor" stroke="none" d="M12 2.5c.5 3-1.5 4.5-3 6.5-1.4 1.9-2 3.4-2 5.2a5 5 0 0 0 10 .3c0-2.2-1.2-3.8-2.3-5-.3 1.6-1 2.6-2.2 3.1.6-3.3-.1-6.4-.5-10.1z"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6z"/>',
  chest: '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M3.5 13h17M5 9a7 3.5 0 0 1 14 0M12 11.5v3.5"/>',
  coin: '<circle cx="12" cy="12" r="9" fill="#FFC94D" stroke="#9A6A00"/><circle cx="12" cy="12" r="5.3" stroke="#9A6A00"/>',
  heart: '<path fill="currentColor" stroke="none" d="M12 20.5s-7.5-4.6-9.2-9.3C1.7 8 3.7 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.9 1.3-1.8 2.8-2.9 4.8-2.9 3.5 0 5.5 3.5 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/>',
  star: '<path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>',
  speaker: '<path d="M4 9.5h4L13 5v14l-5-4.5H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  music: '<path d="M9 18V5.5l11-2.5V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  voice: '<path d="M4 5.5h16v10h-9l-5 4v-4H4z"/><path d="M8.5 9h7M8.5 12h4"/>',
  vibrate: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8v8M19.5 8v8"/>',
  text: '<path d="M4 19 9 5l5 14M5.8 14h6.4M15 19l3-8 3 8M15.9 16.5h4.2"/>',
  motion: '<path d="M4 12h3l2-5 4 10 2-5h5"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5.5v13l10-6.5z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrows: '<path d="M7 17 17 7M9 7h8v8"/>',
  ad: '<rect x="3" y="5" width="18" height="14" rx="3"/><path fill="currentColor" stroke="none" d="m10 9 5 3-5 3z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
};
function ic(name, size = 24, color = "currentColor", sw = 2) {
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" ` +
    `stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="color:${color}">${ICON[name]}</svg>`;
}

// A five-petal bloom, drawn where an arrow escaped.
function flower(cx, cy, r, fill = P.petal, core = P.petalGold, op = 1) {
  let s = `<g opacity="${op}">`;
  for (let i = 0; i < 5; i++) {
    s += `<ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.36}" ry="${r * 0.55}" fill="${fill}" ` +
      `transform="rotate(${i * 72} ${cx} ${cy})"/>`;
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="${core}"/></g>`;
}

// Board: cols x rows grid; arrows are axis-aligned polylines through cell centres, head at the last point.
// Arrow states: n (normal), press (lifted, accent), hint (pulse), blocked (bump, red), gone (escaped: a bloom).
function cellsOf(p) {
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [c1, r1] = p[i], [c2, r2] = p[i + 1];
    const n = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
    for (let j = 0; j <= n; j++) out.push((c1 + Math.sign(c2 - c1) * j) + "," + (r1 + Math.sign(r2 - r1) * j));
  }
  return out;
}
function board(o) {
  const k = o.cell || 40, W = o.cols * k, H = o.rows * k, m = k * 0.5;
  const ink = o.ink || P.ink, head = o.head || ink, acc = o.acc || "#2563EB";
  const occ = new Set();
  o.arrows.forEach((a) => { if (a.s !== "gone") cellsOf(a.p).forEach((x) => occ.add(x)); });
  const blooms = new Set(o.arrows.filter((a) => a.s === "gone").map((a) => a.p[a.p.length - 1].join(",")));
  let s = `<svg class="board" viewBox="${-m} ${-m} ${W + 2 * m} ${H + 2 * m}" width="${o.w || W + 2 * m}">`;
  if (o.lines !== false) {
    for (let c = 0; c <= o.cols; c++) s += `<line x1="${c * k}" y1="0" x2="${c * k}" y2="${H}" stroke="${P.grid}" stroke-width="${k * 0.03}"/>`;
    for (let r = 0; r <= o.rows; r++) s += `<line x1="0" y1="${r * k}" x2="${W}" y2="${r * k}" stroke="${P.grid}" stroke-width="${k * 0.03}"/>`;
  }
  for (let c = 0; c < o.cols; c++) for (let r = 0; r < o.rows; r++) {
    const key = c + "," + r;
    if (!occ.has(key) && !blooms.has(key)) s += `<circle cx="${(c + 0.5) * k}" cy="${(r + 0.5) * k}" r="${k * 0.055}" fill="${P.dot}"/>`;
  }
  blooms.forEach((key) => { const [c, r] = key.split(",").map(Number); s += flower((c + 0.5) * k, (r + 0.5) * k, k * 0.34); });
  const ctr = ([c, r]) => [(c + 0.5) * k, (r + 0.5) * k];
  o.arrows.filter((a) => a.s !== "gone").forEach((a) => {
    const pts = a.p.map(ctr), [x2, y2] = pts[pts.length - 1], [x1, y1] = pts[pts.length - 2];
    const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
    const col = a.s === "press" || a.s === "hint" ? acc : a.s === "blocked" ? P.err : ink;
    const hcol = a.s === "press" || a.s === "hint" ? acc : a.s === "blocked" ? P.err : head;
    const off = a.s === "blocked" ? `transform="translate(${-dx * k * 0.08} ${-dy * k * 0.08})"` : "";
    const line = pts.map((q, i) => (i === pts.length - 1 ? [q[0] + dx * k * 0.05, q[1] + dy * k * 0.05] : q).join(",")).join(" ");
    if (a.s === "press") {
      // Neutral sightline: shows the path to the edge; it does not say free or blocked.
      const ex = dx > 0 ? W : dx < 0 ? 0 : x2, ey = dy > 0 ? H : dy < 0 ? 0 : y2;
      s += `<line x1="${x2}" y1="${y2}" x2="${ex + dx * m * 0.6}" y2="${ey + dy * m * 0.6}" stroke="${acc}" stroke-width="${k * 0.07}" stroke-dasharray="${k * 0.12} ${k * 0.14}" opacity=".75"/>`;
      s += `<polyline points="${line}" fill="none" stroke="${acc}" stroke-width="${k * 0.42}" opacity=".14" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    if (a.s === "hint") {
      s += `<circle cx="${x2}" cy="${y2}" r="${k * 0.42}" fill="none" stroke="${acc}" stroke-width="${k * 0.06}" opacity=".55"/>`;
      s += `<circle cx="${x2}" cy="${y2}" r="${k * 0.62}" fill="none" stroke="${acc}" stroke-width="${k * 0.04}" opacity=".25"/>`;
    }
    s += `<g ${off}><polyline points="${line}" fill="none" stroke="${col}" stroke-width="${k * 0.11}" stroke-linejoin="miter"/>`;
    const tx = x2 + dx * k * 0.4, ty = y2 + dy * k * 0.4, bx = x2 + dx * k * 0.02, by = y2 + dy * k * 0.02, h = k * 0.19;
    s += `<polygon points="${tx},${ty} ${bx - dy * h},${by + dx * h} ${bx + dy * h},${by - dx * h}" fill="${hcol}"/></g>`;
    if (a.s === "blocked") {
      for (const d of [-1, 1]) s += `<path d="M${x2 + dx * k * 0.62 + dy * d * k * 0.2} ${y2 + dy * k * 0.62 + dx * d * k * 0.2} l${dx * k * 0.16} ${dy * k * 0.16}" stroke="${P.err}" stroke-width="${k * 0.05}" stroke-linecap="round"/>`;
    }
  });
  if (o.tap) { const [x, y] = ctr(o.tap); s += `<circle cx="${x}" cy="${y}" r="${k * 0.36}" fill="${acc}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${k * 0.56}" fill="none" stroke="${acc}" stroke-width="${k * 0.04}" opacity=".45"/><circle cx="${x}" cy="${y}" r="${k * 0.13}" fill="${acc}"/>`; }
  return s + "</svg>";
}

// Big praise word art (English brand words, Nunito Black, white outline).
function wordArt(text, size = 54, c1 = "#FFB400", c2 = "#F0435A", id = "wa") {
  const w = Math.round(text.length * size * 0.56 + size * 0.5), h = Math.round(size * 1.35);
  return `<svg class="wa" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>` +
    `<text x="${w / 2}" y="${size * 1.02}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="${size}" ` +
    `fill="url(#${id})" stroke="#fff" stroke-width="${size * 0.16}" paint-order="stroke" stroke-linejoin="round" ` +
    `style="filter:drop-shadow(0 ${size * 0.06}px ${size * 0.1}px rgba(29,42,77,.25))">${text}</text></svg>`;
}

function stars(n, size = 22, of = 5) {
  let s = "";
  for (let i = 0; i < of; i++) s += ic("star", size, i < n ? P.gold : P.starEmpty);
  return `<span class="stars">${s}</span>`;
}
function hearts(n, size = 26, of = 3, broken = -1) {
  let s = "";
  for (let i = 0; i < of; i++) {
    s += i === broken
      ? `<span class="hb">${ic("heart", size, P.heart)}<i></i></span>`
      : ic("heart", size, i < n ? P.heart : P.heartEmpty);
  }
  return `<span class="hearts">${s}</span>`;
}
const ring = (pct, size = 64, acc = "#2563EB", label = "") => {
  const r = size / 2 - 5, c = 2 * Math.PI * r;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${P.border}" stroke-width="7"/>` +
    `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${acc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * pct} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` +
    `<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Inter" font-weight="800" font-size="${size * 0.24}" fill="${P.ink}">${label}</text></svg>`;
};

function statusBar(dark) {
  const c = dark ? "#fff" : P.ink;
  return `<div class="sb" style="color:${c}"><span>9:41</span><span class="sbi"><i></i><i></i><b></b></span></div>`;
}
function phone(inner, o = {}) {
  const [t, b, acc] = G[o.pal || "MEADOW"];
  return `<div class="ph" style="zoom:${o.zoom || 0.6}"><div class="scr" style="--t:${t};--b:${b};--acc:${acc}">` +
    `${statusBar(o.darkBar)}${inner}<div class="gest"></div></div></div>`;
}
function tablet(inner, o = {}) {
  const [t, b, acc] = G[o.pal || "MEADOW"];
  return `<div class="tab" style="zoom:${o.zoom || 0.5}"><div class="tscr" style="--t:${t};--b:${b};--acc:${acc}">${inner}</div></div>`;
}
function nav(active) {
  const items = [["home", "Home"], ["garden", "Gardens"], ["cal", "Calendar"], ["trophy", "Quests"], ["shop", "Shop"]];
  return `<div class="nav">${items.map(([i, l]) => `<div class="ni${l === active ? " on" : ""}"><span>${ic(i, 24)}</span>${l}</div>`).join("")}</div>`;
}
const pill = (icon, text, color) => `<span class="pill">${icon ? ic(icon, 20, color) : ""}${text}</span>`;
const btn = (text, kind = "", icon = "") => `<div class="btn ${kind}">${icon ? ic(icon, 22) : ""}${text}</div>`;
const bar = (pct, color = "var(--acc)") => `<div class="bar"><i style="width:${pct}%;background:${color}"></i></div>`;
const toggle = (on) => `<span class="tg${on ? " on" : ""}"><i></i></span>`;

const CSS = `
@font-face{font-family:Nunito;src:url(../assets/fonts/Nunito-var.woff2) format('woff2');font-weight:200 1000}
@font-face{font-family:Inter;src:url(../assets/fonts/Inter-var.woff2) format('woff2');font-weight:100 900}
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box}
html,body{margin:0;background:#fff}
body{font:400 12px/1.45 Inter,Arial,sans-serif;color:${P.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:297mm;height:210mm;padding:9mm 12mm 8mm;position:relative;overflow:hidden;page-break-after:always;background:${P.paper};--acc:#237A4B}
.kick{display:flex;justify-content:space-between;font:700 8.5px/1 Inter;letter-spacing:.09em;text-transform:uppercase;color:${P.text2}}
.kick b{color:var(--acc)}
h1{font:850 27px/1.08 Nunito;margin:7px 0 3px;letter-spacing:-.01em}
h2{font:850 16.5px/1.2 Nunito;margin:0 0 4px}
h3{font:750 12.5px/1.25 Inter;margin:0 0 3px}
p{margin:0 0 5px}
.lede{font-size:13px;color:${P.text2};margin:0 0 9px;max-width:1000px}
.small{font-size:10.2px;color:${P.text2}}
.acc{color:var(--acc)}
.cols{display:grid;gap:10px}
.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:repeat(3,1fr)}.c4{grid-template-columns:repeat(4,1fr)}
.box{background:#fff;border:1px solid ${P.border};border-radius:12px;padding:9px 11px;min-width:0}
.box.t{border-top:3px solid var(--acc)}
ul{margin:2px 0 0;padding-left:14px}li{margin:0 0 2px}
.tag{display:inline-block;font:700 8.5px/1 Inter;padding:3px 6px;border-radius:9px;background:${P.soft};color:${P.text2};margin-right:3px}
.tag.a{background:var(--acc);color:#fff}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;border:1px solid ${P.border}}
th{font:700 9.6px/1.2 Inter;text-transform:uppercase;letter-spacing:.05em;color:${P.text2};text-align:left;padding:6px 8px;background:${P.soft}}
td{padding:6px 9px;border-top:1px solid ${P.border};vertical-align:top;font-size:11.2px}
td b{font-weight:700}
.num{font:900 34px/1 Nunito;color:var(--acc)}
.tight td{font-size:10.4px;padding:4px 7px;line-height:1.3}.tight th{padding:5px 7px}
.foot{position:absolute;left:12mm;right:12mm;bottom:4.5mm;display:flex;justify-content:space-between;font-size:8px;color:${P.muted}}
/* flow chain */
.chain{display:flex;align-items:stretch;gap:0;margin:6px 0 9px}
.st{flex:1;background:#fff;border:1px solid ${P.border};border-radius:10px;padding:8px 9px;position:relative;min-width:0}
.st .n{font:800 10px/1 Inter;color:#fff;background:var(--acc);border-radius:8px;padding:2px 5px;display:inline-block;margin-bottom:3px}
.st h4{font:750 12.5px/1.2 Inter;margin:0 0 2px}
.st p{font-size:11px;line-height:1.35;color:${P.text2};margin:0}
.st .hk{display:block;margin-top:4px;font:700 10px/1.25 Inter;color:var(--acc)}
.ar{flex:0 0 14px;display:flex;align-items:center;justify-content:center;color:var(--acc);font:900 13px Inter}
.flow{margin-bottom:18px}
.fh{display:flex;align-items:baseline;gap:8px}.fh .g{font-size:12px;color:${P.text2}}
.trip{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:8px}
.trip .box{padding:8px 11px}.trip h3{font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--acc)}
.trip li,.trip p{font-size:11px}
/* screens */
.screens{display:flex;gap:14px;align-items:flex-start;justify-content:space-between}
.scol{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}
.cap{margin-top:7px;width:100%}.cap h3{text-align:left}.cap li{font-size:10.6px}
.ph{width:380px;height:820px;border-radius:54px;background:#151B2C;padding:10px;box-shadow:0 22px 48px rgba(29,42,77,.28);flex:none}
.scr{width:360px;height:800px;border-radius:45px;overflow:hidden;position:relative;background:linear-gradient(180deg,var(--t),var(--b) 55%);font:400 16px/1.35 Inter,Roboto,sans-serif;color:${P.ink}}
.tab{width:1300px;height:820px;border-radius:44px;background:#151B2C;padding:10px;box-shadow:0 22px 48px rgba(29,42,77,.28);flex:none}
.tscr{width:1280px;height:800px;border-radius:36px;overflow:hidden;position:relative;background:linear-gradient(180deg,var(--t),var(--b) 60%);font:400 16px/1.35 Inter,sans-serif;color:${P.ink}}
.sb{height:36px;display:flex;align-items:center;justify-content:space-between;padding:4px 28px 0;font:600 14px Inter}
.sbi{display:flex;gap:6px;align-items:center}.sbi i{width:14px;height:11px;border-radius:2px;background:currentColor;opacity:.85}.sbi b{width:22px;height:11px;border-radius:3px;border:2px solid currentColor}
.gest{position:absolute;bottom:8px;left:50%;width:124px;height:5px;margin-left:-62px;border-radius:3px;background:${P.ink};opacity:.8}
.pad{padding:8px 20px 0}
.row{display:flex;align-items:center;gap:10px}.sp{justify-content:space-between}
.pill{white-space:nowrap;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px 0 10px;border-radius:20px;background:#fff;border:1px solid ${P.border};font:700 15px Inter;box-shadow:0 1px 3px rgba(29,42,77,.06)}
.ibtn{width:48px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;color:var(--acc)}
.card{background:#fff;border:1px solid ${P.border};border-radius:24px;padding:16px;box-shadow:0 2px 10px rgba(29,42,77,.05)}
.k2{font:800 12px/1 Inter;letter-spacing:.09em;text-transform:uppercase;color:var(--acc)}
.t1{font:850 28px/1.1 Nunito}.t2{font:800 20px/1.2 Nunito}.t3{font:700 16px/1.25 Inter}.sub{font-size:14px;color:${P.text2}}
.btn{height:56px;border-radius:28px;background:var(--acc);color:#fff;font:800 18px Inter;display:flex;align-items:center;justify-content:center;gap:8px}
.btn.s{background:${P.soft};color:${P.ink};height:48px;font-size:16px}
.btn.g{background:transparent;color:${P.text2};height:48px;font-size:16px}
.btn.o{background:#fff;color:var(--acc);border:2px solid var(--acc);height:48px;font-size:16px}
.bar{height:10px;border-radius:5px;background:${P.border};overflow:hidden}.bar i{display:block;height:100%;border-radius:5px}
.chipp{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:20px;background:#fff;border:1px solid ${P.border};font:800 16px Inter}
.nav{position:absolute;left:0;right:0;bottom:0;height:96px;padding:8px 6px 26px;background:#fff;border-top:1px solid ${P.border};display:flex;justify-content:space-around}
.ni{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 12.5px Inter;color:${P.text2};width:68px}
.ni span{width:60px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center}
.ni.on{color:var(--acc)}.ni.on span{background:color-mix(in srgb,var(--acc) 14%,#fff)}
.dock{position:absolute;left:0;right:0;bottom:30px;display:flex;justify-content:center;gap:40px}
.db{display:flex;flex-direction:column;align-items:center;gap:6px;font:600 14px Inter;color:${P.text2};position:relative}
.db span{width:64px;height:64px;border-radius:32px;background:#fff;box-shadow:0 3px 10px rgba(29,42,77,.12);display:flex;align-items:center;justify-content:center;color:var(--acc)}
.db.on span{background:var(--acc);color:#fff}
.db em{position:absolute;top:-6px;right:-6px;min-width:26px;height:26px;border-radius:13px;background:var(--acc);color:#fff;font:800 13px/26px Inter;text-align:center;font-style:normal;border:2px solid #fff}
.db.glow span{box-shadow:0 0 0 8px color-mix(in srgb,var(--acc) 18%,transparent),0 0 0 16px color-mix(in srgb,var(--acc) 8%,transparent)}
.scrim{position:absolute;inset:0;background:rgba(29,42,77,.55)}
.sheet{position:absolute;left:18px;right:18px;background:#fff;border-radius:30px;padding:18px 20px 16px;text-align:center;box-shadow:0 20px 50px rgba(29,42,77,.3)}
.stars{display:inline-flex;gap:3px}.hearts{display:inline-flex;gap:4px;align-items:center}
.hb{position:relative;display:inline-flex}.hb i{position:absolute;left:46%;top:8%;width:3px;height:80%;background:#fff;transform:rotate(14deg)}
.tg{width:52px;height:32px;border-radius:16px;background:${P.border};position:relative;display:inline-block;flex:none}
.tg i{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.tg.on{background:var(--acc)}.tg.on i{left:24px}
.srow{display:flex;align-items:center;gap:14px;height:56px;padding:0 4px;border-bottom:1px solid ${P.border};font:500 16px Inter}
.srow .ic{color:${P.text2}}.srow .l{flex:1}
.new{font:800 10px/1 Inter;color:#fff;background:${P.heart};border-radius:8px;padding:3px 6px;margin-left:6px;vertical-align:2px}
.seg{display:flex;background:${P.soft};border-radius:24px;padding:4px;height:48px}.seg div{flex:1;border-radius:20px;display:flex;align-items:center;justify-content:center;font:700 15px Inter;color:${P.text2}}.seg .on{background:#fff;color:${P.ink};box-shadow:0 1px 4px rgba(29,42,77,.12)}
.tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.tile{height:52px;border-radius:14px;border:1.5px solid ${P.border};background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 15px Inter}
.tile .stars{gap:0}.tile .stars .ic{width:9px;height:9px}
.tile.cur{background:var(--acc);color:#fff;border-color:var(--acc)}.tile.lk{color:${P.dot};background:transparent}
.wa{display:block;overflow:visible}
.notif{background:#fff;border-radius:22px;padding:12px 16px;box-shadow:0 4px 14px rgba(29,42,77,.12);display:flex;gap:12px;align-items:flex-start;font-size:14px}
.notif .ai{width:36px;height:36px;border-radius:10px;background:#237A4B;flex:none;display:flex;align-items:center;justify-content:center}
`;

module.exports = { P, G, STYLES, ic, flower, board, wordArt, stars, hearts, ring, phone, tablet, nav, pill, btn, bar, toggle, CSS };
