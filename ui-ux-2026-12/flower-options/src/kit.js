// Arrow Bloom design system v2. Default: direction A "Closest to the screenshots", chosen by Ajay on 6 Dec 2026
// (evening: "We will go with A only"). B ("Bloom identity") and C ("Every age") stay as setDir("B" | "C") (Claude).
// Colours are the app's own (ui/theme/Color.kt on feat/v1.1-engagement-upgrade); every garden derives its accent hairline,
// dot, rim and celebration colours from its palette with theme(). Phone screens are authored at 1 CSS px = 1 dp
// (360 x 800 dp) and scaled with CSS zoom, so sizes in the mock-ups are real Android sizes.

const P = {
  paper: "#F6F8FC", card: "#FFFFFF", soft: "#EEF1F7", border: "#E3E7F0", ink: "#1D2A4D", text2: "#5E6A86",
  muted: "#8E98AE", dot: "#C0C7D6", grid: "#E2E6EF", err: "#E5484D", heart: "#F0435A", heartEmpty: "#D5DAE4",
  gold: "#FFB400", goldText: "#9A6A00", starEmpty: "#DDE2EC", petal: "#FF8FB1", petalGold: "#FFC94D",
  stem: "#8CC7A1", leaf: "#5DAF80",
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

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mix = (a, t, b = "#FFFFFF") => "#" + rgb(a).map((v, i) => Math.round(v * t + rgb(b)[i] * (1 - t))
  .toString(16).padStart(2, "0")).join("").toUpperCase();
const f = (v) => Math.round(v * 100) / 100;
let UID = 0;
const uid = (p) => p + (++UID);

// Everything a screen needs from its garden: hairline, dot, word-art rim, celebration gradient.
function theme(pal) {
  const [t, b, acc] = G[pal || "MEADOW"];
  return { t, b, acc, line: mix(acc, 0.16), dot: mix(acc, 0.22, "#DCE1EA"), rim: mix(acc, 0.72, "#0B1640"),
    celTop: mix(acc, 0.9), deep: mix(acc, 0.8, "#0B1640"), celRim: mix(acc, 0.55, "#0B1640"), rgbs: rgb(acc).join(",") };
}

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

// A flat five-petal bloom for small places (calendar, legends). The board uses bloom() below.
function flower(cx, cy, r, fill = P.petal, core = P.petalGold, op = 1) {
  let s = `<g opacity="${op}">`;
  for (let i = 0; i < 5; i++) {
    s += `<ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.36}" ry="${r * 0.55}" fill="${fill}" ` +
      `transform="rotate(${i * 72} ${cx} ${cy})"/>`;
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="${core}"/></g>`;
}
const miniFlower = (s, petal = P.petal, core = P.petalGold) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="flex:none;display:block">` +
  [0, 1, 2, 3, 4].map((i) => `<ellipse cx="12" cy="6.7" rx="3.9" ry="5.5" fill="${petal}" transform="rotate(${i * 72} 12 12)"/>`).join("") +
  `<circle cx="12" cy="12" r="3.3" fill="${core}"/></svg>`;
const arrowGlyph = (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="flex:none;display:block">` +
  `<path d="M5 20V10.5a2 2 0 0 1 2-2h6.5" fill="none" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/>` +
  `<path d="M20.5 8.5 13.5 3.9v9.2z" fill="${col}" stroke="${col}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const petal = (x, y, h, rot, col, op = 1) => `<path d="M0 ${f(h)}C${f(-h * 0.95)} ${f(h * 0.15)} ${f(-h * 0.7)} ${f(-h)} 0 ${f(-h)}C${f(h * 0.7)} ${f(-h)} ${f(h * 0.95)} ${f(h * 0.15)} 0 ${f(h)}Z" fill="${col}" opacity="${op}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
function decoFlower(x, y, r, rot, pc, cc, op = 1) {
  let s = `<g opacity="${op}" transform="rotate(${rot} ${x} ${y})">`;
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${x}" cy="${f(y - r * 0.5)}" rx="${f(r * 0.37)}" ry="${f(r * 0.54)}" fill="${pc}" transform="rotate(${i * 72} ${x} ${y})"/>`;
  return s + `<circle cx="${x}" cy="${y}" r="${f(r * 0.3)}" fill="${cc}"/></g>`;
}

// Board geometry: arrows are axis-aligned polylines through cell centres; the head is the last point.
function cellsOf(p) {
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [c1, r1] = p[i], [c2, r2] = p[i + 1];
    const n = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
    for (let j = 0; j <= n; j++) out.push((c1 + Math.sign(c2 - c1) * j) + "," + (r1 + Math.sign(r2 - r1) * j));
  }
  return out;
}
// Polyline with rounded bends (radius rad, capped at half of each segment).
function roundPath(pts, rad) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by), r = Math.min(rad, l1 / 2, l2 / 2);
    d += ` L${f(bx - (bx - ax) / l1 * r)} ${f(by - (by - ay) / l1 * r)} Q${f(bx)} ${f(by)} ${f(bx + (cx - bx) / l2 * r)} ${f(by + (cy - by) / l2 * r)}`;
  }
  const z = pts[pts.length - 1];
  return d + ` L${f(z[0])} ${f(z[1])}`;
}
// The signature bloom: five gradient petals, a gold core with a glint, a soft rose shadow.
function bloom(cx, cy, r, rot, id) {
  let p = "";
  for (let i = 0; i < 5; i++) p += `<ellipse cx="${f(cx)}" cy="${f(cy - r * 0.5)}" rx="${f(r * 0.37)}" ry="${f(r * 0.54)}" transform="rotate(${i * 72 + rot} ${f(cx)} ${f(cy)})"/>`;
  return `<g filter="url(#${id}fs)"><g fill="url(#${id}pg)" stroke="#EC6A96" stroke-opacity=".5" stroke-width="${f(r * 0.05)}">${p}</g>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.3)}" fill="url(#${id}cg)" stroke="#E6A000" stroke-width="${f(r * 0.05)}"/>` +
    `<circle cx="${f(cx - r * 0.09)}" cy="${f(cy - r * 0.1)}" r="${f(r * 0.09)}" fill="#fff" opacity=".75"/></g>`;
}
function arrowShape(pts, tip, dx, dy, k, col, headCol) {
  const g = GEO[DIR], sw = Math.min(k * g.sw, g.maxSw || Infinity);
  const [hx, hy] = pts[pts.length - 1], hw = g.hwPerSw ? sw * g.hwPerSw : k * g.hw, bx = hx - dx * k * 0.03, by = hy - dy * k * 0.03;
  let line = pts;
  if (g.tail && pts.length > 1) { // today's line runs past the centre of its tail cell
    const [x0, y0] = pts[0], [x1, y1] = pts[1], l = Math.hypot(x1 - x0, y1 - y0) || 1;
    line = [[x0 - (x1 - x0) / l * k * g.tail, y0 - (y1 - y0) / l * k * g.tail], ...pts.slice(1)];
  }
  return `<path d="${roundPath(line, k * g.bend)}" fill="none" stroke="${col}" stroke-width="${f(sw)}" stroke-linecap="${g.cap || "round"}" stroke-linejoin="${g.join || "round"}"/>` +
    `<path d="M${f(tip[0])} ${f(tip[1])}L${f(bx - dy * hw)} ${f(by + dx * hw)}L${f(bx + dy * hw)} ${f(by - dx * hw)}Z" fill="${headCol}" stroke="${headCol}" stroke-width="${f(k * 0.05)}" stroke-linejoin="round"/>`;
}

