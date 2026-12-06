// Builds three separate design files, one per UI direction (A, B, C). Each draws the same sixteen screens with the same
// data, so Ajay can compare them like for like and approve one (6 Dec 2026, evening: "PDF is not clear with A, B and C
// UI/UX. Create separate files for all 3 and let me know, I will approve"). Claude draws; Gemini builds the chosen one.
// Usage: node directions.js [--png]. Output: out/direction-X.html, ../directions/ArrowBloom-UI-X-*.pdf and, with --png,
// out/png-dir/X-N.png (one PNG per page, to check by eye). Needs Chrome (CHROME overrides the path).
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const K = require("./kit");
const S = require("./screens");
const { P, G } = K;
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = path.join(__dirname, "..", "out"), PDFS = path.join(__dirname, "..", "directions"), PNG = path.join(OUT, "png-dir");
const WANT_PNG = process.argv.includes("--png");

const DIRS = [
  { id: "A", slug: "A-closest-to-the-screenshots", name: "Closest to the screenshots", acc: G.LAGOON[2],
    bg: `linear-gradient(135deg,#FFFFFF,#F3F6FD 55%,${G.LAGOON[0]})`,
    idea: "The genre's look, kept close: a near-white page, the board straight on it, soft chips and round buttons without labels. Our garden colours, flowers and word art stay.",
    traits: ["Near-white page with only a hint of the garden colour; cards without borders.",
      "The board sits straight on the page, with no card: the most open board of the three.",
      "Thin lines with sharp corners; a dotted line shows where a pressed arrow will fly.",
      "Soft tinted chips: ‘↗ 5’, hearts, a filled ‘Chain ×8’.",
      "Hint, Grid and Restart: round buttons with icons only.",
      "‘Excellent!’ sits low, between the board and the buttons.",
      "Clear: full screen in the garden colour; one white card holds the board, coins, New best and the chest bar; 2× coins, Replay and Home are small buttons."],
    pros: ["Feels familiar to players of other arrow games.", "The calmest game screen: nothing but the board.",
      "The board drawing stays closest to today's code (thin lines, sharp corners)."],
    cons: ["On blue Lagoon the clear screen comes closest to the other game's look (copyright note 03).",
      "Buttons without labels are harder for first-time and older players.", "Thin lines are harder to see on small phones.",
      "The specs and their images are drawn in B: S1, S3, S4, S5, S7 and S8 get new pictures first."],
    note: {
      first: "A: boards sit straight on a near-white page; the game buttons have icons only.",
      game: "A: soft tinted chips, the board with no card, ‘Excellent!’ low under the board, three icon-only buttons. A blocked tap shows no words: the Hint button glows.",
      moments: "A: the clear is full screen in the garden colour, with the board and the rewards on one white card.",
      meta: "A: the same lists on borderless cards over a near-white page, with tinted pills.",
      more: "A: flat cards and tinted pills. The lock screen is the same in all three.",
      tablet: "A: the board straight on the page with ‘Excellent!’ under it; soft chips and icon-only buttons on the right." } },
  { id: "B", slug: "B-bloom-identity", name: "Bloom identity", acc: G.MEADOW[2],
    bg: `linear-gradient(135deg,${G.MEADOW[0]},${P.paper} 45%,${G.LAGOON[0]})`,
    idea: "Our own look: the garden's tint behind everything, the board on a white card, round labelled buttons, and a full-screen clear where the cleared board turns into a little garden.",
    traits: ["The garden's tint fills every page; cards and the board card are white with a fine garden-coloured edge.",
      "Thick, round-capped lines with rounded bends; a flower where each arrow escaped.",
      "Soft chips: ‘5 left’, hearts, a filled ‘Chain ×8’.",
      "‘Excellent!’ sits above the board, never over an arrow.",
      "Hint (with its count), Grid and Restart: 64 dp round buttons with labels.",
      "A blocked tap shows a tip about the free arrow, never a word about the mistake.",
      "Clear: full screen in the garden colour; the board turns into a little garden of stems and flowers; a see-through reward card and a white Next level."],
    pros: ["The most ‘Arrow Bloom’: nobody mistakes it for another game.", "The biggest moment on a clear.",
      "Ready to build: the specs S1–S8 and their sixteen images are already drawn in B."],
    cons: ["The most new drawing work for Gemini: round lines and the board that turns into a garden.",
      "The tinted page is busier than A's near-white one."],
    note: {
      first: "B: every screen sits on its garden's tint; boards are on white cards, with thick round lines.",
      game: "B: soft chips, ‘Excellent!’ above the board, the board on a white card, labelled Hint, Grid and Restart. A blocked tap shows a tip, not a word about the mistake.",
      moments: "B: the clear is full screen in the garden colour, and the cleared board becomes a little garden.",
      meta: "B: white cards with a fine garden-coloured edge on the garden's tint.",
      more: "B: the same cards and pills. The lock screen is the same in all three.",
      tablet: "B: the board card on the left with ‘Excellent!’ above it; chips and labelled buttons on the right." } },
  { id: "C", slug: "C-every-age", name: "Every age", acc: G.DUSK[2],
    bg: `linear-gradient(135deg,${G.LAGOON[0]},${P.paper} 50%,#FFF6E0)`,
    idea: "Made for the widest age range: one clear status bar, round white buttons with labels, and a light clear screen that reads like a scorecard.",
    traits: ["One white status bar: ‘5 left’ | hearts | ‘Chain ×8’.",
      "Round white back and settings buttons; in the menus the active tab is filled.",
      "The board on a white card; ‘Excellent!’ above it.",
      "Two big labelled buttons, Hint and Grid, on a soft wave; Restart moves into the game's ⚙ menu.",
      "A blocked tap shows a banner: ‘Blocked · 1 heart left’.",
      "Clear: a light screen with ‘No hearts lost’ and ‘No hints’ ticks, a small board card with a ‘Perfect bloom’ badge, one reward card, a filled Next level, outlined Replay and Home."],
    pros: ["The easiest to read: every number and button has a word.", "The fewest game buttons (two).",
      "The clear screen explains the reward step by step."],
    cons: ["The light clear screen is calmer, so the big moment is smaller.",
      "The ‘Blocked’ banner puts a word on a mistake (principle 4: fail kindly).", "Restart is one tap further away.",
      "The specs and their images are drawn in B: S1, S3, S4, S5, S7 and S8 get new pictures first."],
    note: {
      first: "C: the status sits in one white bar; buttons are round, white and labelled; the game buttons sit on a soft wave.",
      game: "C: one status bar (‘5 left’ | hearts | chain), round white back and settings, labelled Hint and Grid. A blocked tap shows a ‘Blocked’ banner.",
      moments: "C: the clear is a light screen that reads like a scorecard: ticks, a small board with a badge, one reward card.",
      meta: "C: white cards with a clearer edge; the active tab is filled.",
      more: "C: outlined second buttons and a filled active tab. The lock screen is the same in all three.",
      tablet: "C: the board card on the left; the white status bar and the labelled buttons on the right." } },
];

