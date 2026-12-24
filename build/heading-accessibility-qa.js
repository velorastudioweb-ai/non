'use strict';

/*
 * Static heading/landmark regression checks. This reads generated HTML only;
 * it does not visit external links or submit forms.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const pages = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (fs.statSync(file).isDirectory()) walk(file);
    else if (name === 'index.html') pages.push(file);
  }
}
walk(dist);

const strip = (value) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const failures = [];
let publicPages = 0;
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  publicPages++;
  const route = '/' + path.relative(dist, file).replace(/\\/g, '/').replace(/\/index\.html$/, '');
  const mainLandmarks = html.match(/<main\b/gi) || [];
  if (mainLandmarks.length !== 1) failures.push(`${route}: expected one main landmark, found ${mainLandmarks.length}`);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (/<main\b/i.test(main)) failures.push(`${route}: nested main landmark`);
  const headings = [...main.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
    .map((match) => ({ level: Number(match[1]), text: strip(match[2]) }));
  const h1 = headings.filter((heading) => heading.level === 1);
  if (h1.length !== 1) failures.push(`${route}: expected one main H1, found ${h1.length}`);
  for (let i = 1; i < headings.length; i += 1) {
    if (headings[i].level - headings[i - 1].level > 1) {
      failures.push(`${route}: heading jump H${headings[i - 1].level} → H${headings[i].level} (${headings[i].text})`);
    }
  }

  const ids = [...html.matchAll(/\bid="([^"]+)"/gi)].map((match) => match[1]);
  const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (duplicates.length) failures.push(`${route}: duplicate IDs: ${duplicates.join(', ')}`);
  if (/#main/.test(html) && !/<main\b[^>]*\bid="main"/i.test(html)) {
    failures.push(`${route}: skip link target #main is missing`);
  }
}

const baseCss = fs.readFileSync(path.join(__dirname, '..', 'public', 'assets', 'css', 'base.css'), 'utf8');
assert(baseCss.includes('#main [id] { scroll-margin-top:'), 'Anchor offset rule is missing');
assert.equal(failures.length, 0, failures.join('\n'));
console.log(JSON.stringify({ publicPages, result: 'PASS' }, null, 2));
