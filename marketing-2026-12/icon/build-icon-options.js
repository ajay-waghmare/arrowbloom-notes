#!/usr/bin/env node
// Builds the "pick your Arrow Bloom icon" PDF from icon-options.json (Claude, 10 Dec 2026).
// Usage: node build-icon-options.js <dir> [config.json]   (dir holds the config, the concept folders, current-icon.png, the sheet)
// Writes <dir>/<cfg.html or icon-options.html> and <dir>/<cfg.pdf or ArrowBloom-Icon-Options-2026-12-10.pdf> with Chrome headless.
// Round 2 (gameplay icons): node build-icon-options.js . icon-options-v2.json
"use strict";
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const dir = path.resolve(process.argv[2] || ".");
const cfg = JSON.parse(fs.readFileSync(path.join(dir, process.argv[3] || "icon-options.json"), "utf8"));
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const FONTS = cfg.fontsDir; // URL (relative is fine) of the folder with Nunito-var.woff2 and Inter-var.woff2
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const all = cfg.concepts, top = all.filter((c) => c.top);
const icon = (c, px, shape) => `<div class="ic ${shape || "rr"}" style="width:${px}px;height:${px}px"><img src="${c.png}"></div>`;
const tag = (c) => c.recommended ? `<span class="rec">Recommended</span>` : c.badge ? `<span class="rec" style="background:linear-gradient(90deg,#5DAF80,#237A4B)">${esc(c.badge)}</span>` : "";

const css = `
@font-face{font-family:Nunito;src:url('${FONTS}/Nunito-var.woff2');font-weight:200 1000}
@font-face{font-family:Inter;src:url('${FONTS}/Inter-var.woff2');font-weight:100 900}
@page{size:A4 landscape;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,Arial,sans-serif;color:#1D2A4D}
.pg{width:297mm;height:210mm;padding:14mm 16mm;page-break-after:always;overflow:hidden;position:relative;
  background:linear-gradient(180deg,#FDE8EF 0%,#FFFFFF 55%)}
h1{font-family:Nunito;font-weight:900;font-size:30px;margin:0 0 4px}
h2{font-family:Nunito;font-weight:900;font-size:22px;margin:0 0 10px}
.sub{font-size:13px;color:#4A5578;margin:0 0 14px;max-width:250mm;line-height:1.45}
.ic{overflow:hidden;display:inline-block;flex:none;background:#fff;box-shadow:0 2px 6px rgba(29,42,77,.18)}
.ic img{width:100%;height:100%;display:block}
.rr{border-radius:22%}.cir{border-radius:50%}.sq{border-radius:34%}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px 12px}
.cell{background:#fff;border-radius:16px;padding:10px;text-align:center;box-shadow:0 4px 14px rgba(181,43,101,.08)}
.cell.r{outline:3px solid #F25A2C}
.cell .nm{font-family:Nunito;font-weight:900;font-size:14px;margin-top:6px}
.cell .id{font-size:10px;color:#7A84A3}
.cell .sc{font-size:11px;color:#4A5578;margin-top:2px}
.rec{display:inline-block;background:linear-gradient(90deg,#FFC98A,#F25A2C);color:#fff;font-weight:800;font-size:10px;
  padding:2px 8px;border-radius:10px;margin-top:4px}
.row{display:flex;gap:18px;align-items:flex-start}
.list{background:#fff;border-radius:14px;padding:6px 12px;width:128mm;box-shadow:0 4px 14px rgba(29,42,77,.08)}
.li{display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid #EEF0F5}
.li:last-child{border-bottom:none}
.li .t{font-weight:600;font-size:14px}.li .d{font-size:11px;color:#6B7491}.li .s{font-size:11px;color:#6B7491}
.home{border-radius:18px;padding:14px 12px;width:84mm;display:grid;grid-template-columns:repeat(4,68px);gap:12px 4px;justify-content:center;justify-items:center}
.home .lb{font-size:9px;margin-top:4px;text-align:center;width:68px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dark{background:linear-gradient(160deg,#1B2440,#3B2A5C)}.dark .lb{color:#fff}
.light{background:linear-gradient(160deg,#E2EEFD,#FDE8EF)}.light .lb{color:#1D2A4D}
.ph{width:48px;height:48px;border-radius:22%;display:inline-block}
.det{display:grid;grid-template-columns:200px 1fr;gap:18px;align-items:start}
.v{font-size:13px;line-height:1.5;color:#2B3558}
.layers{display:flex;gap:14px;align-items:flex-end;margin-top:10px}
.layers figure{margin:0;text-align:center;font-size:10px;color:#6B7491}
.layers .lay{width:96px;height:96px;border-radius:12px;background:#F1F4FB;display:flex;align-items:center;justify-content:center}
.layers .lay img{width:96px;height:96px}
.mono{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.mono img{width:48px;height:48px}
.sheet{max-width:100%;max-height:160mm;border-radius:12px;box-shadow:0 4px 14px rgba(29,42,77,.1)}
.foot{position:absolute;bottom:8mm;left:16mm;font-size:10px;color:#8A93AD}
`;
const placeholders = ["#4F7BF7", "#F59E0B", "#10B981", "#EF4444", "#8B5CF6", "#0EA5E9", "#F472B6", "#22C55E", "#64748B", "#EAB308", "#14B8A6", "#A855F7"];
const homeGrid = (cls) => {
  const cells = [];
  let p = 0;
  const SPOTS = [1, 6, 8];
  for (let i = 0; i < 12; i++) {
    const c = SPOTS.includes(i) ? top[SPOTS.indexOf(i)] : null;
    if (c) cells.push(`<div>${icon(c, 48, "cir")}<div class="lb">Arrow Bloom</div></div>`);
    else cells.push(`<div><span class="ph" style="background:${placeholders[p++ % placeholders.length]};border-radius:50%"></span><div class="lb">App</div></div>`);
  }
  return `<div class="home ${cls}">${cells.join("")}</div>`;
};

