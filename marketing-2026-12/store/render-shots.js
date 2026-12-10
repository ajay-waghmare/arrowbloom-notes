// Frames raw emulator captures as Google Play screenshots with shot-template.html and Chrome headless.
//
//   node render-shots.js <list.json> [--only 01-core,02-clear] [--out <dir>]
//
// list.json is either an array of shots or { "defaults": {...}, "out": "<dir>", "shots": [...] }. A shot:
//   { "name": "01-core",                       output file name (without .png)
//     "raw": "captures/phone/01-core.png",     raw capture, relative to the JSON file (or absolute)
//     "caption": "Tap. Slide. *Bloom.*",       5 words or fewer; *word* = garden accent colour
//     "subcaption": "Each arrow leaves along its own line",
//     "garden": "MEADOW",                      MEADOW ORCHARD LAGOON DUSK AURORA SAKURA BAMBOO AMBER MOONLIGHT DAILY
//     "device": "phone",                       phone (1080x1920) | tablet7 (1920x1080) | tablet10 (2560x1440)
//     "flowers": "left",                       optional: left | right | none (default alternates)
//     "showTo": 0.95 }                         optional: share of the capture height kept in view (default 0.95)
// Output: <out>/<name>.png, 24-bit PNG without alpha. "out" is relative to the JSON file.
// The script also lints every caption against the Play metadata rules and stops on a banned word.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const HERE = __dirname;
const TEMPLATE = path.join(HERE, 'shot-template.html');
const DEVICES = {
  phone: { canvas: 'portrait', w: 1080, h: 1920, scale: 1 },
  tablet7: { canvas: 'landscape', w: 1920, h: 1080, scale: 1 },
  tablet10: { canvas: 'landscape', w: 1920, h: 1080, scale: 4 / 3 }, // same layout, 2560x1440 pixels
};
// Google Play metadata policy: no rankings, prices, promotions or calls to action in store graphics.
const BANNED = /(#\s*1\b|\bnumber one\b|\bbest\b|\btop\b|\bfree\b|\bnew\b|\bsale\b|\bdiscount\b|\bdownload\b|\binstall\b|\bplay now\b|\baward|\b\d+\s*%\s*off\b|[$€£₹]|\bmillion\b|\bgame of the year\b)/i;

const args = process.argv.slice(2);
if (!args[0]) { console.error('usage: node render-shots.js <list.json> [--only a,b] [--out dir]'); process.exit(2); }
const listPath = path.resolve(args[0]);
const listDir = path.dirname(listPath);
const opt = (k) => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
const doc = JSON.parse(fs.readFileSync(listPath, 'utf8'));
const shots = Array.isArray(doc) ? doc : doc.shots;
const defaults = Array.isArray(doc) ? {} : (doc.defaults || {});
const outDir = path.resolve(listDir, opt('--out') || doc.out || 'out');
const only = opt('--only') ? opt('--only').split(',') : null;
fs.mkdirSync(outDir, { recursive: true });
const profile = path.join(HERE, '.chrome');

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 1, 4) !== 'PNG') throw new Error('not a PNG: ' + file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: b[25] };
}
const words = (t) => String(t || '').replace(/\*/g, '').trim().split(/\s+/).filter(Boolean).length;

let failed = 0;
shots.forEach((raw0, index) => {
  const s = Object.assign({}, defaults, raw0);
  if (only && !only.includes(s.name)) return;
  const dev = DEVICES[s.device || 'phone'];
  if (!dev) throw new Error(`${s.name}: unknown device ${s.device}`);
  for (const field of ['caption', 'subcaption']) {
    if (BANNED.test(s[field] || '')) { console.error(`${s.name}: ${field} breaks the Play metadata rules: "${s[field]}"`); failed++; return; }
  }
  if (words(s.caption) > 5) console.warn(`${s.name}: caption has ${words(s.caption)} words (aim for 5 or fewer)`);
  const rawFile = path.resolve(listDir, s.raw);
  if (!fs.existsSync(rawFile)) { console.error(`${s.name}: missing raw capture ${rawFile}`); failed++; return; }
  const size = pngSize(rawFile);
  const data = {
    raw: 'file:///' + rawFile.replace(/\\/g, '/'), rawW: size.w, rawH: size.h,
    caption: s.caption, subcaption: s.subcaption || '', garden: s.garden || 'MEADOW',
    canvas: dev.canvas, flowers: s.flowers || 'auto', index, showTo: s.showTo || 0,
  };
  const url = 'file:///' + TEMPLATE.replace(/\\/g, '/') + '#' + encodeURIComponent(JSON.stringify(data));
  const out = path.join(outDir, s.name + '.png');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (fs.existsSync(out)) fs.unlinkSync(out);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    `--user-data-dir=${profile}`, `--force-device-scale-factor=${dev.scale}`, `--window-size=${dev.w},${dev.h}`,
    '--virtual-time-budget=6000', '--allow-file-access-from-files', '--default-background-color=FFFFFFFF',
    `--screenshot=${out}`, url], { stdio: 'ignore', timeout: 120000 });
  if (!fs.existsSync(out)) { console.error(`${s.name}: Chrome wrote no PNG`); failed++; return; }
  const o = pngSize(out);
  const expW = Math.round(dev.w * dev.scale), expH = Math.round(dev.h * dev.scale);
  const ok = o.w === expW && o.h === expH && o.type === 2;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'BAD '} ${path.relative(HERE, out)}  ${o.w}x${o.h}  ${o.type === 2 ? 'RGB, no alpha' : 'colour type ' + o.type}` +
    `  ${Math.round(fs.statSync(out).size / 1024)} KB`);
});
if (failed) { console.error(failed + ' shot(s) failed'); process.exit(1); }
