// Arrow Bloom store-graphics kit: brand palettes and SVG drawing helpers shared by the feature graphics and
// the screenshot template. Geometry follows the game's own painter (direction A): thick ink lines with butt
// ends and sharp (miter) corners, a solid triangular head, and the signature five-petal bloom
// (radial pink petals with a thin darker edge, a gold core and a small white glint).
(function (root) {
  const GARDENS = {
    MEADOW:    { top: '#E6F4E9', bottom: '#FAFDFB', accent: '#237A4B', name: 'Meadow' },
    ORCHARD:   { top: '#FFEEDC', bottom: '#FFFCF8', accent: '#B85A12', name: 'Orchard' },
    LAGOON:    { top: '#E2EEFD', bottom: '#FAFCFF', accent: '#2563EB', name: 'Lagoon' },
    DUSK:      { top: '#EDE7FA', bottom: '#FCFBFF', accent: '#6A3FC4', name: 'Dusk' },
    AURORA:    { top: '#E0F4F1', bottom: '#FAFEFD', accent: '#0B7C75', name: 'Aurora' },
    SAKURA:    { top: '#FDE8EF', bottom: '#FFFBFD', accent: '#B52B65', name: 'Sakura' },
    BAMBOO:    { top: '#E4F2E7', bottom: '#FAFDFA', accent: '#1F6E43', name: 'Bamboo' },
    AMBER:     { top: '#FDF3DC', bottom: '#FFFDF8', accent: '#A45B0A', name: 'Amber' },
    MOONLIGHT: { top: '#E5ECF6', bottom: '#FAFBFD', accent: '#2B4C7E', name: 'Moonlight' },
    DAILY:     { top: '#FCE6EF', bottom: '#FFFBFD', accent: '#C23468', name: 'Daily Bloom' },
  };
  const INK = '#1D2A4D';
  const C = { ink: INK, petal: '#FF8FB1', petalGold: '#FFC94D', gold: '#FFB400', stem: '#8CC7A1', leaf: '#5DAF80' };
  const f = (n) => Math.round(n * 100) / 100;

  // <defs> for blooms; call once per <svg>, then bloom(..., id) with the same id.
  function bloomDefs(id) {
    return `<radialGradient id="${id}pg" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#FF6E9D"/>` +
      `<stop offset=".6" stop-color="#FF97B8"/><stop offset="1" stop-color="#FFC6D8"/></radialGradient>` +
      `<radialGradient id="${id}cg" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#FFE899"/>` +
      `<stop offset="1" stop-color="#FFB21F"/></radialGradient>` +
      `<filter id="${id}fs" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" ` +
      `stdDeviation="2.4" flood-color="#A3204A" flood-opacity=".25"/></filter>`;
  }
  // The signature bloom, radius r, rotated rot degrees; scale < 1 draws it half open.
  function bloom(cx, cy, r, rot, id, opacity = 1) {
    let p = '';
    for (let i = 0; i < 5; i++) {
      p += `<ellipse cx="${f(cx)}" cy="${f(cy - r * 0.5)}" rx="${f(r * 0.37)}" ry="${f(r * 0.54)}" ` +
        `transform="rotate(${i * 72 + rot} ${f(cx)} ${f(cy)})"/>`;
    }
    return `<g opacity="${opacity}" filter="url(#${id}fs)"><g fill="url(#${id}pg)" stroke="#EC6A96" stroke-opacity=".55" ` +
      `stroke-width="${f(r * 0.05)}">${p}</g>` +
      `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.3)}" fill="url(#${id}cg)" stroke="#E6A000" stroke-width="${f(r * 0.05)}"/>` +
      `<circle cx="${f(cx - r * 0.09)}" cy="${f(cy - r * 0.1)}" r="${f(r * 0.09)}" fill="#fff" opacity=".75"/></g>`;
  }
  // A loose petal (teardrop) for drifting confetti.
  function petal(x, y, h, rot, col, op = 1) {
    return `<path d="M0 ${f(h)}C${f(-h * 0.95)} ${f(h * 0.15)} ${f(-h * 0.7)} ${f(-h)} 0 ${f(-h)}C${f(h * 0.7)} ${f(-h)} ` +
      `${f(h * 0.95)} ${f(h * 0.15)} 0 ${f(h)}Z" fill="${col}" opacity="${op}" transform="translate(${f(x)} ${f(y)}) rotate(${rot})"/>`;
  }
  // An arrow through pixel points pts (tail first, head last). k = cell size in px.
  function arrow(pts, k, col = INK, opt = {}) {
    const sw = opt.sw || k * 0.13, hw = sw * 1.45, len = k * (opt.headLen || 0.34);
    const n = pts.length, [hx, hy] = pts[n - 1], [px, py] = pts[n - 2];
    const L = Math.hypot(hx - px, hy - py) || 1, dx = (hx - px) / L, dy = (hy - py) / L;
    let line = pts.map((p) => p.slice());
    const [x0, y0] = line[0], [x1, y1] = line[1], l0 = Math.hypot(x1 - x0, y1 - y0) || 1;
    if (!opt.noTail) line[0] = [x0 - (x1 - x0) / l0 * k * 0.16, y0 - (y1 - y0) / l0 * k * 0.16];
    const bx = hx - dx * sw * 0.2, by = hy - dy * sw * 0.2, tip = [hx + dx * len, hy + dy * len];
    let s = '';
    if (opt.glow) {
      s += `<path d="M${line.map((p) => f(p[0]) + ' ' + f(p[1])).join(' L')}" fill="none" stroke="${opt.glow}" ` +
        `stroke-opacity=".22" stroke-width="${f(sw * 3.6)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    s += `<path d="M${line.map((p) => f(p[0]) + ' ' + f(p[1])).join(' L')}" fill="none" stroke="${col}" ` +
      `stroke-width="${f(sw)}" stroke-linecap="butt" stroke-linejoin="miter"/>`;
    s += `<path d="M${f(tip[0])} ${f(tip[1])}L${f(bx - dy * hw)} ${f(by + dx * hw)}L${f(bx + dy * hw)} ${f(by - dx * hw)}Z" ` +
      `fill="${col}"/>`;
    return s;
  }
  // Dotted flight path (direction A) from a to b.
  function flight(a, b, col, r = 2.6, gap = 13) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / gap);
    let s = '';
    for (let i = 0; i <= n; i++) {
      const t = i / Math.max(n, 1);
      s += `<circle cx="${f(a[0] + (b[0] - a[0]) * t)}" cy="${f(a[1] + (b[1] - a[1]) * t)}" r="${r}" fill="${col}" opacity="${f(0.35 + 0.65 * t)}"/>`;
    }
    return s;
  }
  // Grid helpers: cell (col,row) to pixel centre for a board at (ox,oy) with cell k.
  const cell = (ox, oy, k) => ([c, r]) => [ox + (c + 0.5) * k, oy + (r + 0.5) * k];
  function dots(ox, oy, k, cols, rows, used, col = '#C5CBD8', r = 3.6) {
    let s = '';
    for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < cols; cc++) {
      if (used && used.has(cc + ',' + rr)) continue;
      s += `<circle cx="${f(ox + (cc + 0.5) * k)}" cy="${f(oy + (rr + 0.5) * k)}" r="${r}" fill="${col}"/>`;
    }
    return s;
  }
  // Cells covered by an arrow given as cell points (axis-aligned polyline).
  function cellsOf(p) {
    const out = [];
    for (let i = 0; i < p.length - 1; i++) {
      const [c1, r1] = p[i], [c2, r2] = p[i + 1], n = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
      for (let j = 0; j <= n; j++) out.push((c1 + Math.sign(c2 - c1) * j) + ',' + (r1 + Math.sign(r2 - r1) * j));
    }
    return out;
  }
  // Orange praise word art (Nunito 900, orange gradient, white outline, deep rim, tilted -4 deg) as HTML.
  // Three stacked layers: the deep rim (offset down), the white outline, then the gradient fill.
  function praise(text, px) {
    return `<div class="praise" style="font-size:${px}px"><span class="pr-rim">${text}</span>` +
      `<span class="pr-out">${text}</span><span class="pr-fill">${text}</span></div>`;
  }
  const PRAISE_CSS = '.praise{position:relative;display:inline-block;transform:rotate(-4deg);font-family:Nunito;font-weight:900;' +
    'line-height:1.05;letter-spacing:-.005em;white-space:nowrap}' +
    '.praise span{display:block}.praise .pr-rim,.praise .pr-out{position:absolute;left:0;top:0}' +
    '.pr-rim{color:#B8400E;-webkit-text-stroke:.17em #B8400E;transform:translateY(.075em);filter:drop-shadow(0 .06em .06em rgba(120,40,10,.28))}' +
    '.pr-out{color:#fff;-webkit-text-stroke:.17em #fff}' +
    '.pr-fill{position:relative;background:linear-gradient(180deg,#FFC98A 12%,#F25A2C 90%);-webkit-background-clip:text;' +
    'background-clip:text;color:transparent}';

  root.BK = { GARDENS, INK, C, f, bloomDefs, bloom, petal, arrow, flight, cell, dots, cellsOf, praise, PRAISE_CSS };
})(window);
