// Arrow Bloom 1.0.6 mock-ups: what more than one family draws, so that the same moment looks the same in every picture.
// - Level 47 and the list of cleared arrows of every picture that shows it (out/check_states.js replays these lists);
// - the level board as the app draws it since 10 Dec 2026: straight on the page, flowers on the rim (BoardGeometry.kt,
//   BoardPainter.drawRimBlooms, BoardPreview.kt);
// - the app's flame, Icons.Filled.LocalFireDepartment.
const K = require("./kit");
const { P, G, board } = K;

// ---- Level 47 (copied from the approved recipes): 7 x 9, 13 arrows, solvable. Points are [column, row], head last.
const L47 = [
  { id: 1, p: [[0, 2], [0, 0]] }, { id: 2, p: [[1, 0], [3, 0]] }, { id: 3, p: [[5, 0], [6, 0], [6, 2]] },
  { id: 4, p: [[2, 1], [2, 3]] }, { id: 5, p: [[4, 1], [4, 2], [3, 2]] }, { id: 6, p: [[0, 4], [1, 4]] },
  { id: 7, p: [[6, 4], [4, 4], [4, 3]] }, { id: 8, p: [[2, 5], [2, 7]] }, { id: 9, p: [[1, 6], [1, 8]] },
  { id: 10, p: [[5, 5], [5, 7], [3, 7]] }, { id: 11, p: [[4, 6], [4, 5]] }, { id: 12, p: [[6, 6], [6, 8]] },
  { id: 13, p: [[3, 8], [5, 8]] },
];
const L47HUD = { level: "Level 47", sub: "Lagoon · 7 of 20" };

// The escaped arrows of each picture of Level 47. Two moments are each shown twice, so they share one list.
const CLOSE = [1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]; // arrows 2 and 3 are left: 3 blocks 2
const EIGHT = [1, 4, 5, 8, 9, 10, 12, 13];
const NEED_HINT = [1, 4, 8, 9, 12];
const GONE47 = {
  "fail-nothing": [], "fail-start-no-revive": [1, 9], "fail-good-revive": [1, 4, 5, 8, 9, 12], "fail-close-revive": CLOSE,
  "board-after-revive": CLOSE, "restart-confirm": EIGHT, "dock-labels-larger-text": EIGHT,
  "hint-offer-coins": NEED_HINT, "hint-offer-no-coins": NEED_HINT, "board-hint-free-tag": [],
};
// Home's preview is the app's own crop of the same board (cropBoardForPreview): the top 3 rows, 7 columns, only arrows
// that lie wholly inside, which leaves arrows 1, 2, 3 and 5. In the saved run of home-continue, arrow 1 has escaped.
const PREVIEW = L47.filter((a) => a.p.every(([c, r]) => c < 7 && r < 3));
const PREVIEW_GONE = { "home-continue": [1], "home-repair": [], "new-streak-confirm": [] };
const mark = (arrows, gone) => arrows.map((a) => ({ p: a.p, s: gone.includes(a.id) ? "gone" : "n" }));