const p1 = `<section class="pg"><h1>Arrow Bloom: new icon options</h1>
<p class="sub">${esc(cfg.intro)}</p>
<div class="grid" style="grid-template-columns:repeat(${cfg.gridCols || 5},1fr)">${[cfg.current].concat(all).map((c) => `<div class="cell${c.recommended ? " r" : ""}">${icon(c, 104)}
<div class="nm">${esc(c.name)}</div><div class="id">${esc(c.id)}</div>${c.score != null ? `<div class="sc">Judge score ${c.score}</div>` : ""}${tag(c)}</div>`).join("")}</div>
<div class="foot">Shown with Play's rounded-square mask. Today's icon is first for comparison.</div></section>`;

const p2 = `<section class="pg"><h1>Where people will see it</h1>
<p class="sub">Play search results (64 px) and two home screens (48 px, circle mask). Small sizes decide the click: the icon has to read at a glance.</p>
<div class="row"><div class="list">${[cfg.current].concat(top).map((c) => `<div class="li">${icon(c, 64)}<div>
<div class="t">Arrow Bloom: Arrow Puzzle</div><div class="d">Puzzle · Logic</div><div class="s">${esc(c.name)} (${esc(c.id)})</div></div></div>`).join("")}</div>
<div>${homeGrid("light")}<div style="height:8px"></div>${homeGrid("dark")}</div></div></section>`;

const p3 = cfg.sheet ? `<section class="pg"><h1>The judge's test sheet</h1>
<p class="sub">Every concept at 160, 96 and 48 px, in three masks, on light and dark wallpapers, and as the one-colour themed icon.</p>
${cfg.sheetCrops ? `<div class="row">${cfg.sheetCrops.map((k) => { const h = 150, sc = h / (k.y1 - k.y0); return `<div style="height:${h}mm;width:${(cfg.sheetWidth * sc).toFixed(1)}mm;overflow:hidden;border-radius:12px;box-shadow:0 4px 14px rgba(29,42,77,.1);flex:none"><img src="${cfg.sheet}" style="display:block;width:${(cfg.sheetWidth * sc).toFixed(1)}mm;margin-top:-${(k.y0 * sc).toFixed(1)}mm"></div>`; }).join("")}</div>` : `<img class="sheet" src="${cfg.sheet}">`}</section>` : "";

const det = top.map((c) => `<section class="pg"><h2>${esc(c.name)} <span style="font-size:13px;color:#7A84A3">${esc(c.id)}</span> ${tag(c)}</h2>
<div class="det"><div>${icon(c, 200)}</div><div class="v"><b>Idea.</b> ${esc(c.idea)}<br><br><b>Judge.</b> ${esc(c.verdict || "")}
${c.refine ? `<br><br><b>Refine before build.</b> ${esc(c.refine)}` : ""}
<div class="layers">
<figure>${icon(c, 96, "cir")}<figcaption>circle</figcaption></figure>
<figure>${icon(c, 96, "sq")}<figcaption>squircle</figcaption></figure>
<figure>${icon(c, 96, "rr")}<figcaption>rounded</figcaption></figure>
<figure><div class="lay"><img src="${c.fg}"></div><figcaption>foreground layer</figcaption></figure>
<figure><div class="mono" style="background:#E8EEF9"><img src="${c.mono}"></div><figcaption>themed, light</figcaption></figure>
<figure><div class="mono" style="background:#2A3350"><img src="${c.mono}" style="filter:invert(1)"></div><figcaption>themed, dark</figcaption></figure>
</div></div></div></section>`).join("");

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Arrow Bloom icon options</title><style>${css}</style></head>
<body>${p1}${p2}${p3}${det}<script>const m=(location.search+location.hash).match(/p=([0-9]+)/);if(m){document.querySelectorAll("section.pg").forEach((x,i)=>{if(i+1!==+m[1])x.style.display="none"})}</script></body></html>`;
const out = path.join(dir, cfg.html || "icon-options.html");
fs.writeFileSync(out, html);
const pdf = path.join(dir, cfg.pdf || "ArrowBloom-Icon-Options-2026-12-10.pdf");
execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--user-data-dir=" + (process.env.CHROME_UD || path.join(require("os").tmpdir(), "bloom-icon-options-chrome")),
  "--no-pdf-header-footer", "--virtual-time-budget=4000", "--print-to-pdf=" + pdf, "file:///" + out.replace(/\\/g, "/")], { stdio: "ignore" });
console.log("html: " + out + "\npdf: " + pdf + " (" + fs.statSync(pdf).size + " bytes)");