// Board: round-capped ink lines, garden-tinted dots on empty cells, a bloom where each arrow escaped.
// o: cols, rows, cell (dp), arrows [{p, s}], tap [c,r], acc, ink, head, w (display width), pad | px/py,
//    lines (grid on, as the # button), dots (default on), stems (cleared board: a stem along each escaped path),
//    ground [top, bottom] (a tinted panel), bloomR (bloom radius in cells).
// States: n, press (accent, lifted, dashed path to the edge), hint (accent glow + rings), blocked (red, bumped back,
// dashed trace to the blocker), gone (escaped: a bloom at its head).
function board(o) {
  const k = o.cell || 40, px = o.px ?? o.pad ?? k * 0.5, py = o.py ?? o.pad ?? k * 0.5;
  const W = o.cols * k + 2 * px, H = o.rows * k + 2 * py, id = uid("bd");
  const acc = o.acc || "#2563EB", ink = o.ink || P.ink, headC = o.head || ink, dot = o.dot || GEO[DIR].dot || mix(acc, 0.22, "#DCE1EA");
  const C = (q) => [px + (q[0] + 0.5) * k, py + (q[1] + 0.5) * k];
  const live = o.arrows.filter((a) => a.s !== "gone"), gone = o.arrows.filter((a) => a.s === "gone");
  const occ = new Map();
  live.forEach((a, i) => cellsOf(a.p).forEach((x) => occ.set(x, i)));
  const bloomAt = new Set(gone.map((a) => a.p[a.p.length - 1].join(",")));
  const dirOf = (a) => { const n = a.p.length, h = a.p[n - 1], q = a.p[n - 2]; return [Math.sign(h[0] - q[0]), Math.sign(h[1] - q[1])]; };
  const inside = (c, r) => c >= 0 && r >= 0 && c < o.cols && r < o.rows;
  const hitOf = (a, i) => {
    const [dx, dy] = dirOf(a); let [c, r] = a.p[a.p.length - 1]; const path = [];
    for (c += dx, r += dy; inside(c, r); c += dx, r += dy) {
      const key = c + "," + r;
      if (occ.has(key) && occ.get(key) !== i) return { hit: [c, r], path };
      path.push(key);
    }
    return { hit: null, path };
  };
  const quiet = new Set();
  live.forEach((a, i) => { if (a.s === "press" || a.s === "blocked") hitOf(a, i).path.forEach((x) => quiet.add(x)); });
  let s = `<defs><radialGradient id="${id}pg" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#FF6E9D"/><stop offset=".6" stop-color="#FF97B8"/><stop offset="1" stop-color="#FFC6D8"/></radialGradient>` +
    `<radialGradient id="${id}cg" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#FFE899"/><stop offset="1" stop-color="#FFB21F"/></radialGradient>` +
    `<filter id="${id}fs" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="${f(k * 0.03)}" stdDeviation="${f(k * 0.035)}" flood-color="#A3204A" flood-opacity=".25"/></filter>` +
    `<filter id="${id}lift" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="${f(k * 0.08)}" stdDeviation="${f(k * 0.08)}" flood-color="${acc}" flood-opacity=".4"/></filter>` +
    (o.ground ? `<linearGradient id="${id}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.ground[0]}"/><stop offset="1" stop-color="${o.ground[1]}"/></linearGradient>` : "") + "</defs>";
  if (o.ground) s += `<rect width="${W}" height="${H}" rx="${o.groundR || 16}" fill="url(#${id}gr)"/>`;
  if (o.lines === true) {
    for (let c = 0; c < o.cols; c++) for (let r = 0; r < o.rows; r++) s += `<rect x="${f(px + c * k)}" y="${f(py + r * k)}" width="${k}" height="${k}" fill="none" stroke="${P.grid}" stroke-width="1"/>`;
  }
  if (o.dots !== false) {
    for (let c = 0; c < o.cols; c++) for (let r = 0; r < o.rows; r++) {
      const key = c + "," + r;
      if (occ.has(key) || bloomAt.has(key) || quiet.has(key)) continue;
      const [x, y] = C([c, r]);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.min(k * 0.062, 3))}" fill="${dot}"/>`;
    }
  }
  if (o.stems) {
    gone.forEach((a, n) => {
      const pts = a.p.map(C);
      s += `<path d="${roundPath(pts, k * 0.26)}" fill="none" stroke="${P.stem}" stroke-width="${f(k * 0.13)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      let best = 0;
      for (let i = 1; i < pts.length - 1; i++) {
        if (Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) > Math.hypot(pts[best + 1][0] - pts[best][0], pts[best + 1][1] - pts[best][1])) best = i;
      }
      const [ax, ay] = pts[best], [bx, by] = pts[best + 1], len = Math.hypot(bx - ax, by - ay);
      if (len < k * 1.5) return;
      const sx = (bx - ax) / len, sy = (by - ay) / len, side = n % 2 ? 1 : -1;
      const mx = ax + (bx - ax) * 0.45, my = ay + (by - ay) * 0.45;
      const ang = Math.atan2(sy * 0.7 + sx * side, sx * 0.7 - sy * side) * 180 / Math.PI, L = k * 0.46;
      s += `<path d="M0 0C${f(L * 0.3)} ${f(-L * 0.36)} ${f(L * 0.78)} ${f(-L * 0.3)} ${f(L)} 0C${f(L * 0.78)} ${f(L * 0.3)} ${f(L * 0.3)} ${f(L * 0.36)} 0 0Z" fill="${P.leaf}" transform="translate(${f(mx)} ${f(my)}) rotate(${f(ang)})"/>`;
    });
  }
  gone.forEach((a) => { const h = a.p[a.p.length - 1], [x, y] = C(h); s += bloom(x, y, k * (o.bloomR || GEO[DIR].bloomR), (h[0] * 29 + h[1] * 47) % 72, id); });
  live.forEach((a, i) => {
    const pts = a.p.map(C), [dx, dy] = dirOf(a), [hx, hy] = pts[pts.length - 1];
    const tip = [hx + dx * k * 0.4, hy + dy * k * 0.4];
    if (a.s === "press") {
      s += `<path d="${roundPath(pts.concat([tip]), k * 0.26)}" fill="none" stroke="${acc}" stroke-opacity=".13" stroke-width="${f(k * 0.5)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const ex = dx > 0 ? px + o.cols * k : dx < 0 ? px : hx, ey = dy > 0 ? py + o.rows * k : dy < 0 ? py : hy;
      const dash = GEO[DIR].dotted ? `0.1 ${f(k * 0.21)}` : `${f(k * 0.13)} ${f(k * 0.13)}`;
      s += `<path d="M${f(tip[0] + dx * k * 0.18)} ${f(tip[1] + dy * k * 0.18)}L${f(ex)} ${f(ey)}" stroke="${acc}" stroke-width="${f(k * 0.075)}" stroke-linecap="round" stroke-dasharray="${dash}" opacity=".8"/>`;
      const cx2 = ex + dx * k * 0.36, cy2 = ey + dy * k * 0.36, bx = cx2 - dx * k * 0.17, by = cy2 - dy * k * 0.17;
      s += `<path d="M${f(bx - dy * k * 0.2)} ${f(by + dx * k * 0.2)}L${f(cx2)} ${f(cy2)}L${f(bx + dy * k * 0.2)} ${f(by - dx * k * 0.2)}" fill="none" stroke="${acc}" stroke-width="${f(k * 0.085)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (a.s === "hint") {
      s += `<path d="${roundPath(pts.concat([tip]), k * 0.26)}" fill="none" stroke="${acc}" stroke-opacity=".17" stroke-width="${f(k * 0.6)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const rx = hx + dx * k * 0.1, ry = hy + dy * k * 0.1;
      s += `<circle cx="${f(rx)}" cy="${f(ry)}" r="${f(k * 0.52)}" fill="none" stroke="${acc}" stroke-width="${f(k * 0.05)}" opacity=".45"/>` +
        `<circle cx="${f(rx)}" cy="${f(ry)}" r="${f(k * 0.66)}" fill="none" stroke="${acc}" stroke-width="${f(k * 0.035)}" opacity=".22"/>`;
    }
    const col = a.s === "press" || a.s === "hint" ? acc : a.s === "blocked" ? P.err : ink;
    const hcol = a.s === "press" || a.s === "hint" ? acc : a.s === "blocked" ? P.err : headC;
    const off = a.s === "blocked" ? ` transform="translate(${f(-dx * k * 0.1)} ${f(-dy * k * 0.1)})"` : "";
    const filt = a.s === "press" ? ` filter="url(#${id}lift)"` : "";
    s += `<g${off}${filt}>${arrowShape(pts, tip, dx, dy, k, col, hcol)}</g>`;
    if (a.s === "blocked") {
      const { hit } = hitOf(a, i);
      if (hit) {
        const [cx0, cy0] = C(hit), ix = cx0 - dx * k * 0.16, iy = cy0 - dy * k * 0.16;
        s += `<path d="M${f(tip[0] - dx * k * 0.02)} ${f(tip[1] - dy * k * 0.02)}L${f(ix - dx * k * 0.34)} ${f(iy - dy * k * 0.34)}" stroke="${P.err}" stroke-width="${f(k * 0.06)}" stroke-linecap="round" stroke-dasharray="${f(k * 0.09)} ${f(k * 0.11)}" opacity=".45"/>`;
        [-105, -52, 52, 105].forEach((deg) => {
          const t = deg * Math.PI / 180, ux = -dx * Math.cos(t) + dy * Math.sin(t), uy = -dx * Math.sin(t) - dy * Math.cos(t);
          s += `<path d="M${f(ix + ux * k * 0.1)} ${f(iy + uy * k * 0.1)}L${f(ix + ux * k * 0.27)} ${f(iy + uy * k * 0.27)}" stroke="${P.err}" stroke-width="${f(k * 0.065)}" stroke-linecap="round"/>`;
        });
        s += `<circle cx="${f(ix)}" cy="${f(iy)}" r="${f(k * 0.06)}" fill="${P.err}"/>`;
      }
    }
  });
  if (o.tap) {
    const [x, y] = C(o.tap);
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(k * 0.6)}" fill="none" stroke="${acc}" stroke-width="${f(k * 0.04)}" opacity=".35"/>` +
      `<circle cx="${f(x)}" cy="${f(y)}" r="${f(k * 0.38)}" fill="${acc}" opacity=".16"/>` +
      `<circle cx="${f(x)}" cy="${f(y)}" r="${f(k * 0.12)}" fill="#fff" stroke="${acc}" stroke-width="${f(k * 0.05)}"/>`;
  }
  return `<svg class="board" width="${f(o.w || W)}" viewBox="0 0 ${f(W)} ${f(H)}" style="display:block;margin:0 auto;overflow:visible">${s}</svg>`;
}

