// Renders every Arrow Bloom 1.0.6 mock-up (house style A) to ../../specs-1.0.6/img/<name>.png and checks each for
// cut or off-screen text. Usage: node shots106.js [name ...]     Needs Chrome (CHROME overrides the path).
// The screens live in mock106a.js (Home, Calendar, Settings), mock106b.js (after a win), mock106c.js (sheets over the
// board) and mock106d.js (the board); shared106.js holds what more than one of them uses.
const path = require("path");
process.env.SHOT_OUT = process.env.SHOT_OUT || path.join(__dirname, "..", "..", "specs-1.0.6", "img");
const { runAll } = require("./shot");
const only = process.argv.slice(2);
let bad = 0, n = 0;
for (const g of ["a", "b", "c", "d"]) {
  const r = runAll(require("./mock106" + g), only);
  for (const v of Object.values(r)) { n++; if (!v.ok || v.clip !== "none") bad++; }
}
console.log(`\n${n} pictures, ${bad} with a render or clip problem`);
process.exit(bad ? 1 : 0);
