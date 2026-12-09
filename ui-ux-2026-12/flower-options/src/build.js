// Arrow Bloom · how flowers show on the board: today plus six new options (Claude, 9 Dec 2026).
// Same Orchard board in every option: 11 arrows, 4 escaped mid-game; the small board is the same level cleared.
// node build.js -> ../out/doc.html; bash <skill>/scripts/loop.sh <project> 1 2 --pdf
const fs = require("fs");
const path = require("path");
const K = require("./kit");
const { mix } = K;

const DOC = { name: "Arrow Bloom · flowers on the board", label: "Options for Ajay · 9 Dec 2026",
  foot: "Claude designs · Gemini builds · Ajay picks. Static frames; the motion is described under each option." };

// Garden colours from ui/theme/Color.kt at ec695b6 (Orchard as fixed on 9 Dec). petal = the garden's first petal colour.
const PINK = "#FF8FB1", GOLD = "#FFC94D", DOT = "#C5CBD8", LEAF = "#5DAF80";
const GARDEN = {
  ORCHARD: { name: "Orchard", tint: "#FFF2E6", acc: "#C2410C", petal: "#FF8C38", petal2: PINK },
  MEADOW: { name: "Meadow", tint: "#E6F4E9", acc: "#237A4B", petal: "#3DBE7A", petal2: PINK },
  LAGOON: { name: "Lagoon", tint: "#E2EEFD", acc: "#2563EB", petal: "#5B9BFF", petal2: "#5CE1E6" },
  SAKURA: { name: "Sakura", tint: "#FDE8EF", acc: "#B52B65", petal: PINK, petal2: "#FF6B9E" },
  DUSK: { name: "Dusk", tint: "#EDE7FA", acc: "#6A3FC4", petal: "#A77BFF", petal2: PINK },
};

// The board: [path from tail to head]; the head is the last point. gone = escaped by the mid-game moment.
const COLS = 6, ROWS = 7;
const ARROWS = [
  { p: [[0, 6], [0, 3]] }, { p: [[1, 2], [1, 0]], gone: 1 }, { p: [[2, 6], [2, 4], [4, 4]] },
  { p: [[5, 6], [5, 2]] }, { p: [[3, 1], [3, 3]] }, { p: [[4, 0], [5, 0]], gone: 1 },
  { p: [[1, 5], [1, 6]], gone: 1 }, { p: [[2, 2], [2, 0]], gone: 1 }, { p: [[4, 1], [4, 3]] },
  { p: [[3, 5], [4, 5], [4, 6]] }, { p: [[1, 3], [2, 3]] },
];
const MAIN = { cols: COLS, rows: ROWS, arrows: ARROWS };
const f = (v) => Math.round(v * 100) / 100;
const dirOf = (a) => { const n = a.p.length, h = a.p[n - 1], q = a.p[n - 2]; return [Math.sign(h[0] - q[0]), Math.sign(h[1] - q[1])]; };
function cellsOf(p) {
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [c1, r1] = p[i], [c2, r2] = p[i + 1], n = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
    for (let j = 0; j <= n; j++) out.push([c1 + Math.sign(c2 - c1) * j, r1 + Math.sign(r2 - r1) * j]);
  }
  return out;
}
const uniq = (cells) => { const s = new Set(); return cells.filter(([c, r]) => !s.has(c + "," + r) && s.add(c + "," + r)); };

