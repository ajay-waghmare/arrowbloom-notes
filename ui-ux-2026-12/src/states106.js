// Replays every board state of the 1.0.6 pictures with the app's own rule (CollisionDetector.kt): an arrow can leave when the
// straight line from its head to the edge of the board is empty. Prints, per picture, whether the cleared list can be
// reached, one legal order, and which remaining arrows are blocked. Usage: node states106.js   (exit code 1 if one fails)
const path = require("path");
const S = require("./shared106");
const D = require("./mock106d");
const cells = (p) => {
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b] = p[i], [c, d] = p[i + 1], n = Math.max(Math.abs(c - a), Math.abs(d - b));
    for (let j = i ? 1 : 0; j <= n; j++) out.push([a + Math.sign(c - a) * j, b + Math.sign(d - b) * j]);
  }
  return out;
};
// The id of the arrow in the way of a, or null. left: ids still on the board.
function blocker(a, arrows, left, cols, rows) {
  const n = a.p.length, [hc, hr] = a.p[n - 1], [qc, qr] = a.p[n - 2], dx = Math.sign(hc - qc), dy = Math.sign(hr - qr);
  for (let c = hc + dx, r = hr + dy; c >= 0 && r >= 0 && c < cols && r < rows; c += dx, r += dy) {
    const hit = arrows.find((b) => left.has(b.id) && cells(b.p).some(([x, y]) => x === c && y === r));
    if (hit) return hit.id;
  }
  return null;
}
// Escapes only free more space, so taking any free arrow of the list each time finds an order if there is one.
function replay(arrows, gone, cols, rows) {
  const left = new Set(arrows.map((a) => a.id)), todo = new Set(gone), order = [];
  for (;;) {
    const next = arrows.find((a) => todo.has(a.id) && blocker(a, arrows, left, cols, rows) === null);
    if (!next) break;
    todo.delete(next.id); left.delete(next.id); order.push(next.id);
  }
  const stay = arrows.filter((a) => left.has(a.id)), blocked = stay.map((a) => [a.id, blocker(a, arrows, left, cols, rows)]).filter((x) => x[1] !== null);
  return { ok: todo.size === 0, order, stuck: [...todo], left: stay.map((a) => a.id), blocked };
}
let bad = 0;
function overlap(arrows, cols, rows) { // two arrows on one cell, or a cell off the board, would make the replay worthless
  const seen = new Set();
  return arrows.some((a) => cells(a.p).some(([c, r]) => { const k = c + "," + r, x = seen.has(k) || c < 0 || r < 0 || c >= cols || r >= rows; seen.add(k); return x; }));
}
function report(name, arrows, gone, cols, rows, failed) {
  const r = replay(arrows, gone, cols, rows), full = replay(arrows, arrows.map((a) => a.id), cols, rows);
  const ok = r.ok && full.ok && !overlap(arrows, cols, rows) && (!failed || r.blocked.length > 0);
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: cleared ${gone.length} of ${arrows.length} [${gone.join(" ")}] reachable ${r.ok ? "yes, for example " + (r.order.join(" ") || "(none cleared)") : "NO, stuck " + r.stuck.join(" ")}` +
    ` · left [${r.left.join(" ")}] · blocked ${r.blocked.map(([a, b]) => `${a} by ${b}`).join(", ") || "none"} · whole board solvable ${full.ok ? "yes" : "NO"}${failed ? " · 0 hearts needs a blocked arrow" : ""}`);
}
for (const [name, gone] of Object.entries(S.GONE47)) report(name, S.L47, gone, 7, 9, name.startsWith("fail-"));
for (const [name, gone] of Object.entries(S.PREVIEW_GONE)) report(name + " (Home preview)", S.PREVIEW, gone, 7, 3, false);
const num = (l) => l.map((a, i) => ({ id: i + 1, p: a.p }));
report("level2-new-board", num(D.L2), [], 5, 6, false);
report("level3-new-board", num(D.L3), [], 5, 7, false);
// The cleared Level 47 in the celebration must have the exits of the board in play.
const src = require("fs").readFileSync(path.join(__dirname, "mock106b.js"), "utf8");
const exits = /const L47 = \{ cols: 7, rows: 9, ends: ends\("([^"]+)"/.exec(src)[1].split(" ").sort().join(" ");
const mine = S.L47.map((a) => { const n = a.p.length, [c, r] = a.p[n - 1], [x, y] = a.p[n - 2]; return (c > x ? "R" : c < x ? "L" : r > y ? "D" : "U") + c + "," + r; }).sort().join(" ");
if (exits !== mine) bad++;
console.log(`${exits === mine ? "ok  " : "FAIL"} cel-small-360x640: all 13 exits ${exits === mine ? "match" : "DIFFER from"} Level 47 in play`);
console.log(`\n${bad} with a problem`);
process.exit(bad ? 1 : 0);
