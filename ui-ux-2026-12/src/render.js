// Prints out/flows-sound-uiux.html to PDF with Chrome headless. Usage: node render.js [output.pdf]
// Set CHROME if Chrome is not installed in its default place.
const { spawnSync } = require("child_process");
const path = require("path");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const input = path.join(__dirname, "..", "out", "flows-sound-uiux.html");
const output = path.resolve(process.argv[2] || path.join(__dirname, "..", "ArrowBloom-Flows-Sound-UIUX-2026-12-06.pdf"));
const url = "file:///" + input.replace(/\\/g, "/");
const args = ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--force-color-profile=srgb",
  "--user-data-dir=" + path.join(__dirname, "..", "out", ".chrome"), "--virtual-time-budget=4000",
  "--print-to-pdf=" + output, "--no-pdf-header-footer", url];
const r = spawnSync(CHROME, args, { encoding: "utf8", timeout: 240000 });
if (r.status !== 0) { console.error((r.stderr || "").slice(-800)); process.exit(r.status || 1); }
console.log("pdf -> " + output);
