// Checks the visible words of every 1.0.6 mock-up against the spec text: required strings must be present exactly,
// forbidden ones must be absent. Run it after shots106.js. Usage: node check106.js
// It reads the rendered HTML in ../out/shot-<name>.html and expects the PNG in ../../specs-1.0.6/img/<name>.png.
const fs = require("fs");
const path = require("path");
const HTML = path.join(__dirname, "..", "out");
const PNG = process.env.SHOT_OUT || path.join(__dirname, "..", "..", "specs-1.0.6", "img");

// name: [group, required[], forbidden[] (strings or RegExp)]
const T = {
  "home-continue": ["a", ["Continue Level 47", "Continue", "Daily Bloom #48", "7 of 20 in this garden", "1,240"], ["Play Level 47", /Play today/, "Repair streak"]],
  "home-repair": ["a", ["Play yesterday's Bloom to keep your 11-day streak.", "Repair streak", "Play today instead", "Daily Bloom #48", "Play Level 47"], [/Play today(?! instead)/, "You missed yesterday"]],
  "calendar-repair": ["a", ["11-day streak", "Play yesterday's Bloom to keep your 11-day streak.", "Repair streak", "Play today instead", "December 2026"], ["1 shield ready", "0-day streak", "Play Daily Bloom #48", /Play today(?! instead)/]],
  "new-streak-confirm": ["a", ["Start a new streak?", "If you clear today's Bloom first, your streak starts again at 1.", "Repair streak", "Play today"], []],
  "settings-106": ["a", ["Send feedback", "Rate Arrow Bloom", "Privacy policy", "Help and more", "Sound", "Comfort"], ["Reminders", "Daily Bloom reminder", "7:00 PM"]],

  "cel-small-360x640": ["b", ["Next level", "Replay", "Home", "Lagoon · Level 47"], ["2× coins", "2x coins"]],
  "cel-daily-open": ["b", ["Daily Bloom is open", "Play today's bloom and start your streak.", "Next level", "Play today", "Replay", "Home", "Meadow · Level 3"], ["2× coins", "2x coins"]],
  "cel-daily-done-today": ["b", ["Done today. See you tomorrow!", "12-day streak", "Share"], ["2× coins", "Streak saved!"]],
  "cel-streak-saved": ["b", ["Streak saved!", "12-day streak", "Play today's Bloom", "Calendar", "Home"], ["Replay", "Share", "Done today. See you tomorrow!"]],
  "cel-replay-no-coins": ["b", ["Next level", "Replay", "Home", "Lagoon · Level 46"], ["New best", "+0", "2× coins"]],

  "fail-nothing": ["c", ["Have another go!", "Look for an arrow with a clear path.", "1,240", "Retry the board", "Home"], ["Revive", "Keep your progress", "Revives left", "You cleared", "0/13"]],
  "fail-start-no-revive": ["c", ["Have another go!", "2/13", "You cleared 2 of 13 arrows", "90", "Retry the board", "Home"], ["Revive", "Keep your progress", "Revives left", "Need 150 coins"]],
  "fail-good-revive": ["c", ["Good start!", "6/13", "You cleared 6 of 13 arrows", "1,240", "Retry the board", "150 · Revive", "Home", "Revives left on this board: 3"], ["Keep your progress with a revive", "Revive +2"]],
  "fail-close-revive": ["c", ["So close!", "11/13", "You cleared 11 of 13 arrows", "1,240", "Keep your progress with a revive", "150 · Revive", "Retry the board", "Home", "Revives left on this board: 3"], ["Revive +2"]],
  "restart-confirm": ["c", ["Start this board again?", "The arrows you cleared will come back.", "Keep playing", "Start again", "Level 47"], []],
  "hint-offer-coins": ["c", ["Need another hint?", "Get 1 hint with 80 coins.", "1 Hint · 80 Coins", "Not now"], ["Watch a short video", "Each new board starts"]],
  "hint-offer-no-coins": ["c", ["Need another hint?", "Each new board starts with 3 free hints. Clear boards to earn coins.", "Not now"], ["Watch a short video", "Get 1 hint with"]],

  "board-hint-free-tag": ["d", ["3 free", "Level 47", "Lagoon · 7 of 20"], ["Excellent!"]],
  "board-after-revive": ["d", ["+2 hearts restored! Keep going", "Level 47"], ["3 free"]],
  "dock-labels-larger-text": ["d", ["Hint", "Grid", "Restart", "3 free", "×8", "Level 47"], ["Chain ×8"]],
  "level2-new-board": ["d", ["Level 2", "Meadow · 2 of 20", "You have three hearts.", "Tapping a blocked arrow costs one. Look before you tap."], []],
  "level3-new-board": ["d", ["Level 3", "Meadow · 3 of 20", "Stuck? Tap the bulb.", "It lights an arrow that can fly out. A hint costs one star."], []],
};

const ENT = { "&amp;": "&", "&#39;": "'", "&apos;": "'", "&quot;": '"', "&nbsp;": " ", "&middot;": "·", "&times;": "×", "&rsquo;": "’", "&lsquo;": "‘", "&hellip;": "…", "&lt;": "<", "&gt;": ">" };
function texts(html) {
  let s = html.replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "");
  const dec = (x) => x.replace(/&[a-z#0-9]+;/gi, (m) => ENT[m] !== undefined ? ENT[m] : m).replace(/\s+/g, " ");
  return [dec(s.replace(/<[^>]+>/g, "")), dec(s.replace(/<[^>]+>/g, " "))];
}
let bad = 0, seen = 0;
for (const [name, [g, req, forb]] of Object.entries(T)) {
  const f = path.join(HTML, "shot-" + name + ".html");
  const png = path.join(PNG, name + ".png");
  if (!fs.existsSync(f) || !fs.existsSync(png)) { console.log(`MISSING  ${name}  (${fs.existsSync(f) ? "html ok" : "no html"}, ${fs.existsSync(png) ? "png ok" : "no png"})`); bad++; continue; }
  seen++;
  const [a, b] = texts(fs.readFileSync(f, "utf8"));
  const has = (x) => x instanceof RegExp ? (x.test(a) || x.test(b)) : (a.includes(x) || b.includes(x));
  const miss = req.filter((x) => !has(x)), extra = forb.filter((x) => has(x));
  const curly = /[’‘]/.test(a) ? ["curly apostrophe used"] : [];
  if (miss.length || extra.length || curly.length) { bad++; console.log(`FAIL     ${name}` + (miss.length ? `\n           missing: ${miss.map((x) => JSON.stringify(x)).join(", ")}` : "") + (extra.length ? `\n           must not show: ${extra.map(String).join(", ")}` : "") + (curly.length ? `\n           ${curly[0]}` : "")); }
  else console.log(`ok       ${name}`);
}
// Pictures that exist but are not in the table.
if (fs.existsSync(PNG)) for (const p of fs.readdirSync(PNG)) { if (!/\.png$/.test(p)) continue; const n = p.replace(/\.png$/, ""); if (!T[n]) console.log(`EXTRA    ${p} (not in the table)`); }
console.log(`\n${seen} of ${Object.keys(T).length} pictures found, ${bad} with a problem`);
process.exit(bad ? 1 : 0);