// What each screen does: the same in all three directions.
const CAP = {
  day0: ["A live board: the first tap happens before any menu.", "One button: Play Level 1."],
  l1: ["One line of coaching and one glowing arrow.", "Level 1 cannot be failed."],
  firstWin: ["Stars, coins and the chest bar from the very first board.", "No 2× coins ad before Level 3."],
  home: ["Coins, hints and streak at the top.", "Garden card: level, star ring, chest bar, one Play button.", "Daily Bloom, Lucky chest and quests below."],
  board: ["‘Excellent!’ with the voice on a ×8 chain.", "The pressed arrow shows where it will fly."],
  stuck: ["The arrow bumps back and a heart breaks.", "The Hint button glows; the free arrow pulses."],
  outcome: ["Five stars, the checks, coins, New best and the chest bar.", "Next level is the big button; 2× coins is the player's choice."],
  fail: ["Progress ring: 11 of 13 cleared.", "Revive by ad or 150 coins; Retry is free."],
  gardenDone: ["Twenty levels drawn as a bed of flowers; the 100★ chest opens.", "The next garden in its own colours."],
  gardens: ["Opens at the current garden; chest track 15–100★.", "The next garden is teased in its colours."],
  calendar: ["Streak with shield status.", "Cleared days bloom; one button to play."],
  quests: ["Today and Achievements tabs.", "A bar and a reward on every quest; Claim when done."],
  shop: ["Style preview on a real board.", "Six styles with prices; real-money prices shown plainly."],
  settings: ["New: Voice praise, Reduce motion, Larger text.", "Sound, Music and Voice are separate switches."],
  lock: ["One message a day at most.", "Daily, chest nudge or win-back."],
};
const SECTIONS = [
  ["first", "First session: day 0, Level 1, the first win", [["Day 0, first launch", "day0"], ["Level 1 coach", "l1"], ["First win", "firstWin"]]],
  ["game", "Home and the board", [["Home, returning player", "home"], ["Board in play", "board"], ["Blocked tap and hint", "stuck"]]],
  ["moments", "The moments: clear, fail, garden complete", [["Board cleared", "outcome"], ["Fail: so close", "fail"], ["Garden complete", "gardenDone"]]],
  ["meta", "Gardens, Daily Bloom and quests", [["Gardens", "gardens"], ["Daily Bloom calendar", "calendar"], ["Quests", "quests"]]],
  ["more", "Shop, settings and messages", [["Shop", "shop"], ["Settings", "settings"], ["Notifications (one a day at most)", "lock"]]],
];