// ---- The board as the app lays it out: straight on the page, half a cell of room round it for the rim garden.
// An escaped arrow leaves its cells empty; a flat flower in the garden's petal colours grows on the board's edge where it
// flew out, and several exits through one point make one bigger flower (the app since 10 Dec 2026).
const PETALS = { LAGOON: ["#5B9BFF", "#5CE1E6"], MEADOW: ["#3DBE7A", "#FF8FB1"] };
const DIRS = { "0,-1": 0, "1,0": 1, "0,1": 2, "-1,0": 3 }; // UP, RIGHT, DOWN, LEFT, in the engine's order
function rimGarden(gone, cols, rows, k, pal) {
  const at = new Map();
  gone.forEach((a) => {
    const [hc, hr] = a.p[a.p.length - 1], [qc, qr] = a.p[a.p.length - 2];
    const dx = Math.sign(hc - qc), dy = Math.sign(hr - qr), lane = dx ? hr : hc, key = `${dx},${dy},${lane}`;
    if (at.has(key)) { at.get(key).n++; return; }
    const x = dx > 0 ? cols + 0.12 : dx < 0 ? -0.12 : hc + 0.5, y = dy > 0 ? rows + 0.12 : dy < 0 ? -0.12 : hr + 0.5;
    at.set(key, { x: (x + 0.5) * k, y: (y + 0.5) * k, n: 1, rot: (hc * 29 + hr * 47) % 72, c: PETALS[pal][(lane + DIRS[`${dx},${dy}`]) % 2] });
  });
  return [...at.values()].map((q) => {
    const r = k * 0.3 * (q.n === 1 ? 1 : q.n === 2 ? 1.15 : 1.25);
    const five = (rad, extra) => [0, 1, 2, 3, 4].map((i) => `<circle cx="0" cy="${-r * 0.5}" r="${rad}" transform="rotate(${i * 72})" ${extra}/>`).join("");
    return `<g transform="translate(${q.x} ${q.y})"><g transform="rotate(${q.rot})">${five(r * 0.46, `fill="${q.c}" stroke="${P.ink}" stroke-opacity=".12" stroke-width="1"`)}${five(r * 0.46 - 0.5, `fill="${q.c}"`)}</g>` +
      `<circle r="${r * 0.3}" fill="#FFC94D"/><circle r="${r * 0.14}" fill="#fff" fill-opacity=".9"/></g>`;
  }).join("");
}
// The board alone. o: arrows, cols, rows, cell, pal.
function gardenBoard(o) {
  const live = o.arrows.filter((a) => a.s !== "gone"), gone = o.arrows.filter((a) => a.s === "gone");
  return board({ cols: o.cols, rows: o.rows, cell: o.cell, pad: o.cell / 2, arrows: live, acc: G[o.pal][2] })
    .replace("</svg>", rimGarden(gone, o.cols, o.rows, o.cell, o.pal) + "</svg>");
}
// The board on the game screen, in the middle of its free space. o: as above, and top and bottom of that space (dp).
function appBoard(o) {
  const top = Math.round((o.top + o.bottom - (o.rows + 1) * o.cell) / 2);
  return `<div class="bc" style="top:${top}px">${gardenBoard(o)}</div>`;
}
// Free space for the board: from 150 (or 228 under a coach tip) to 600; the praise zone (72 dp) and the dock follow.
const board47 = (gone, bottom = 600) => appBoard({ arrows: mark(L47, gone), cols: 7, rows: 9, cell: 42, top: 150, bottom, pal: "LAGOON" });
// On Home: a panel 118 dp high, less 6 dp of padding and 6 dp of inset on each side, for 3 rows and the rim: 23.5 dp cells.
const preview47 = (gone) => gardenBoard({ arrows: mark(PREVIEW, gone), cols: 7, rows: 3, cell: 23.5, pal: "LAGOON" });

// ---- The one flame of every streak: the shape of Icons.Filled.LocalFireDepartment.
const fireIcon = (size, color) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}">` +
  '<path d="M12 12.9l-2.13 2.09C9.31 15.55 9 16.28 9 17.06 9 18.68 10.35 20 12 20s3-1.32 3-2.94c0-.78-.31-1.52-.87-2.07L12 12.9z"/>' +
  '<path d="M16 6l-.44.55C14.38 8.02 12 7.19 12 5.3V2S4 6 4 13c0 2.92 1.56 5.47 3.89 6.86C7.33 19.07 7 18.1 7 17.06c0-1.32.52-2.56 1.47-3.5' +
  'L12 10.1l3.53 3.47c.95.93 1.47 2.17 1.47 3.5 0 1.02-.31 1.96-.85 2.75 1.89-1.15 3.29-3.06 3.71-5.3C20.52 10.97 18.79 7.62 16 6z"/></svg>';

module.exports = { L47, L47HUD, GONE47, PREVIEW, PREVIEW_GONE, rimGarden, gardenBoard, appBoard, board47, preview47, fireIcon };
