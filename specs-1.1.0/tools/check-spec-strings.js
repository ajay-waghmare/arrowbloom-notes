#!/usr/bin/env node
// Self-check for the strings of a 1.1.0 spec (see ../SELF-CHECK.md, check A4).
// Reads section 6 ("Strings") of each spec and compares it with the app's resources at a git ref, read-only
// (git show; nothing is checked out or changed).
//
// Usage:   node check-spec-strings.js <specsDir> <appRepoDir> <ref> [S1,S5,...]
// Example: node specs-1.1.0/tools/check-spec-strings.js specs-1.1.0 ../ArrowBloom HEAD S5
//
// FAIL (exit 1): a key is missing in values/; its English differs from the spec; a translatable key is missing in
//                one of the six locales; a translation has other placeholders (%1$d, %2$s...) than the English.
// WARN (exit 0): a translation is identical to the English (maybe not translated); a key the spec retires is still
//                defined and no longer used (delete it), or still used (replace it first).
// Table rows: | `key` | English | (Translate) |  or  | `key` | Today | New |  ("(plurals)" after the key marks a
// plurals key). Prose rows in section 6 are read too: `key` "Text" and `key` "Old" → "New". Check by hand anything
// the script prints as "not parsed".
const path = require("path");
const fs = require("fs");
const { execFileSync } = require("child_process");

const [specsDir, repo, ref, only] = process.argv.slice(2);
if (!specsDir || !repo || !ref) {
  console.error("usage: node check-spec-strings.js <specsDir> <appRepoDir> <ref> [S1,S5,...]");
  process.exit(2);
}
const LOCALES = ["de", "es", "ja", "ko", "pt-rBR", "tr"];
const RES = "app/src/main/res";
const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 64 << 20 });