// Praise word art: Nunito 900, gold-to-petal gradient (or c1 -> c2), white outline, a deep rim in the garden colour.
function wordArt(text, size = 54, c1, c2, id, rim = "#22346E") {
  const gid = uid(id || "wa");
  const w = Math.round(text.length * size * 0.58 + size * 0.7), h = Math.round(size * 1.45), x = w / 2, y = Math.round(size * 1.05);
  const stops = c1 ? `<stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2 || c1}"/>`
    : `<stop offset=".08" stop-color="#FFE98A"/><stop offset=".5" stop-color="#FFB81C"/><stop offset="1" stop-color="#FF5F8F"/>`;
  const t = (a) => `<text x="${f(x)}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="${size}" ${a}>${text}</text>`;
  return `<svg class="wa" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible;display:block"><defs>` +
    `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs>` +
    t(`transform="translate(0 ${f(size * 0.075)})" fill="${rim}" stroke="${rim}" stroke-width="${f(size * 0.24)}" stroke-linejoin="round"`) +
    t(`fill="url(#${gid})" stroke="#fff" stroke-width="${f(size * 0.15)}" stroke-linejoin="round" paint-order="stroke"`) + "</svg>";
}

const STAR = "m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z";
function stars(n, size = 22, of = 5) {
  let s = "";
  for (let i = 0; i < of; i++) s += ic("star", size, i < n ? P.gold : P.starEmpty);
  return `<span class="stars">${s}</span>`;
}
const starMini = (s, col) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-2px"><path d="${STAR}" fill="${col}"/></svg>`;
function starBig(s, on = true) {
  const id = uid("sg");
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;overflow:visible"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${on ? "#FFE766" : "#E9EDF5"}"/><stop offset="1" stop-color="${on ? "#FFAE00" : "#C9D0DE"}"/></linearGradient></defs>` +
    `<path d="${STAR}" fill="#0F2F86" opacity=".35" transform="translate(0 1.3)"/>` +
    `<path d="${STAR}" fill="url(#${id})" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M8.3 9.6 10.6 9.3 11.7 6.9" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
// Five stars on an arc, the middle one biggest: the celebration's star row.
const starArc = (n = 5, scale = 1) => `<span style="display:flex;align-items:flex-start">` + [[34, 16, -14], [42, 6, -7], [50, 0, 0], [42, 6, 7], [34, 16, 14]]
  .map(([sz, dy, rot], i) => `<span style="display:block;margin:0 1px;transform:translateY(${dy * scale}px) rotate(${rot}deg)">${starBig(sz * scale, i < n)}</span>`).join("") + "</span>";

const HEART = "M12 20.5s-7.5-4.6-9.2-9.3C1.7 8 3.7 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.9 1.3-1.8 2.8-2.9 4.8-2.9 3.5 0 5.5 3.5 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3z";
const heartOne = (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;overflow:visible">` +
  `<path d="${HEART}" fill="${on ? P.heart : P.heartEmpty}"/>` +
  (on ? `<ellipse cx="7.4" cy="8.4" rx="2.2" ry="1.4" fill="#fff" opacity=".5" transform="rotate(-38 7.4 8.4)"/>` : "") + "</svg>";
function heartBroken(s) {
  const id = uid("hb");
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;overflow:visible"><defs>` +
    `<clipPath id="${id}L"><path d="M-2 -2H12.6L10.7 8.4 13.3 11.8 10.9 15.4 12 26H-2z"/></clipPath>` +
    `<clipPath id="${id}R"><path d="M12.6 -2H26V26H12L10.9 15.4 13.3 11.8 10.7 8.4z"/></clipPath></defs>` +
    `<path d="${HEART}" fill="${P.heartEmpty}"/>` +
    `<g transform="translate(-2.4 1.4) rotate(-16 11 20)"><path d="${HEART}" fill="${P.heart}" clip-path="url(#${id}L)"/></g>` +
    `<g transform="translate(2.4 1.4) rotate(16 13 20)"><path d="${HEART}" fill="${P.heart}" clip-path="url(#${id}R)"/></g>` +
    `<path d="M2.6 3.2 1 1M21.4 3.2 23 1M12 1.6V-1" stroke="${P.heart}" stroke-width="1.7" stroke-linecap="round"/></svg>`;
}
// Hearts row: n full of `of`; `broken` is the index of a heart breaking right now (-1 for none).
function hearts(n, size = 26, of = 3, broken = -1) {
  let s = "";
  for (let i = 0; i < of; i++) s += i === broken ? heartBroken(size) : heartOne(size, i < n);
  return `<span class="hrow">${s}</span>`;
}
function chest(s) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="flex:none;display:block">` +
    `<path d="M3.5 11h17v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" fill="#FFC94D" stroke="#7A4E00" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M3.5 11V9.6C3.5 6.6 7.3 4.5 12 4.5s8.5 2.1 8.5 5.1V11z" fill="#FFB400" stroke="#7A4E00" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<rect x="10" y="9.2" width="4" height="5" rx="1.2" fill="#fff" stroke="#7A4E00" stroke-width="1.3"/></svg>`;
}
const ring = (pct, size = 64, acc = "#2563EB", label = "") => {
  const r = size / 2 - 5, c = 2 * Math.PI * r;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${P.border}" stroke-width="7"/>` +
    `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${acc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * pct} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` +
    `<text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Nunito" font-weight="900" font-size="${size * 0.24}" fill="${P.ink}">${label}</text></svg>`;
};