const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const box = (h, inner, cls = "") => `<div class="box ${cls}">${h ? `<h3>${h}</h3>` : ""}${inner}</div>`;
const scr = (items, zoom = 0.62) => `<div class="screens">${items.map(([t, key]) => `<div class="scol">${S[key]().replace("zoom:0.6", "zoom:" + zoom)}<div class="cap"><h3>${t}</h3>${ul(CAP[key])}</div></div>`).join("")}</div>`;
const OVERFLOW = `<script>addEventListener('load',()=>{const q=new URLSearchParams(location.search).get('p');if(q)document.querySelectorAll('.page').forEach((e,i)=>{if(i+1!=q)e.remove()});const r=[];document.querySelectorAll('.page').forEach((p,i)=>{const pb=p.getBoundingClientRect();let m=0;p.querySelectorAll('*').forEach(e=>{if(e.closest('.foot'))return;const b=e.getBoundingClientRect();if(b.height>0&&b.width>0)m=Math.max(m,b.bottom-pb.top)});if(m>pb.height-20)r.push((i+1)+':+'+Math.round(m-pb.height+20)+'px')});document.body.setAttribute('data-overflow',r.join(' ')||'none')})</script>`;

function build(x) {
  K.setDir(x.id);
  let n = 0;
  const page = (sec, title, lede, body, style = "") => {
    n++;
    return `<section class="page" style="--acc:${x.acc};${style}"><div class="kick"><span><b>Direction ${x.id}</b> &nbsp;·&nbsp; ${x.name} &nbsp;·&nbsp; ${sec}</span><span>Arrow Bloom 1.1.0 · for Ajay's choice · 6 Dec 2026</span></div>` +
      `${title ? `<h1>${title}</h1>` : ""}${lede ? `<p class="lede">${lede}</p>` : ""}${body}` +
      `<div class="foot"><span>The same sixteen screens and data in A, B and C; only the look changes. Claude draws · Gemini builds the chosen one · Ajay approves.</span><span>${x.id} · ${n}</span></div></section>`;
  };
  const pages = [];
  const z = (s, v) => s.replace("zoom:0.6", "zoom:" + v);
  pages.push(page("Cover", "", "", `<div style="display:flex;gap:22px;margin-top:8px">
  <div style="flex:1;min-width:0">
    <div style="display:flex;align-items:flex-end;gap:14px"><div style="font:900 104px/0.9 Nunito;color:var(--acc)">${x.id}</div><div><div class="small" style="font-weight:700;text-transform:uppercase;letter-spacing:.08em">UI direction ${x.id} of 3</div><h1 style="margin:2px 0 0;font-size:30px">${x.name}</h1></div></div>
    <p class="lede" style="font-size:13.5px;margin-top:10px">${x.idea}</p>
    ${box(`What makes it ${x.id}`, ul(x.traits), "t")}
    <div class="cols c2" style="margin-top:8px">${box("Same in all three files", "<p class='small' style='margin:0'>The sixteen screens, the flows, the sound and the words. The numbers match too: Level 47 in Lagoon, 5 arrows left, 3 hearts, a ×8 chain, 29 of 30 stars to the chest. Only the look changes.</p>")}${box("How to choose", "<p class='small' style='margin:0'>Reply with A, B or C. A mix works too, for example ‘C, with A's board’. Until then Gemini works only on S0 (store media); S1–S8 wait for your choice.</p>")}</div>
  </div>
  <div style="flex:none;width:590px">
    <div style="display:flex;gap:10px;align-items:flex-start">
      <div style="margin-top:22px">${z(S.board(), 0.5)}</div><div>${z(S.stuck(), 0.5)}</div><div style="margin-top:34px">${z(S.outcome(), 0.5)}</div></div>
    <div class="cols c2" style="margin-top:10px">${box("Why pick it", ul(x.pros))}${box("What to weigh", ul(x.cons))}</div>
  </div></div>`, `background:${x.bg}`));
  SECTIONS.forEach(([key, title, items]) => pages.push(page("Screens", title, x.note[key], scr(items))));
  pages.push(page("Screens", "Tablets and large screens", x.note.tablet, `<div style="display:flex;gap:16px;align-items:flex-start"><div>${S.tablet().replace("zoom:0.5", "zoom:0.52")}</div><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px">
  ${box("Layout rules (all three)", ul(["Width 600 dp or more: board left, panel right (level, hearts, chain, chest bar, buttons).", "Portrait phones keep the single column.", "The board scales to the height; zoom still works.", "Edge-to-edge with proper insets (the Android 15 advisory)."]), "t")}
  ${box(`In ${x.id}`, ul(x.traits.slice(0, 3)), "t")}</div></div>`));
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Arrow Bloom UI direction ${x.id}: ${x.name} (6 Dec 2026)</title><style>${K.CSS}${K.DIRCSS[x.id]}</style></head><body>${pages.join("\n")}${OVERFLOW}</body></html>`;
  const file = path.join(OUT, `direction-${x.id}.html`);
  fs.writeFileSync(file, html, "utf8");
  return { file, count: pages.length };
}

const chrome = (args, timeout = 120000) => spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", ...args], { encoding: "utf8", timeout });
fs.mkdirSync(PDFS, { recursive: true });
fs.mkdirSync(PNG, { recursive: true });
for (const x of DIRS) {
  const { file, count } = build(x);
  const url = "file:///" + file.replace(/\\/g, "/");
  const ud = "--user-data-dir=" + path.join(OUT, ".chrome-dir");
  const dom = chrome([ud, "--virtual-time-budget=5000", "--dump-dom", url]);
  const ov = ((dom.stdout || "").match(/data-overflow="[^"]*"/) || ["data-overflow=unknown"])[0];
  if (WANT_PNG) {
    for (let p = 1; p <= count; p++) {
      chrome([ud, "--virtual-time-budget=4000", "--force-device-scale-factor=1.25", "--window-size=1123,794", "--screenshot=" + path.join(PNG, `${x.id}-${p}.png`), url + "?p=" + p]);
    }
  }
  const pdf = path.join(PDFS, `ArrowBloom-UI-${x.slug}.pdf`);
  const r = chrome([ud, "--force-color-profile=srgb", "--virtual-time-budget=5000", "--print-to-pdf=" + pdf, "--no-pdf-header-footer", url], 240000);
  console.log(`${x.id}: pages=${count} overflow ${ov} pdf ${r.status === 0 ? "ok" : "FAIL"} -> ${path.basename(pdf)}`);
}
K.setDir("A"); // back to the default