// ---- flower parts (all flat: no gradient, no glint, no shadow) ----
function blossom(x, y, r, petal, core = "#FFFFFF", rot = 0, ring = GOLD) { // five round petals around a small core
  let s = `<g transform="rotate(${rot} ${f(x)} ${f(y)})">`;
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    s += `<circle cx="${f(x + Math.cos(a) * r * 0.5)}" cy="${f(y + Math.sin(a) * r * 0.5)}" r="${f(r * 0.46)}" fill="${petal}"/>`;
  }
  return s + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.3)}" fill="${ring}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.14)}" fill="${core}" opacity=".9"/></g>`;
}
function leaf(x, y, r, side) {
  const s = side;
  return `<path d="M${f(x)} ${f(y + r * 0.55)}C${f(x + s * r * 0.75)} ${f(y + r * 0.2)} ${f(x + s * r * 0.95)} ${f(y + r * 0.75)} ${f(x + s * r * 0.95)} ${f(y + r * 0.75)}C${f(x + s * r * 0.4)} ${f(y + r * 0.95)} ${f(x)} ${f(y + r * 0.55)} ${f(x)} ${f(y + r * 0.55)}Z" fill="${LEAF}"/>`;
}
function bud(x, y, r, petal) { // a closed bud on two small leaves
  const h = r * 1.15, w = r * 0.62;
  return leaf(x, y, r, -1) + leaf(x, y, r, 1) +
    `<path d="M${f(x)} ${f(y - h * 0.7)}C${f(x + w)} ${f(y - h * 0.25)} ${f(x + w)} ${f(y + h * 0.42)} ${f(x)} ${f(y + h * 0.45)}C${f(x - w)} ${f(y + h * 0.42)} ${f(x - w)} ${f(y - h * 0.25)} ${f(x)} ${f(y - h * 0.7)}Z" fill="${petal}"/>` +
    `<path d="M${f(x)} ${f(y - h * 0.55)}L${f(x)} ${f(y + h * 0.35)}" stroke="#fff" stroke-opacity=".45" stroke-width="${f(r * 0.12)}" stroke-linecap="round"/>`;
}
function puff(x, y, r, petal, petal2) { // petals flying out at the moment of escape (one frame of the animation)
  let s = "";
  const d = [[-80, 1.25, 1], [-10, 1.05, 0.8], [60, 1.4, 0.6], [140, 1.15, 0.75], [200, 1.5, 0.5], [260, 0.95, 0.9]];
  d.forEach(([deg, dist, op], i) => {
    const a = deg * Math.PI / 180, px = x + Math.cos(a) * r * dist, py = y + Math.sin(a) * r * dist;
    s += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(r * 0.17)}" ry="${f(r * 0.28)}" fill="${i % 2 ? petal2 : petal}" opacity="${op}" transform="rotate(${deg + 90} ${f(px)} ${f(py)})"/>`;
  });
  return s;
}

// ---- one board: the kit draws the live arrows, our own layers draw the flowers ----
function boardSvg(opt, g, cleared, cell, w, spec) {
  const B = spec || MAIN;
  const COLS = B.cols, ROWS = B.rows, ARROWS = B.arrows;
  const k = cell, pad = opt.rim ? k * 0.95 : k * 0.5;
  const live = cleared ? [] : ARROWS.filter((a) => !a.gone);
  const gone = cleared ? ARROWS : ARROWS.filter((a) => a.gone);
  const C = ([c, r]) => [pad + (c + 0.5) * k, pad + (r + 0.5) * k];
  const W = COLS * k + 2 * pad, H = ROWS * k + 2 * pad;
  const liveCells = new Set(live.flatMap((a) => cellsOf(a.p).map((q) => q.join(","))));
  const goneCells = new Set(gone.flatMap((a) => cellsOf(a.p).map((q) => q.join(","))));
  const goneHeads = new Set(gone.map((a) => a.p[a.p.length - 1].join(",")));
  let under = "", over = "";
  if (opt.rim) under += `<rect x="${f(pad - k * 0.12)}" y="${f(pad - k * 0.12)}" width="${f(COLS * k + k * 0.24)}" height="${f(ROWS * k + k * 0.24)}" rx="${f(k * 0.32)}" fill="none" stroke="${mix(g.acc, 0.18)}" stroke-width="${f(k * 0.05)}"/>`;
  if (opt.layerUnder) under += opt.layerUnder(gone, C, k, g, cleared, pad, COLS, ROWS);
  if (!opt.today) {
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
      const key = c + "," + r;
      if (liveCells.has(key)) continue;
      if (opt.hideDot && opt.hideDot(key, goneCells, goneHeads, cleared)) continue;
      const [x, y] = C([c, r]);
      under += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.min(k * 0.062, 3))}" fill="${DOT}"/>`;
    }
  }
  if (opt.layerOver) over += opt.layerOver(gone, C, k, g, cleared, pad, COLS, ROWS);
  let svg;
  if (opt.today) {
    const arrows = ARROWS.map((a) => ({ p: a.p, s: cleared || a.gone ? "gone" : "n" }));
    svg = K.board({ cols: COLS, rows: ROWS, cell: k, px: pad, py: pad, w, arrows });
  } else {
    svg = K.board({ cols: COLS, rows: ROWS, cell: k, px: pad, py: pad, w, dots: false, arrows: live.map((a) => ({ p: a.p, s: "n" })) });
  }
  const ground = `<rect width="${f(W)}" height="${f(H)}" rx="${f(k * 0.45)}" fill="${g.tint}" opacity=".55"/>`;
  return svg.replace(/(<svg[^>]*>)/, "$1" + ground + under).replace(/<\/svg>$/, over + "</svg>");
}

