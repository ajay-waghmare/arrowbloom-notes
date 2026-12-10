// Builds the Play-API-shaped JSON files from the readable sources. Usage: node src/build.js
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..');
const listing = require('./arrow-listing.src.js');
const notes = require('./arrow-whatsnew.src.js');

const clean = (s) => s.replace(/^\n+|\s+$/g, '');
const L = {};
for (const [loc, v] of Object.entries(listing)) {
  L[loc] = { title: v.title, shortDescription: v.shortDescription, fullDescription: clean(v.fullDescription) };
}
const W = {};
for (const [loc, v] of Object.entries(notes)) W[loc] = clean(v);

fs.writeFileSync(path.join(out, 'arrow-listing-1.1.0.json'), JSON.stringify(L, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(out, 'arrow-whatsnew-1.1.0.json'), JSON.stringify(W, null, 2) + '\n', 'utf8');
console.log('wrote arrow-listing-1.1.0.json (' + Object.keys(L).length + ' locales), arrow-whatsnew-1.1.0.json (' + Object.keys(W).length + ')');
