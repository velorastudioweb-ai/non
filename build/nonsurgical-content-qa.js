'use strict';

/*
 * Non-surgical content regression checks. Repository-only: no external
 * sources are fetched and no enquiry or treatment action is performed.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { allPages } = require('./structure');

const dist = path.join(__dirname, '..', 'dist');
const source = fs.readFileSync(path.join(__dirname, 'content.js'), 'utf8');
const read = (route) => fs.readFileSync(
  path.join(dist, route.replace(/^\//, ''), 'index.html'),
  'utf8'
);
const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const routes = allPages
  .filter((page) => page.url.startsWith('/non-surgical/'))
  .map((page) => page.url);
assert(routes.length >= 50, 'Non-surgical route registry unexpectedly shrank');
for (const route of routes) {
  assert(fs.existsSync(path.join(dist, route.replace(/^\//, ''), 'index.html')), `Missing non-surgical output: ${route}`);
}

const four = {
  '/non-surgical/breast-threads/': 'What to clarify before considering threads',
  '/non-surgical/mono-threads/': 'What to clarify about mono threads',
  '/non-surgical/prp/': 'What to consider with PRP',
  '/non-surgical/biostimulators/': 'What to clarify about biostimulators'
};
for (const [route, heading] of Object.entries(four)) {
  const html = read(route);
  const body = visibleText(html);
  assert(body.includes(heading), `Patient-facing heading missing on ${route}`);
  assert(!/what this page should|editorial draft|internal note|TODO/i.test(body), `Editorial instruction remains on ${route}`);
  assert(source.includes(`heading: '${heading}'`), `Source heading missing on ${route}`);
}
assert(!/what this page should|editorial draft|internal note|TODO/i.test(source), 'Editorial instruction remains in non-surgical source');

for (const route of routes) {
  const body = visibleText(read(route));
  assert(!/\b(?:editorial draft|internal note|TODO|PLACEHOLDER)\b/i.test(body), `Internal editorial text remains on ${route}`);
}

const overview = visibleText(read('/non-surgical/'));
assert(overview.includes('does not automatically mean a treatment is safe'));
assert(overview.includes('not every treatment marketed for this purpose'));
assert(overview.includes('Dermal fillers are not approved for breast enlargement'));

const filler = visibleText(read('/non-surgical/dermal-fillers/'));
assert(filler.includes('FDA has not approved fillers for breast enlargement'));
assert(filler.includes('difficult to remove'));

const prp = visibleText(read('/non-surgical/prp/'));
assert(prp.includes('should not be marketed as a proven method'));
assert(prp.includes('Using your own blood reduces some risks but does not remove them'));

const threads = visibleText(read('/non-surgical/breast-threads/'));
assert(threads.includes('not established substitutes for breast augmentation'));
assert(threads.includes('migration or extrusion'));

const biostimulators = visibleText(read('/non-surgical/biostimulators/'));
assert(biostimulators.includes('authorised uses') || biostimulators.includes('approved uses'));
assert(biostimulators.includes('increased breast volume'));

const regenerative = visibleText(read('/non-surgical/regenerative-medicine/'));
assert(regenerative.includes('ongoing research'));
assert(regenerative.includes('unapproved or investigational'));

const unsafe = visibleText(read('/non-surgical/unsafe-breast-injections/'));
assert(unsafe.includes('emergency') || unsafe.includes('urgent'));

console.log(JSON.stringify({
  nonSurgicalRoutes: routes.length,
  correctedLabels: Object.keys(four).length,
  result: 'PASS'
}, null, 2));
