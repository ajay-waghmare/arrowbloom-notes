// Renders each approved screen (direction A, the kit default) to its own PNG for the build specs: ../../specs-1.1.0/img/<name>.png.
// Usage: node shots.js. Needs Chrome (CHROME overrides the path). Phones at 1 px = 1 dp, saved at 2x.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const K = require("./kit");
const S = require("./screens");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const outDir = path.join(__dirname, "..", "..", "specs-1.1.0", "img");
const tmp = path.join(__dirname, "..", "out"); // same folder as the PDF HTML, so ../assets/fonts resolves
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmp, { recursive: true });
const names = ["day0", "home", "board", "stuck", "outcome", "l1", "firstWin", "fail", "gardens", "gardenDone", "calendar", "quests", "shop", "settings", "lock", "tablet"];
for (const n of names) {
  const isTab = n === "tablet";
  const html = S[n]().replace(/zoom:0\.[0-9]+/, "zoom:1");
  const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${K.CSS}${K.DIRCSS[K.dir()]} html,body{background:#fff;margin:0} .ph,.tab{box-shadow:none}</style></head><body>${html}</body></html>`;
  const f = path.join(tmp, "shot-" + n + ".html");
  fs.writeFileSync(f, doc, "utf8");
  const w = isTab ? 1300 : 380, h = 820;
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--force-device-scale-factor=2",
    "--user-data-dir=" + path.join(tmp, ".chrome-shots"), "--virtual-time-budget=3000", `--window-size=${w},${h}`,
    "--screenshot=" + path.join(outDir, n + ".png"), "file:///" + f.replace(/\\/g, "/")], { encoding: "utf8", timeout: 60000 });
  console.log(n, r.status === 0 ? "ok" : "FAIL " + (r.stderr || "").slice(-200));
}
