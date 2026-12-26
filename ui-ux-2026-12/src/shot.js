// Renders one phone mock-up (house style A, the kit default) to a PNG at 2x and checks it for cut or off-screen text.
// 1 px = 1 dp. Usage from a mock file:
//   const { shot } = require("./shot");
//   shot("home-repair", html);                       // 360 x 800 dp screen
//   shot("cel-small", html, { h: 640 });             // 360 x 640 dp screen
//   shot("x", html, { css: ".a-thing{...}" });       // extra CSS for this picture
// Output: <out>/<name>.png, where <out> is SHOT_OUT or ../out/png. The HTML is kept at ../out/shot-<name>.html.
// Returns { ok, clip } where clip is "none" or a list of what is cut. Needs Chrome (CHROME overrides the path).
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const K = require("./kit");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const TMP = path.join(__dirname, "..", "out"); // HTML lives here so that ../assets/fonts resolves
const OUT = process.env.SHOT_OUT || path.join(TMP, "png");
const UD = path.join(TMP, ".chrome-shots"); // one Chrome profile per project folder, so parallel runs do not clash

// Marks text that is cut by its box or falls outside the screen. Decorative layers (.lay, .spr, [data-deco]) are skipped.
const CHECK = `<script>
window.addEventListener("load", function () {
  var scr = document.querySelector(".scr") || document.querySelector(".tscr");
  var R = scr.getBoundingClientRect(), bad = [];
  var own = function (e) { for (var i = 0; i < e.childNodes.length; i++) { var n = e.childNodes[i]; if (n.nodeType === 3 && n.textContent.trim()) return true; } return false; };
  scr.querySelectorAll("*").forEach(function (e) {
    if (e.closest(".lay,.spr,[data-deco],.sb,.gest")) return;
    if (e.closest("svg") && e.tagName.toLowerCase() !== "svg") return;
    var r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
    var isSvg = e.tagName.toLowerCase() === "svg";
    if (!isSvg && !own(e)) return;
    var label = isSvg ? "picture " + Math.round(r.width) + "x" + Math.round(r.height) : JSON.stringify(e.textContent.trim().slice(0, 28));
    if (r.left < R.left - 1 || r.right > R.right + 1 || r.top < R.top - 1 || r.bottom > R.bottom + 1)
      bad.push("off screen: " + label + " (" + Math.round(r.left - R.left) + "," + Math.round(r.top - R.top) + " to " + Math.round(r.right - R.left) + "," + Math.round(r.bottom - R.top) + ")");
    if (!isSvg) {
      var cs = getComputedStyle(e);
      if (cs.overflowX !== "visible" && e.scrollWidth > e.clientWidth + 1) bad.push("cut sideways: " + label);
      if (cs.overflowY !== "visible" && e.scrollHeight > e.clientHeight + 1) bad.push("cut in height: " + label);
      if (parseFloat(cs.fontSize) < 12) bad.push("text under 12 dp (" + cs.fontSize + "): " + label);
    }
  });
  document.documentElement.setAttribute("data-clip", bad.length ? bad.join(" | ") : "none");
});
</script>`;

function shot(name, html, o = {}) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(TMP, { recursive: true });
  const scrH = o.h || 800;
  const sizeCss = scrH === 800 ? "" : `.ph{height:${scrH + 20}px}.scr{height:${scrH}px}`;
  const body = String(html).replace(/zoom:0\.[0-9]+/, "zoom:1");
  const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${K.CSS}${K.DIRCSS[K.dir()]} html,body{background:#fff;margin:0} .ph,.tab{box-shadow:none}${sizeCss}${o.css || ""}</style></head><body>${body}${CHECK}</body></html>`;
  const f = path.join(TMP, "shot-" + name + ".html");
  fs.writeFileSync(f, doc, "utf8");
  const url = "file:///" + f.replace(/\\/g, "/");
  const w = o.w || 380, h = scrH + 20;
  const base = ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--user-data-dir=" + UD, "--virtual-time-budget=3000", `--window-size=${w},${h}`];
  const png = path.join(OUT, name + ".png");
  const r = spawnSync(CHROME, [...base, "--force-device-scale-factor=2", "--screenshot=" + png, url], { encoding: "utf8", timeout: 90000 });
  const d = spawnSync(CHROME, [...base, "--dump-dom", url], { encoding: "utf8", timeout: 90000, maxBuffer: 64 * 1024 * 1024 });
  const m = /data-clip="([^"]*)"/.exec(d.stdout || "");
  const clip = m ? m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&") : "unknown";
  const ok = r.status === 0 && fs.existsSync(png);
  console.log(`${name}: ${ok ? "png ok" : "PNG FAILED " + (r.stderr || "").slice(-200)} · clip: ${clip}`);
  return { ok, clip, png };
}

// Runs every screen of a mock module: { SCREENS: { name: () => html }, OPTS: { name: { h, css } }, CSS: "shared css" }.
function runAll(mod, only) {
  const out = {};
  for (const [name, fn] of Object.entries(mod.SCREENS)) {
    if (only && only.length && !only.includes(name)) continue;
    const o = Object.assign({}, (mod.OPTS || {})[name] || {});
    o.css = (mod.CSS || "") + (o.css || "");
    out[name] = shot(name, fn(), o);
  }
  return out;
}

module.exports = { shot, runAll };