// ---------- app resources at the ref ----------
function readDir(dir) {
  let names = [];
  try { names = git("ls-tree", "--name-only", ref + ":" + dir).split(/\r?\n/).filter((n) => n.endsWith(".xml")); }
  catch (e) { return null; } // the folder does not exist at this ref
  const out = new Map(); // key -> { kind, text | items, translatable, file }
  for (const n of names) {
    const xml = git("show", ref + ":" + dir + "/" + n);
    for (const m of xml.matchAll(/<string\s+name="([^"]+)"([^>]*)>([\s\S]*?)<\/string>/g)) {
      out.set(m[1], { kind: "string", text: norm(m[3]), translatable: !/translatable="false"/.test(m[2]), file: n });
    }
    for (const m of xml.matchAll(/<plurals\s+name="([^"]+)"([^>]*)>([\s\S]*?)<\/plurals>/g)) {
      const items = {};
      for (const it of m[3].matchAll(/<item\s+quantity="([a-z]+)"[^>]*>([\s\S]*?)<\/item>/g)) items[it[1]] = norm(it[2]);
      out.set(m[1], { kind: "plurals", items, translatable: !/translatable="false"/.test(m[2]), file: n });
    }
  }
  return out;
}
function norm(s) {
  let t = String(s).trim();
  if (/^".*"$/s.test(t)) t = t.slice(1, -1); // Android "quoted" value
  return t.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/&quot;/g, '"').replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&#8230;|\.\.\./g, "…").replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ").trim();
}
const placeholders = (s) => (String(s).replace(/%%/g, "").match(/%(\d+\$)?[-#+0,(]*\d*(\.\d+)?[sdfxXc]/g) || []).sort().join(" ");

const base = readDir(RES + "/values");
if (!base) { console.error("no " + RES + "/values at " + ref); process.exit(2); }
const loc = {};
for (const l of LOCALES) loc[l] = readDir(RES + "/values-" + l) || new Map();

// ---------- section 6 of each spec ----------
function section6(file) {
  const lines = fs.readFileSync(path.join(specsDir, file), "utf8").split(/\r?\n/);
  const s = lines.findIndex((l) => /^## 6\./.test(l));
  if (s < 0) return [];
  let e = lines.findIndex((l, i) => i > s && /^## \d+\./.test(l));
  if (e < 0) e = lines.length;
  const rows = [], prose = [];
  let cols = null;
  for (let i = s + 1; i < e; i++) {
    const l = lines[i];
    if (/^\|\s*Key\s*\|/i.test(l)) { cols = l.split("|").slice(1, -1).map((c) => c.trim().toLowerCase()); continue; }
    if (/^\|[-\s|:]+\|$/.test(l)) continue;
    if (/^\|/.test(l) && cols) {
      const cells = l.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
      const km = /`([a-z0-9_]+)`/.exec(cells[0] || "");
      if (!km) { rows.push({ line: i + 1, notParsed: l }); continue; }
      const idxNew = cols.indexOf("new"), idxEng = cols.indexOf("english"), idxTr = cols.indexOf("translate");
      const eng = cells[idxNew >= 0 ? idxNew : idxEng] || "";
      const tr = idxTr >= 0 ? !/^\**\s*no\b/i.test(cells[idxTr] || "") : true;
      rows.push({ line: i + 1, key: km[1], eng, plurals: /\(plurals\)/.test(cells[0]) || /^plurals:/i.test(eng), translatable: tr, src: "table" });
      continue;
    }
    cols = /^\s*$/.test(l) ? cols : (/^\|/.test(l) ? cols : null);
    prose.push({ line: i + 1, text: l });
  }
  // prose: `key` "Text"  or  `key` "Old" → "New" (sentences may wrap lines)
  const joined = prose.map((p) => p.text).join(" ");
  for (const m of joined.matchAll(/`([a-z0-9_]+)`\s+"([^"]+)"(?:\s*→\s*"([^"]+)")?/g)) {
    const at = prose.find((p) => p.text.includes("`" + m[1] + "`"));
    rows.push({ line: at ? at.line : s + 1, key: m[1], eng: m[3] || m[2], plurals: false, translatable: true, src: "prose" });
  }
  // retired keys: "Retire when unused: `a`, `b`."
  const retired = [];
  const r = /Retire when unused:([^.]*)\./.exec(joined);
  if (r) for (const m of r[1].matchAll(/`([a-z0-9_]+)`/g)) retired.push(m[1]);
  return { rows, retired };
}

function expectedPlurals(eng) {
  const q = [...eng.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  const one = /one\s*"([^"]*)"/i.exec(eng), other = /other\s*"([^"]*)"/i.exec(eng);
  if (one || other) return { one: one && norm(one[1]), other: other && norm(other[1]) };
  if (q.length === 2) return { one: norm(q[0]), other: norm(q[1]) };
  if (q.length === 1) return { other: norm(q[0]) };
  const plain = eng.replace(/^plurals:\s*/i, "");
  return plain ? { other: norm(plain) } : {};
}

function usesOf(key) {
  try {
    const out = git("grep", "-c", "-E", "R\\.(string|plurals)\\." + key + "\\b", ref, "--", "app/src");
    return out.split(/\r?\n/).filter(Boolean).reduce((n, l) => n + Number(l.split(":").pop()), 0);
  } catch (e) { return 0; } // git grep exits 1 when nothing matches
}

// ---------- check ----------
let fails = 0, warns = 0;
const want = only ? only.split(",").map((x) => x.trim().toUpperCase()) : null;
const specs = fs.readdirSync(specsDir).filter((n) => /^S[1-8]-.*\.md$/.test(n)).sort()
  .filter((n) => !want || want.includes(n.split("-")[0]));
for (const f of specs) {
  const id = f.split("-")[0];
  const { rows = [], retired = [] } = section6(f);
  let ok = 0;
  const say = (lvl, line, key, msg) => { console.log(`${lvl} ${id}:${line} \`${key}\` ${msg}`); if (lvl === "FAIL") fails++; else warns++; };
  for (const row of rows) {
    if (row.notParsed) { console.log(`NOTE ${id}:${row.line} not parsed, check by hand: ${row.notParsed.slice(0, 100)}`); continue; }
    const have = base.get(row.key);
    if (!have) { say("FAIL", row.line, row.key, "missing in values/ (" + row.src + ")"); continue; }
    let bad = false;
    if (row.plurals || have.kind === "plurals") {
      if (have.kind !== "plurals") { say("FAIL", row.line, row.key, "should be <plurals>, is a <string>"); continue; }
      const exp = expectedPlurals(row.eng);
      for (const q of ["one", "other"]) {
        if (exp[q] && have.items[q] !== exp[q]) { say("FAIL", row.line, row.key, `${q} is "${have.items[q] || ""}", spec says "${exp[q]}"`); bad = true; }
      }
    } else {
      const exp = norm(row.eng);
      if (have.text !== exp) { say("FAIL", row.line, row.key, `English is "${have.text}", spec says "${exp}"`); bad = true; }
    }
    if (row.translatable && have.translatable) {
      const enText = have.kind === "plurals" ? Object.values(have.items).join(" ") : have.text;
      const enPh = have.kind === "plurals" ? placeholders(have.items.other || "") : placeholders(have.text);
      const missing = [];
      for (const l of LOCALES) {
        const t = loc[l].get(row.key);
        if (!t) { missing.push(l); continue; }
        const lt = t.kind === "plurals" ? (t.items.other || "") : t.text;
        if (placeholders(lt) !== enPh) { say("FAIL", row.line, row.key, `${l} placeholders "${placeholders(lt)}" ≠ English "${enPh}"`); bad = true; }
        const ltAll = t.kind === "plurals" ? Object.values(t.items).join(" ") : t.text;
        if (ltAll === enText && /[A-Za-z]{4,}/.test(enText)) say("WARN", row.line, row.key, `${l} is identical to the English (translated?)`);
      }
      if (missing.length) { say("FAIL", row.line, row.key, "missing in " + missing.join(", ")); bad = true; }
    }
    if (!bad) ok++;
  }
  for (const k of retired) {
    const n = usesOf(k);
    if (base.has(k) && n === 0) say("WARN", "-", k, "retired by the spec, unused, still defined: delete it in values/ and the six locales");
    else if (n > 0) say("WARN", "-", k, `retired by the spec but still used ${n}×: replace the use first`);
  }
  console.log(`${id}: ${rows.filter((r) => !r.notParsed).length} keys checked, ${ok} ok`);
}
console.log(fails ? `RESULT: ${fails} FAIL, ${warns} WARN` : `RESULT: pass (${warns} WARN)`);
process.exit(fails ? 1 : 0);
