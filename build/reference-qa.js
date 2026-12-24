'use strict';

/*
 * Deterministic reference and internal-link checks. No external requests are
 * made here; live destinations remain a separately reported, bounded check.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { allPages, redirects } = require('./structure');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'public', 'assets', 'data');
const dist = path.join(root, 'dist');
const jsonFiles = fs.readdirSync(dataDir).filter((file) => file.endsWith('.json'));
const datasets = jsonFiles.map((file) => ({
  file,
  data: JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'))
}));

const urlFields = new Set(['url', 'sourceUrl', 'doiUrl', 'revisionUrl', 'searchUrl']);
const urlValues = [];
const identifiersByFile = [];
for (const { file, data } of datasets) {
  assert(data.source, `Missing source metadata: ${file}`);
  assert(data.generated, `Missing generated date: ${file}`);
  const docs = data.documents || data.articles || data.records || [];
  const identifiers = [];
  for (const doc of docs) {
    if (doc.id) identifiers.push({ kind: 'id', value: doc.id });
    if (doc.pmid) identifiers.push({ kind: 'pmid', value: String(doc.pmid) });
    if (doc.doi) identifiers.push({ kind: 'doi', value: String(doc.doi).toLowerCase() });
    for (const [key, value] of Object.entries(doc)) {
      if (urlFields.has(key) && value != null) urlValues.push({ kind: key, value, file });
    }
  }
  for (const [key, value] of Object.entries(data)) {
    if (urlFields.has(key) && value != null) urlValues.push({ kind: key, value, file });
  }
  identifiersByFile.push({ file, identifiers });
}
for (const item of urlValues.filter((item) => item.kind === 'url' || item.kind.endsWith('Url'))) {
  assert(/^https?:\/\//i.test(item.value), `Invalid external URL in ${item.file}: ${item.value}`);
}
for (const { file, identifiers } of identifiersByFile) {
  for (const kind of ['id', 'pmid', 'doi']) {
    const seen = new Set();
    for (const item of identifiers.filter((value) => value.kind === kind)) {
      assert(!seen.has(item.value), `Duplicate ${kind} ${item.value} in ${file}`);
      seen.add(item.value);
    }
  }
}

const expectedFda = [
  'https://www.fda.gov/medical-devices/implants-and-prosthetics/breast-implants',
  'https://www.fda.gov/medical-devices/breast-implants/breast-implant-surgery',
  'https://www.fda.gov/medical-devices/breast-implants/breast-implant-postmarket-safety-information',
  'https://www.fda.gov/medical-devices/breast-implants/questions-and-answers-about-breast-implant-associated-anaplastic-large-cell-lymphoma-bia-alcl'
];
const fda = JSON.parse(fs.readFileSync(path.join(dataDir, 'fda-breast-enlargement.json'), 'utf8'));
const fdaUrls = new Set([fda.sourceUrl, ...(fda.documents || []).map((doc) => doc.url)]);
for (const url of expectedFda) assert(fdaUrls.has(url), `Required FDA URL missing: ${url}`);
assert(!JSON.stringify(datasets).includes('periodic-safety-update-reports-breast-implants'));
for (const route of ['/references/', '/research/']) {
  const file = path.join(dist, route.replace(/^\//, ''), 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes('https://www.fda.gov/medical-devices/breast-implants/breast-implant-surgery'),
    `FDA Breast Implant Surgery citation missing from ${route}`);
  assert(html.includes('Breast Implant Surgery'), `FDA citation title missing from ${route}`);
}

const routes = new Set(allPages.map((page) => page.url).concat(redirects.map((redirect) => redirect.from)));
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') htmlFiles.push(full);
  }
}
walk(dist);
const internal = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [routeWithQuery, fragment] = href.split('#');
    const route = routeWithQuery.split('?')[0];
    if (route.startsWith('/assets/') || route.startsWith('/images/')) continue;
    assert(routes.has(route) || route === '/', `Unknown internal route ${route} in ${path.relative(dist, file)}`);
    if (fragment) internal.push({ file, route, fragment });
  }
}
for (const { file, route, fragment } of internal) {
  const target = path.join(dist, route.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(target)) continue;
  const html = fs.readFileSync(target, 'utf8');
  assert(new RegExp(`(?:id|name)="${fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(html),
    `Missing fragment #${fragment} on ${route} linked from ${path.relative(dist, file)}`);
}

console.log(JSON.stringify({
  datasets: datasets.length,
  checkedSourceUrls: urlValues.filter((item) => item.kind === 'url' || item.kind.endsWith('Url')).length,
  internalPages: htmlFiles.length,
  internalFragments: internal.length,
  result: 'PASS'
}, null, 2));