const CLOSE = { cols: 2, rows: 2, arrows: [{ p: [[0, 1], [1, 1]] }, { p: [[1, 0], [0, 0]], gone: 1 }] };

// ---- the options ----
const rot = (q) => (q[0] * 29 + q[1] * 47) % 72;
const headXY = (a, C) => C(a.p[a.p.length - 1]);
const OPTS = [
  { id: "Now", name: "Pink bloom in the cell", today: true,
    what: "Today: a pink five-petal bloom with a gold centre, a shine and a shadow stays in the cell the arrow left.",
    good: ["Clear sign of progress."],
    watch: ["Same pink in every garden.", "Sits beside live arrows: busy, and can read as a blocker."] },
  { id: "1", name: "Garden blossom",
    what: "A flat blossom in the garden's own petal colour (orange in Orchard, blue in Lagoon), a bit smaller. No shine, no shadow, so it matches the flat arrow lines.",
    good: ["Every garden looks different.", "Uses petal colours the app already has."],
    watch: ["Still sits beside live arrows."],
    layerOver: (gone, C, k, g) => gone.map((a) => { const [x, y] = headXY(a, C); return blossom(x, y, k * 0.27, g.petal, "#fff", rot(a.p[a.p.length - 1])); }).join("") },
  { id: "2", name: "Bud, then bloom",
    what: "A small closed bud stays where the arrow left. On the last arrow every bud opens at once, in a quick wave across the board.",
    good: ["Calm board while you play.", "A real 'the garden blooms' moment at the clear."],
    watch: ["The flowers wait for the clear."],
    layerOver: (gone, C, k, g, cleared) => gone.map((a) => { const [x, y] = headXY(a, C); return cleared ? blossom(x, y, k * 0.33, g.petal, "#fff", rot(a.p[a.p.length - 1])) : bud(x, y, k * 0.24, g.petal); }).join("") },
  { id: "3", name: "Rim garden", rim: true, rec: true,
    what: "The board stays clean. A blossom grows on the board's rim, at the exact spot each arrow flew out. Clear the board and the rim is ringed with flowers: more arrows, a fuller wreath.",
    good: ["Nothing next to live arrows: easiest to read at any age.", "Shows where each arrow went.", "The wreath is a picture of our own."],
    watch: ["Needs about half a cell of margin round the board.", "Two exits at one spot: that flower grows bigger."],
    layerOver: (gone, C, k, g, cleared, pad, COLS, ROWS) => {
      const seen = new Map(); let s = "";
      gone.forEach((a, i) => {
        const [dx, dy] = dirOf(a), [hx, hy] = headXY(a, C);
        const ex = dx > 0 ? pad + COLS * k + k * 0.12 : dx < 0 ? pad - k * 0.12 : hx;
        const ey = dy > 0 ? pad + ROWS * k + k * 0.12 : dy < 0 ? pad - k * 0.12 : hy;
        const key = f(ex) + "," + f(ey); seen.set(key, (seen.get(key) || 0) + 1);
        s += blossom(ex, ey, k * (0.3 + 0.07 * (seen.get(key) - 1)), i % 2 ? g.petal2 : g.petal, "#fff", rot(a.p[a.p.length - 1]));
      });
      return s;
    } },
  { id: "4", name: "Petal puff",
    what: "As the arrow flies out, a puff of petals bursts from its head and drifts away in about half a second. Nothing stays; the cell gets its dot back.",
    good: ["The cleanest board.", "Lively without clutter."],
    watch: ["No trace on the board; the '↗ 5' chip shows what's left."],
    layerOver: (gone, C, k, g, cleared) => {
      if (cleared) return "";
      const [x, y] = headXY(gone[gone.length - 1], C);
      return puff(x, y, k * 0.55, g.petal, g.petal2);
    } },
  { id: "5", name: "Colour trail",
    what: "The arrow's whole path stays as a soft ribbon in the garden colours, with a small blossom at the head. The cleared board is a coloured picture of how you solved it.",
    good: ["Progress fills the board.", "A picture worth sharing at the end."],
    watch: ["More colour on the board: keep it pale so live arrows stay the darkest thing."],
    hideDot: (key, gc) => gc.has(key),
    layerUnder: (gone, C, k, g) => gone.map((a, i) => {
      const pts = a.p.map(C), d = "M" + pts.map((p) => f(p[0]) + " " + f(p[1])).join("L");
      return `<path d="${d}" fill="none" stroke="${i % 2 ? g.petal2 : g.petal}" stroke-opacity=".26" stroke-width="${f(k * 0.46)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }).join(""),
    layerOver: (gone, C, k, g) => gone.map((a) => { const [x, y] = headXY(a, C); return blossom(x, y, k * 0.2, g.petal, "#fff", rot(a.p[a.p.length - 1])); }).join("") },
  { id: "6", name: "Flower tiles",
    what: "Every cell the arrow covered turns into a pale tile in the garden colour; the head cell gets a white blossom. The board fills in like a mosaic.",
    good: ["Very clear progress: you see how much is left.", "Big simple shapes: readable at 70."],
    watch: ["Heavier look; tiles must stay pale so live arrows pop."],
    hideDot: (key, gc) => gc.has(key),
    layerUnder: (gone, C, k, g) => uniq(gone.flatMap((a) => cellsOf(a.p))).map((q) => {
      const [x, y] = C(q), s2 = k * 0.84;
      return `<rect x="${f(x - s2 / 2)}" y="${f(y - s2 / 2)}" width="${f(s2)}" height="${f(s2)}" rx="${f(k * 0.22)}" fill="${mix(g.petal, 0.26)}"/>`;
    }).join(""),
    layerOver: (gone, C, k, g) => gone.map((a) => { const [x, y] = headXY(a, C); return blossom(x, y, k * 0.26, "#fff", g.petal, rot(a.p[a.p.length - 1]), mix(g.petal, 0.7)); }).join("") },
];

// ---- layout ----
const CSS = `
.fo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:8px}
.fo-card{background:#fff;border:1px solid #E3E7F0;border-radius:14px;padding:10px 10px 8px;display:flex;flex-direction:column}
.fo-card.rec{border:2px solid #C2410C;box-shadow:0 4px 14px rgba(194,65,12,.15)}
.fo-h{display:flex;align-items:baseline;gap:6px;margin:0 0 4px}
.fo-h .id{font:900 13px Nunito,sans-serif;color:#fff;background:#C2410C;border-radius:8px;padding:1px 7px}
.fo-card.today .fo-h .id{background:#8E98AE}
.fo-h .nm{font:900 15px Nunito,sans-serif;color:#1D2A4D}
.fo-h .tag{margin-left:auto;font:700 10px Inter,sans-serif;color:#C2410C}
.fo-boards{display:flex;align-items:flex-start;justify-content:center;gap:10px;margin:4px 0 6px}.fo-side{display:flex;flex-direction:column;gap:6px}
.fo-boards .lbl{font:600 9px Inter,sans-serif;color:#8E98AE;text-align:center;margin-top:2px}
.fo-what{font:400 10.5px/1.35 Inter,sans-serif;color:#33405F;margin:0 0 4px}
.fo-l{font:400 10px/1.3 Inter,sans-serif;margin:0;padding-left:14px}
.fo-l.g li::marker{color:#237A4B}.fo-l.w li::marker{color:#C2410C}
.fo-strip{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;justify-content:center;margin-top:6px}
.fo-strip .cap{font:700 10px Inter,sans-serif;color:#5E6A86;text-align:center;margin-top:3px}
.fo-note{font:400 11px/1.4 Inter,sans-serif;color:#33405F;margin:0 0 8px}
`;
let n = 0;
function page(title, lede, body) {
  n++;
  return `<section class="page" style="--acc:#C2410C"><div class="kick"><span><b>Flowers</b> &nbsp;·&nbsp; ${DOC.name}</span><span>${DOC.label}</span></div>` +
    `<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}${body}<div class="foot"><span>${DOC.foot}</span><span>${n}</span></div></section>`;
}
function card(o) {
  const g = GARDEN.ORCHARD;
  return `<div class="fo-card${o.rec ? " rec" : ""}${o.today ? " today" : ""}"><div class="fo-h"><span class="id">${o.id}</span><span class="nm">${o.name}</span>${o.rec ? '<span class="tag">Recommended</span>' : ""}</div>` +
    `<div class="fo-boards"><div>${boardSvg(o, g, false, 24, 180)}<div class="lbl">mid-level</div></div><div class="fo-side"><div>${boardSvg(o, g, false, 44, 118, CLOSE)}<div class="lbl">close-up</div></div><div>${boardSvg(o, g, true, 13, 118)}<div class="lbl">cleared</div></div></div></div>` +
    `<p class="fo-what">${o.what}</p><ul class="fo-l g">${o.good.map((x) => `<li>${x}</li>`).join("")}</ul><ul class="fo-l w">${o.watch.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;
}
const strip = (o) => `<div class="fo-strip">${Object.keys(GARDEN).map((key) => `<div>${boardSvg(o, GARDEN[key], true, 15, 92)}<div class="cap">${GARDEN[key].name}</div></div>`).join("")}</div>`;

const pages = [];
pages.push(page("Flowers on the board: today, options 1 and 2",
  "One Orchard level in every frame: 11 arrows with 4 already flown out (left), and the same level cleared (right). Every new option uses the garden's own petal colours and flat shapes, like the arrow lines.",
  `<div class="fo-grid">${OPTS.slice(0, 3).map(card).join("")}</div>`));
pages.push(page("Options 3 to 5", "", `<div class="fo-grid">${OPTS.slice(3, 6).map(card).join("")}</div>`));
pages.push(page("Option 6, and the pick", "",
  `<div class="fo-grid">${OPTS.slice(6).map(card).join("")}<div class="fo-card"><div class="fo-h"><span class="id">→</span><span class="nm">Claude's pick</span></div>` +
  `<p class="fo-note"><b>3 · Rim garden</b>, drawn with option 1's flat blossom. The play area stays as clean as the reference games, the flowers say where each arrow went, and the full wreath at the clear is our own picture.</p>` +
  `<p class="fo-note"><b>Second choice: 2 · Bud, then bloom</b>, if you want the flowers inside the board.</p>` +
  `<p class="fo-note">Any option can use <b>4 · Petal puff</b> as its fly-out animation.</p>` +
  `<p class="fo-note" style="color:#8E98AE">Pick by number, or mix, for example "3 with 4's puff".</p></div>` +
  `<div class="fo-card"><h3 style="margin:0 0 4px;font:900 14px Nunito,sans-serif;color:#1D2A4D;text-align:center">Option 3, cleared, in five gardens</h3>${strip(OPTS[3])}</div>`));

const check = `<script>addEventListener('load',()=>{const q=new URLSearchParams(location.search).get('p');if(q)document.querySelectorAll('.page').forEach((e,i)=>{if(i+1!=q)e.remove()});const r=[];document.querySelectorAll('.page').forEach((p,i)=>{const pb=p.getBoundingClientRect();let m=0;p.querySelectorAll('*').forEach(e=>{if(e.closest('.foot'))return;const b=e.getBoundingClientRect();if(b.height>0&&b.width>0)m=Math.max(m,b.bottom-pb.top)});if(m>pb.height-20)r.push((i+1)+':+'+Math.round(m-pb.height+20)+'px')});document.body.setAttribute('data-overflow',r.join(' ')||'none')})</script>`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${DOC.name}</title><style>${K.CSS}${K.DIRCSS[K.dir()]}${CSS}</style></head><body>${pages.join("\n")}${check}</body></html>`;
const out = path.join(__dirname, "..", "out", "doc.html");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html, "utf8");
console.log(`pages=${pages.length} -> ${out}`);
