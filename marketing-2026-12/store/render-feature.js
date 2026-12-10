// Renders the feature-graphic options (feature-opt1/2/3.html) to 1024x500 PNGs next to them.
//   node render-feature.js                 all three
//   node render-feature.js 2               only feature-opt2
//   ICON=assets/icon-final.png node render-feature.js   use another icon (path relative to this folder)
// The icon path also lives at the top of each HTML (const ICON = ...); ICON here overrides it via ?icon=.
// Chrome: set CHROME to its path if it is not in the default Windows location.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const HERE = __dirname;
const only = process.argv[2];
const ids = only ? [only] : ['1', '2', '3'];
const profile = path.join(HERE, '.chrome');

for (const id of ids) {
  const html = path.join(HERE, `feature-opt${id}.html`);
  if (!fs.existsSync(html)) { console.error('missing', html); process.exit(2); }
  const out = path.join(HERE, `feature-opt${id}.png`);
  let url = 'file:///' + html.replace(/\\/g, '/');
  if (process.env.ICON) url += '?icon=' + encodeURIComponent(process.env.ICON);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    `--user-data-dir=${profile}`, '--force-device-scale-factor=1', '--window-size=1024,500',
    '--virtual-time-budget=4000', '--default-background-color=FFFFFFFF', `--screenshot=${out}`, url],
  { stdio: 'ignore', timeout: 90000 });
  const b = fs.readFileSync(out);
  console.log(path.basename(out), b.readUInt32BE(16) + 'x' + b.readUInt32BE(20), 'colour type', b[25],
    Math.round(b.length / 1024) + ' KB');
}