// Celebration ground: soft white rays and a glow around (cx, cy), petals and two white blooms drifting.
function burst(cx = 180, cy = 380) {
  const id = uid("bu");
  let s = `<svg class="lay" width="360" height="800" viewBox="0 0 360 800" style="z-index:1"><defs><radialGradient id="${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".55" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  for (let i = 0; i < 12; i++) s += `<ellipse cx="${cx}" cy="${f(cy - 260)}" rx="${i % 2 ? 40 : 54}" ry="260" fill="#fff" opacity="${i % 2 ? 0.04 : 0.065}" transform="rotate(${i * 30 + 15} ${cx} ${f(cy)})"/>`;
  s += `<circle cx="${cx}" cy="${f(cy)}" r="200" fill="url(#${id})"/>`;
  [[34, 60, 7, -28, "#FF8FB1"], [70, 132, 5, 42, "#FFC94D"], [22, 176, 6, 12, "#FFFFFF"], [48, 226, 8, -60, "#FFC2D4"],
    [326, 58, 6, 30, "#FFFFFF"], [298, 134, 7, -42, "#FF8FB1"], [342, 196, 5, 64, "#FFC94D"], [318, 232, 8, 18, "#FFC2D4"],
    [24, 304, 6, 74, "#FFC94D"], [338, 318, 7, -18, "#FFFFFF"], [40, 396, 8, 38, "#FF8FB1"], [324, 408, 6, -70, "#FFC94D"],
    [20, 474, 7, 16, "#FFFFFF"], [342, 490, 8, -36, "#FF8FB1"], [100, 96, 4, 54, "#FFE3EC"], [262, 100, 5, -12, "#FFC2D4"],
  ].forEach((q) => { s += petal(...q); });
  return s + decoFlower(36, 128, 13, 8, "#FFFFFF", "#FFC94D", 0.9) + decoFlower(330, 270, 11, 30, "#FFFFFF", "#FFC94D", 0.85) + "</svg>";
}
// A sprinkle of petals around the in-game word art.
const sprinkle = () => `<svg class="spr" width="360" height="100" viewBox="0 0 360 100">` +
  petal(44, 10, 6, -30, "#FF8FB1") + petal(318, 8, 7, 36, "#FFC94D") + petal(22, 58, 5, 62, "#FFC94D") +
  petal(340, 64, 6, -48, "#FF8FB1") + petal(112, 92, 5, 20, "#FFB3CA") + petal(258, 94, 5, -24, "#FFC94D") +
  decoFlower(300, 90, 9, 10, "#FF8FB1", "#FFC94D") + decoFlower(62, 86, 8, 30, "#FFB3CA", "#FFC94D") + "</svg>";

function statusBar(dark) {
  const c = dark ? "#fff" : P.ink;
  return `<div class="sb" style="color:${c}"><span>9:41</span><span class="sbi"><i></i><i></i><b></b></span></div>`;
}
const vars = (pal) => { const T = theme(pal), t = DIR === "A" ? mix(T.t, 0.6) : T.t, b = DIR === "A" ? "#FFFFFF" : T.b; return `--t:${t};--b:${b};--acc:${T.acc};--accl:${T.line};--accr:${T.rgbs};--rim:${T.rim};--celt:${T.celTop};--deep:${T.deep}`; };
// o: pal (garden), zoom, darkBar (white status bar), cel (full-screen celebration in the garden's colour).
function phone(inner, o = {}) {
  const cel = o.cel && DIR !== "C"; // C draws its celebrations light ("cl")
  return `<div class="ph" style="zoom:${o.zoom || 0.6}"><div class="scr${cel ? " cel" : o.cel ? " cl" : ""}" style="${vars(o.pal)}">` +
    `${statusBar(o.darkBar || cel)}${inner}<div class="gest"></div></div></div>`;
}
function tablet(inner, o = {}) {
  return `<div class="tab" style="zoom:${o.zoom || 0.5}"><div class="tscr" style="${vars(o.pal)}">${inner}</div></div>`;
}
function nav(active) {
  const items = [["home", "Home"], ["garden", "Gardens"], ["cal", "Calendar"], ["trophy", "Quests"], ["shop", "Shop"]];
  return `<div class="nav">${items.map(([i, l]) => `<div class="ni${l === active ? " on" : ""}"><span>${ic(i, 24)}</span>${l}</div>`).join("")}</div>`;
}
// Game top bar and status row. o: level, sub (garden line), left (arrows left), hearts (html), right (chip html).
function hud(o) {
  if (DIR !== "B") return hudDir(o);
  return `<div class="tb"><span class="ib">${ic("back", 26, "currentColor", 2.6)}</span>` +
    `<div class="tt"><div class="lv">${o.level}</div><div class="gd">${miniFlower(14)}${o.sub}</div></div>` +
    `<span class="ib">${ic("gear", 26, "currentColor", 2.2)}</span></div>` +
    `<div class="hst"><span class="chip"><span class="ag">${arrowGlyph(20, "currentColor")}</span>${o.left} left</span>${o.hearts}${o.right || "<span></span>"}</div>`;
}
const chainChip = (n) => DIR === "C" ? chainSeg(n) : n > 0 ? `<span class="chip hot">${miniFlower(16, "#fff", "#FFC94D")}Chain ×${n}</span>`
  : `<span class="chip off">${miniFlower(16, P.dot, "#D5DAE4")}Chain ×0</span>`;
// Round game buttons with labels. o: badge (hints left), on (hint highlighted), restart (default true).
function dock(o = {}) {
  if (DIR !== "B") return dockDir(o);
  return `<div class="dk"><div class="dbt${o.on ? " on" : ""}"><span class="c">${ic("bulb", 28, "currentColor", 2.2)}<em>${o.badge ?? 3}</em></span>Hint</div>` +
    `<div class="dbt"><span class="c">${ic("grid", 28, "currentColor", 2.2)}</span>Grid</div>` +
    (o.restart === false ? "" : `<div class="dbt"><span class="c">${ic("restart", 26, "currentColor", 2.3)}</span>Restart</div>`) + "</div>";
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
/* screens: design v2 (B, bloom identity) */
.screens{display:flex;gap:14px;align-items:flex-start;justify-content:space-between}
.scol{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}
.cap{margin-top:7px;width:100%}.cap h3{text-align:left}.cap li{font-size:10.6px}
.ph{width:380px;height:820px;border-radius:54px;background:#151B2C;padding:10px;box-shadow:0 22px 48px rgba(29,42,77,.28);flex:none}
.scr{width:360px;height:800px;border-radius:45px;overflow:hidden;position:relative;background:linear-gradient(180deg,var(--t),var(--b) 55%);font:400 16px/1.35 Inter,Roboto,sans-serif;color:${P.ink}}
.scr.cel{background:linear-gradient(180deg,var(--celt) 0%,var(--acc) 40%,var(--deep) 100%);color:#fff}
.tab{width:1300px;height:820px;border-radius:44px;background:#151B2C;padding:10px;box-shadow:0 22px 48px rgba(29,42,77,.28);flex:none}
.tscr{width:1280px;height:800px;border-radius:36px;overflow:hidden;position:relative;background:linear-gradient(180deg,var(--t),var(--b) 60%);font:400 16px/1.35 Inter,sans-serif;color:${P.ink}}
.sb{height:36px;display:flex;align-items:center;justify-content:space-between;padding:4px 28px 0;font:600 14px Inter;position:relative;z-index:6}
.sbi{display:flex;gap:6px;align-items:center}.sbi i{width:14px;height:11px;border-radius:2px;background:currentColor;opacity:.85}.sbi b{width:22px;height:11px;border-radius:3px;border:2px solid currentColor}
.gest{position:absolute;bottom:8px;left:50%;width:124px;height:5px;margin-left:-62px;border-radius:3px;background:${P.ink};opacity:.8;z-index:6}
.cel .gest{background:#fff;opacity:.85}
.pad{padding:8px 20px 0}
.row{display:flex;align-items:center;gap:10px}.sp{justify-content:space-between}
.pill{white-space:nowrap;display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 13px 0 9px;border-radius:20px;background:#fff;border:1px solid var(--accl);font:800 15px Inter;box-shadow:0 2px 6px rgba(var(--accr),.08)}
.ibtn{width:48px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;color:var(--acc)}
.card{background:#fff;border:1px solid var(--accl);border-radius:24px;padding:16px;box-shadow:0 1px 2px rgba(29,42,77,.05),0 12px 28px rgba(var(--accr),.10)}
.k2{font:800 12px/1 Inter;letter-spacing:.09em;text-transform:uppercase;color:var(--acc)}
.t1{font:900 28px/1.1 Nunito}.t2{font:900 20px/1.2 Nunito}.t3{font:700 16px/1.25 Inter}.sub{font-size:14px;color:${P.text2}}
.btn{height:56px;border-radius:28px;background:var(--acc);color:#fff;font:800 18px Inter;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 8px 18px rgba(var(--accr),.28)}
.btn.s{background:#fff;color:${P.ink};border:1px solid var(--accl);height:48px;font-size:16px;box-shadow:0 2px 6px rgba(var(--accr),.08)}
.btn.g{background:transparent;color:${P.text2};height:48px;font-size:16px;box-shadow:none}
.btn.o{background:#fff;color:var(--acc);border:2px solid var(--acc);height:48px;font-size:16px;box-shadow:none}
.btn.w{background:#fff;color:var(--acc);height:58px;font-size:19px;box-shadow:0 10px 22px rgba(8,28,92,.32)}
.btn.tr{background:rgba(255,255,255,.14);color:#fff;height:48px;font-size:16px;box-shadow:none}
.bar{height:10px;border-radius:5px;background:${P.border};overflow:hidden}.bar i{display:block;height:100%;border-radius:5px}
.nav{position:absolute;left:0;right:0;bottom:0;height:96px;padding:8px 6px 26px;background:#fff;border-top:1px solid var(--accl);display:flex;justify-content:space-around;box-shadow:0 -6px 18px rgba(var(--accr),.06)}
.ni{display:flex;flex-direction:column;align-items:center;gap:3px;font:600 12.5px Inter;color:${P.text2};width:68px}
.ni span{width:60px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center}
.ni.on{color:var(--acc);font-weight:800}.ni.on span{background:rgba(var(--accr),.12)}
/* game HUD */
.tb{position:relative;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 6px}
.ib{width:48px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;color:var(--acc)}
.ag{display:flex;color:var(--acc)}
.tt{text-align:center}.lv{font:900 24px/1.1 Nunito;color:${P.ink}}
.gd{display:inline-flex;align-items:center;gap:5px;font:700 14px/1.3 Inter;color:var(--rim);margin-top:2px}
.hst{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:6px 10px 0;height:50px}
.hst>:first-child{justify-self:start}.hst>:last-child{justify-self:end}
.chip{display:inline-flex;align-items:center;gap:5px;height:40px;padding:0 11px 0 9px;border-radius:20px;background:#fff;box-shadow:0 2px 10px rgba(var(--accr),.13),0 1px 2px rgba(29,42,77,.05);font:800 16px Inter;color:${P.ink};white-space:nowrap}
.chip.hot{background:var(--acc);border-color:var(--acc);color:#fff;box-shadow:0 0 0 4px rgba(var(--accr),.14),0 6px 14px rgba(var(--accr),.32)}
.chip.off{color:${P.text2}}
.hrow{display:inline-flex;gap:4px;align-items:center}
.bc{position:absolute;left:12px;right:12px;background:#fff;border-radius:24px;border:1px solid var(--accl);box-shadow:0 1px 2px rgba(29,42,77,.06),0 14px 34px rgba(var(--accr),.13);display:flex;justify-content:center}
.waf{position:absolute;left:0;right:0;display:flex;justify-content:center;z-index:3}
.waf .wa{filter:drop-shadow(0 5px 9px rgba(29,42,77,.22))}
.spr{position:absolute;left:0;top:-14px}
.coach{position:absolute;left:24px;right:24px;display:flex;gap:10px;align-items:center;background:#fff;border:2px solid var(--acc);border-radius:20px;padding:10px 14px;box-shadow:0 8px 20px rgba(var(--accr),.16);font:500 16px/1.3 Inter;z-index:3}
.tipp{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 12px;border-radius:22px;background:#fff;color:var(--acc);font:700 15px Inter;box-shadow:0 4px 12px rgba(var(--accr),.16)}
.tipp b{color:${P.ink};font-weight:700}
.dk{position:absolute;left:0;right:0;bottom:44px;display:flex;justify-content:center;gap:34px}
.dbt{display:flex;flex-direction:column;align-items:center;gap:8px;font:600 14px/1 Inter;color:${P.text2}}
.dbt .c{position:relative;width:64px;height:64px;border-radius:32px;color:var(--acc);background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(var(--accr),.16),0 1px 2px rgba(29,42,77,.08)}
.dbt em{position:absolute;top:-6px;right:-6px;min-width:26px;height:26px;padding:0 6px;border-radius:13px;background:var(--acc);color:#fff;font:800 14px/22px Inter;font-style:normal;text-align:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(var(--accr),.35)}
.dbt.on{color:var(--acc);font-weight:800}
.dbt.on .c{box-shadow:inset 0 0 0 3px var(--acc),0 0 0 8px rgba(var(--accr),.13),0 0 0 16px rgba(var(--accr),.06),0 8px 20px rgba(var(--accr),.28)}
/* celebration (cleared board, garden complete) */
.lay{position:absolute;left:0;top:0;pointer-events:none}
.crow{position:absolute;left:0;right:0;display:flex;justify-content:center;align-items:center;z-index:2}
.chip3{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 14px 0 10px;border-radius:16px;background:rgba(8,28,92,.2);border:1px solid rgba(255,255,255,.28);font:700 14px Inter;color:#fff}
.cel .wa{filter:drop-shadow(0 6px 10px rgba(10,30,60,.3))}
.cel .chip3,.cel .sl3,.cel .cbt,.cel .sec span,.cel .amt,.cel .x2,.cel .t2,.cel .sub{text-shadow:0 1px 2px rgba(5,20,40,.35)}
.sl3{font:600 16px/24px Inter;color:#fff;gap:6px}
.tro{position:absolute;left:50%;transform:translateX(-50%);background:#fff;border-radius:24px;padding:8px;box-shadow:0 18px 40px rgba(8,28,60,.4);z-index:2}
.rw{position:absolute;left:12px;right:12px;border-radius:22px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.24);padding:6px 14px 12px;z-index:2}
.r1{display:flex;align-items:center;gap:8px;height:52px}
.amt{font:900 30px/1 Nunito;color:#fff}
.nb{height:26px;padding:0 9px;border-radius:13px;background:#FFC94D;color:#4A3000;font:800 14px/26px Inter;white-space:nowrap}
.x2{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:48px;padding:0 14px 0 11px;border-radius:24px;border:2px solid rgba(255,255,255,.8);color:#fff;font:800 15px Inter;white-space:nowrap}
.r2{display:flex;align-items:center;gap:10px;margin-top:4px}
.cb{flex:1}
.cbt{display:flex;justify-content:space-between;align-items:center;font:700 14px/1 Inter;color:#fff;margin-bottom:7px}
.cbt b{font-weight:600;opacity:.85}
.bar3{height:10px;border-radius:5px;background:rgba(255,255,255,.25);overflow:hidden}
.bar3 i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#FFD866,#FFB400)}
.nx{position:absolute;left:24px;right:24px;height:58px;border-radius:29px;background:#fff;color:var(--acc);font:800 19px Inter;display:flex;align-items:center;justify-content:center;gap:4px;box-shadow:0 10px 22px rgba(8,28,60,.32);z-index:2}
.sec{position:absolute;left:24px;right:24px;height:48px;display:flex;gap:12px;z-index:2}
.sec span{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:24px;background:rgba(255,255,255,.12);color:#fff;font:700 16px Inter}
/* sheets, lists, tiles */
.scrim{position:absolute;inset:0;background:rgba(29,42,77,.5);z-index:4}
.sheet{position:absolute;left:16px;right:16px;background:#fff;border-radius:32px;padding:18px 20px 16px;text-align:center;box-shadow:0 20px 50px rgba(29,42,77,.3);z-index:5}
.stars{display:inline-flex;gap:3px}
.tg{width:52px;height:32px;border-radius:16px;background:${P.border};position:relative;display:inline-block;flex:none}
.tg i{position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.tg.on{background:var(--acc)}.tg.on i{left:24px}
.srow{display:flex;align-items:center;gap:14px;height:56px;padding:0 4px;border-bottom:1px solid var(--accl);font:500 16px Inter}
.srow .ic{color:${P.text2}}.srow .l{flex:1}
.new{font:800 10px/1 Inter;color:#fff;background:${P.heart};border-radius:8px;padding:3px 6px;margin-left:6px;vertical-align:2px}
.seg{display:flex;background:rgba(var(--accr),.08);border-radius:24px;padding:4px;height:48px}.seg div{flex:1;border-radius:20px;display:flex;align-items:center;justify-content:center;font:700 15px Inter;color:${P.text2}}.seg .on{background:#fff;color:${P.ink};box-shadow:0 2px 6px rgba(var(--accr),.16)}
.tiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.tile{height:52px;border-radius:16px;border:1px solid var(--accl);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 15px Inter;box-shadow:0 2px 6px rgba(var(--accr),.06)}
.tile .stars{gap:0}.tile .stars .ic{width:9px;height:9px}
.tile.cur{background:var(--acc);color:#fff;border-color:var(--acc);box-shadow:0 0 0 4px rgba(var(--accr),.14),0 6px 14px rgba(var(--accr),.3)}.tile.lk{color:${P.dot};background:transparent;box-shadow:none}
.wa{display:block;overflow:visible}
.notif{background:#fff;border-radius:22px;padding:12px 16px;box-shadow:0 4px 14px rgba(29,42,77,.12);display:flex;gap:12px;align-items:flex-start;font-size:14px}
.notif .ai{width:36px;height:36px;border-radius:10px;background:#237A4B;flex:none;display:flex;align-items:center;justify-content:center}
`;

// ---- Directions (6 Dec 2026, evening). Ajay compared the three UI directions as separate files (directions.js) and
// chose A. A is the default, so the design PDF (v4) and the spec images render in A; setDir("B" | "C") switches the
// look for the record files. Every script that renders adds DIRCSS[dir()] after CSS. Traits follow
// assets/v2/direction-*.png, except A's lines, which follow today's app (see GEO.A).
let DIR = "A";
const setDir = (d) => { DIR = d; };
const dir = () => DIR;
// Arrow geometry in cells: line width, bend radius, half head width, bloom radius; A draws a dotted flight path.
// A's line is today's (ArrowCanvas.kt: STROKE_PER_CELL 0.13, MAX_STROKE 5 dp, butt caps, miter joins, TAIL 0.16,
// HEAD_HALF_WIDTH 1.4 line widths). Ajay saw 0.085 in the A file; today's width reads better and needs no code change.
const GEO = {
  A: { sw: 0.13, maxSw: 5, hwPerSw: 1.4, cap: "butt", join: "miter", tail: 0.16, bend: 0.02, hw: 0.2, bloomR: 0.3, dotted: true, dot: "#C5CBD8" },
  B: { sw: 0.15, bend: 0.26, hw: 0.25, bloomR: 0.37 },
  C: { sw: 0.115, bend: 0.06, hw: 0.24, bloomR: 0.33, dot: "#C5CBD8" },
};
// Word-art colours and rim: B takes the garden's rim; A is orange, C gold with a deep berry rim.
const waCols = () => DIR === "A" ? ["#FFC98A", "#F25A2C"] : DIR === "C" ? ["#FFE45C", "#FF8A1F"] : [undefined, undefined];
const rimFor = (pal, cel) => DIR === "A" ? "#B8400E" : DIR === "C" ? "#7D1F3F" : cel ? theme(pal).celRim : theme(pal).rim;
// A small status item: a chip in A and B, a segment of the status bar in C.
const tagChip = (text) => DIR === "C" ? `<span class="hs">${text}</span>` : `<span class="chip">${text}</span>`;
const chainSeg = (n) => n > 0 ? `<span class="hs hot">${miniFlower(16, "#fff", "#FFC94D")}Chain ×${n}</span>`
  : `<span class="hs off">${miniFlower(16, P.dot, "#D5DAE4")}Chain ${n}</span>`;
// Top bar and status: A has plain icons and soft chips ("↗ 5"); C has round white buttons and one white status bar.
function hudDir(o) {
  const c = DIR === "C";
  const b = (name, w) => `<span class="ib${c ? " rb" : ""}">${ic(name, c ? 24 : 26, "currentColor", w)}</span>`;
  const top = `<div class="tb">${b("back", 2.6)}<div class="tt"><div class="lv">${o.level}</div><div class="gd">${o.sub}</div></div>${b("gear", 2.2)}</div>`;
  if (c) {
    return top + `<div class="hbar"><span class="hs"><span class="ag">${arrowGlyph(20, "currentColor")}</span><b>${o.left}</b>left</span>` +
      `<span class="hs">${o.hearts}</span>${o.right || '<span class="hs"></span>'}</div>`;
  }
  return top + `<div class="hst"><span class="chip"><span class="ag">${ic("arrows", 20, "currentColor", 2.6)}</span>${o.left}</span>${o.hearts}${o.right || "<span></span>"}</div>`;
}
// Game buttons: A has three without labels (Hint, Grid, Restart); C has two with labels (Hint, Grid) over a soft wave,
// and Restart moves into the settings menu. o.bare leaves the wave out (tablet panel).
function dockDir(o) {
  const lab = DIR === "C";
  const one = (cls, icon, label, badge) => `<div class="dbt${cls}"><span class="c">${icon}${badge === undefined ? "" : `<em>${badge}</em>`}</span>${lab ? label : ""}</div>`;
  let s = one(o.on ? " on" : "", ic("bulb", 28, "currentColor", 2.2), "Hint", o.badge ?? 3) + one("", ic("grid", 28, "currentColor", 2.2), "Grid");
  if (!lab && o.restart !== false) s += one("", ic("restart", 26, "currentColor", 2.3), "Restart");
  const wave = lab && !o.bare ? `<div class="wave"><svg viewBox="0 0 360 130" preserveAspectRatio="none"><path d="M0 28C70 2 130 4 190 22S300 46 360 16V130H0Z" fill="currentColor"/></svg></div>` : "";
  return wave + `<div class="dk">${s}</div>`;
}
// Extra CSS per direction, appended after CSS in that direction's file only.
const DIRCSS = {
  A: `
.bc{background:none;border:0;box-shadow:none}
.chip{border-radius:12px;background:rgba(var(--accr),.08);box-shadow:none;min-width:100px;justify-content:center}
.chip.hot{background:var(--acc);box-shadow:0 6px 14px rgba(var(--accr),.28)}
.chip.off{background:rgba(29,42,77,.05)}
.gd{color:var(--acc);font-weight:600}
.dk{gap:36px}
.card{border:0;border-radius:20px;box-shadow:0 1px 2px rgba(29,42,77,.04),0 8px 22px rgba(var(--accr),.08)}
.pill{border:0;border-radius:12px;background:rgba(var(--accr),.08);box-shadow:none}
.tile{border:0;background:rgba(var(--accr),.06);box-shadow:none}.tile.lk{background:transparent}
.btn.s{border:0;background:rgba(var(--accr),.08);box-shadow:none}
.nav{border-top:0;box-shadow:0 -1px 0 rgba(29,42,77,.06)}
.srow{border-bottom-color:rgba(29,42,77,.07)}
.cel .rw{background:#fff;border:0;box-shadow:0 14px 30px rgba(8,28,60,.25)}
.cel .rw .cbt,.cel .rw .amt{color:#8A5A00;text-shadow:none}
.cel .sec span{background:none}
.cel .nx{height:56px;border-radius:28px;box-shadow:0 10px 22px rgba(8,28,60,.3)}
.acol{position:absolute;left:14px;right:14px;top:44px;bottom:28px;display:flex;flex-direction:column;align-items:center;z-index:2}
.wcard{width:100%;margin-top:12px;background:#fff;border-radius:26px;padding:12px 16px 16px;box-shadow:0 16px 36px rgba(8,28,60,.3);color:${P.ink}}
.amtA{font:900 30px/1 Nunito;color:#8A5A00}
.nbA{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border-radius:14px;background:#E3F4E8;color:#237A4B;font:800 13px Inter}
.nxA{height:56px;border-radius:28px;background:#fff;color:var(--acc);font:800 19px Inter;display:flex;align-items:center;justify-content:center;gap:4px;box-shadow:0 10px 22px rgba(8,28,60,.3)}
.arow{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:12px;height:46px;color:#fff;font:700 16px Inter;text-shadow:0 1px 2px rgba(5,20,40,.35)}
.arow span{display:inline-flex;align-items:center;gap:6px;height:44px}
.arow .x2o{padding:0 14px 0 12px;border-radius:22px;border:2px solid rgba(255,255,255,.85)}
`,
  B: "",
  C: `
.ib.rb{background:#fff;color:${P.ink};box-shadow:0 4px 12px rgba(var(--accr),.16),0 1px 2px rgba(29,42,77,.06)}
.tb{padding:0 12px}
.coach{margin-top:8px}
.gd{color:var(--acc);font-weight:600}
.hbar{position:relative;z-index:4;margin:6px 12px 0;height:52px;border-radius:26px;background:#fff;box-shadow:0 4px 14px rgba(var(--accr),.14),0 1px 2px rgba(29,42,77,.05);display:grid;grid-template-columns:1fr 1fr 1fr;overflow:hidden}
.hs{display:flex;align-items:center;justify-content:center;gap:5px;font:600 15px Inter;color:${P.text2};border-left:1px solid var(--accl);white-space:nowrap}
.hs:first-child{border-left:0}
.hs b{font:900 21px/1 Nunito;color:${P.ink}}
.hs .ag{color:${P.ink}}
.hs.hot{background:var(--acc);color:#fff;font-weight:800;border-left:0}
.hs.off{color:${P.muted}}
.dk{gap:60px;bottom:40px}
.dbt{font:700 15px/1 Inter;color:${P.ink}}
.wave{position:absolute;left:0;right:0;bottom:0;height:130px;color:rgba(var(--accr),.11)}
.wave svg{display:block;width:100%;height:100%}
.blk{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px 0 12px;border-radius:22px;background:#FFF0F2;border:1.5px solid #F5B5C0;color:#C2283A;font:800 16px Inter}
.blk span{font-weight:500;color:${P.text2}}
.card{border:1.5px solid var(--accl);border-radius:22px}
.ibtn{background:#fff;color:${P.ink};box-shadow:0 4px 12px rgba(var(--accr),.16)}
.btn.s{border:1.5px solid ${P.border};color:${P.ink}}
.ni{font-weight:700}.ni.on span{background:var(--acc);color:#fff}
.scr.cl{background:linear-gradient(180deg,var(--t),var(--b) 70%)}
.cl .chip3{background:none;border:0;padding:0;height:auto;color:var(--acc);font:800 13px/18px Inter;letter-spacing:.12em;text-transform:uppercase}
.cl .chip3 svg{display:none}
.cl .sl3{color:${P.ink};font-weight:700}
.cl .tro{border:1.5px solid var(--accl);box-shadow:0 10px 24px rgba(var(--accr),.16)}
.cl .rw{background:#fff;border:1.5px solid var(--accl);box-shadow:0 8px 20px rgba(var(--accr),.1)}
.cl .amt{color:#8A5A00}.cl .cbt{color:${P.ink}}
.cl .nx{background:var(--acc);color:#fff!important;box-shadow:0 8px 18px rgba(var(--accr),.28)}
.cl .sec span{background:#fff;color:${P.ink};border:1.5px solid ${P.border}}
.cl .sec svg{stroke:${P.ink}}
.ccol{position:absolute;left:16px;right:16px;top:44px;bottom:28px;display:flex;flex-direction:column;align-items:center;z-index:2}
.clab{font:800 13px/18px Inter;letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.ckp{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px 0 10px;border-radius:17px;background:#fff;border:1px solid var(--accl);font:700 14px Inter;color:${P.ink};box-shadow:0 2px 8px rgba(var(--accr),.1)}
.bcard{position:relative;margin-top:12px;background:#fff;border-radius:18px;padding:6px 6px 18px;border:1px solid var(--accl);box-shadow:0 10px 24px rgba(var(--accr),.16)}
.pb{position:absolute;left:50%;bottom:0;transform:translate(-50%,50%);display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 14px 0 10px;border-radius:16px;background:var(--acc);color:#fff;font:800 14px Inter;white-space:nowrap;box-shadow:0 4px 10px rgba(var(--accr),.3)}
.rc{width:100%;margin-top:28px;background:#fff;border-radius:22px;border:1.5px solid var(--accl);padding:12px 16px 14px;box-shadow:0 8px 20px rgba(var(--accr),.1)}
.rc .row{gap:8px}
.amtC{font:900 30px/1 Nunito;color:#8A5A00}
.nbC{margin-left:auto;height:28px;padding:0 10px;border-radius:14px;background:#E3F4E8;color:#237A4B;font:800 13px/28px Inter}
.adp{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px 0 14px;border-radius:21px;background:#FFF4CC;border:1.5px solid #F2D27A;color:#6B4A00;font:700 15px Inter}
`,
};

module.exports = { P, G, STYLES, theme, mix, ic, flower, miniFlower, arrowGlyph, petal, decoFlower, board, wordArt, stars, starMini,
  starBig, starArc, hearts, heartBroken, chest, ring, burst, sprinkle, phone, tablet, nav, hud, chainChip, dock, pill, btn, bar, toggle, CSS,
  setDir, dir, tagChip, rimFor, waCols, DIRCSS };
