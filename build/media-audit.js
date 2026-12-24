'use strict';
/*
 * Source-aware media audit used by both the gallery catalog and the admin
 * library. Product-card exclusion is based on generated component markup
 * (.card__media), not filenames alone. No external URL is downloaded here.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { siteImages, doctorPortraits } = require('./site-images');
const responsiveManifest = require('./image-manifest.json');
let externalManifest = { assets: [] };
try { externalManifest = require('../content/vikas-media-manifest.json'); } catch {}

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const DIST = path.join(ROOT, 'dist');
const MEDIA_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif', '.mp4', '.webm', '.mov', '.m4v']);
const VIDEO_EXT = new Set(['.mp4', '.webm', '.mov', '.m4v']);
const DERIVATIVE_RE = /-(?:320|480|640|768|960|1024|1280|1536|1600|1920|2048)(?=\.[^.]+$)/i;
const metaBySrc = new Map([
  ...Object.values(siteImages).filter(Boolean).map((x) => [x.src, x]),
  ...Object.values(doctorPortraits).filter(Boolean).map((x) => [x.src, x])
]);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (MEDIA_EXT.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}
function walkAll(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkAll(full, out);
    else out.push(full);
  }
  return out;
}
function sourceUrl(file) {
  const rel = path.relative(PUBLIC, file).replace(/\\/g, '/');
  return '/' + rel;
}
function normalizedUrl(url) {
  return String(url || '').replace(/-(?:320|480|640|768|960|1024|1280|1536|1600|1920|2048)(?=\.[^.]+$)/i, '');
}
const responsiveSourceByVariant = new Map();
Object.entries(responsiveManifest).forEach(([source, info]) => {
  (info.variants || []).forEach((variant) => responsiveSourceByVariant.set(variant.src, source));
});
function sourceForReference(url) {
  const clean = String(url || '').split('?')[0];
  return responsiveSourceByVariant.get(clean) || normalizedUrl(clean);
}
function thumbnailFor(src) {
  const info = responsiveManifest[src];
  if (!info || !Array.isArray(info.variants)) return src;
  const variant = info.variants.find((x) => x.width === 480) || info.variants.find((x) => x.width === 640) || info.variants[0];
  return variant ? variant.src : src;
}
function titleFromUrl(url) {
  return String(url || '').split('/').pop().replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase()).slice(0, 140);
}
function categoryFor(url, kind) {
  if (kind === 'video') return 'Interviews and Press Coverage';
  if (/\/doctors\//i.test(url)) return 'Doctor Profiles';
  if (/\/locations\//i.test(url)) return 'Conferences and Events';
  if (/\/banners\//i.test(url)) return 'Professional Activities';
  if (/award|recognition|certificate/i.test(url)) return 'Awards and Recognition';
  if (/behind|event|conference|activity|portrait|team/i.test(url)) return 'Professional Activities';
  return 'Educational Illustrations';
}
function cardRefs() {
  const refs = new Set();
  for (const file of walkAll(DIST).filter((x) => path.extname(x).toLowerCase() === '.html')) {
    const html = fs.readFileSync(file, 'utf8');
    const blocks = [];
    const blockRe = /<div\b[^>]*class="[^"]*\bcard__media\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
    let block;
    while ((block = blockRe.exec(html))) blocks.push(block[1]);
    blocks.forEach((block) => {
      (block.match(/(?:src|data-full|poster)="([^"]+)"/gi) || []).forEach((match) => {
        const parsed = match.match(/="([^"]+)"/);
        const value = parsed ? parsed[1] : '';
        if (value.startsWith('/')) refs.add(sourceForReference(value));
      });
    });
  }
  return refs;
}
function isDecorative(url) {
  return /(?:logo|favicon|\/icons?\/|\/icon-|grain|sprite|placeholder|og-cover)/i.test(url);
}
function isDerivative(url) {
  return DERIVATIVE_RE.test(url) || /\/responsive\//i.test(url);
}
function auditLocalMedia() {
  const productRefs = cardRefs();
  const files = Array.from(new Set([
    ...walk(path.join(PUBLIC, 'images')),
    ...walk(path.join(PUBLIC, 'png')),
    ...walk(path.join(PUBLIC, 'assets')),
    ...walk(PUBLIC).filter((x) => path.dirname(x) === PUBLIC)
  ]));
  const seenHashes = new Map();
  const records = [];
  for (const file of files) {
    if (!fs.existsSync(file)) continue;
    const src = sourceUrl(file);
    const kind = VIDEO_EXT.has(path.extname(file).toLowerCase()) ? 'video' : 'image';
    const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    const duplicateOf = seenHashes.get(hash) || null;
    if (!duplicateOf) seenHashes.set(hash, src);
    const normalized = sourceForReference(src);
    const meta = metaBySrc.get(src) || metaBySrc.get(normalized) || {};
    let status = 'eligible';
    let reason = '';
    if (duplicateOf) { status = 'excluded'; reason = 'Duplicate binary of ' + duplicateOf; }
    else if (isDerivative(src)) { status = 'excluded'; reason = 'Responsive/generated derivative'; }
    else if (productRefs.has(normalized) || productRefs.has(src)) { status = 'excluded'; reason = 'Used by generated product/treatment card component'; }
    else if (isDecorative(src)) { status = 'excluded'; reason = 'Logo, favicon, interface or decorative asset'; }
    else if (kind === 'image' && /\.svg$/i.test(src) && !/educat|medical|anatom|implant|breast|surg|research|safety|planning/i.test(src)) { status = 'excluded'; reason = 'Decorative SVG asset'; }
    records.push({
      path: path.relative(ROOT, file).replace(/\\/g, '/'), src, thumbnail: kind === 'image' ? thumbnailFor(src) : src, kind, title: meta.alt || titleFromUrl(src),
      alt: meta.alt || titleFromUrl(src), category: categoryFor(src, kind), size: fs.statSync(file).size,
      hash, duplicateOf, productCardUsage: productRefs.has(normalized) || productRefs.has(src),
      approval: 'approved', status, reason, source: 'public'
    });
  }
  const localPending = walk(path.join(ROOT, 'assets-src')).concat(walk(path.join(ROOT, 'private')));
  for (const file of localPending) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const kind = VIDEO_EXT.has(path.extname(file).toLowerCase()) ? 'video' : 'image';
    records.push({
      path: rel, src: '', kind, title: titleFromUrl(rel), alt: '', category: categoryFor(rel, kind),
      size: fs.statSync(file).size, hash: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),
      duplicateOf: null, productCardUsage: false, approval: rel.startsWith('private/') ? 'private' : 'pending',
      status: 'excluded', reason: rel.startsWith('private/') ? 'Private/confidential media' : 'Unapproved local source media',
      source: rel.startsWith('private/') ? 'private' : 'assets-src'
    });
  }
  for (const asset of externalManifest.assets || []) {
    const url = String(asset.url || '');
    const kind = /video|\.mp4(?:$|\?)/i.test(String(asset.content_type || '') + url) ? 'video' : 'image';
    records.push({
      path: '', src: '', originalSource: url, kind, title: titleFromUrl(url), alt: '',
      category: asset.category || categoryFor(url, kind), size: null, hash: '',
      duplicateOf: null, productCardUsage: false, approval: 'pending', status: 'excluded',
      reason: 'External media is unapproved; owner permission required before import',
      source: 'external-manifest'
    });
  }
  return { records, productRefs: Array.from(productRefs) };
}
function getAudit() {
  const audit = auditLocalMedia();
  return Object.assign(audit, {
    eligible: audit.records.filter((x) => x.status === 'eligible'),
    pending: audit.records.filter((x) => x.approval !== 'approved'),
    excluded: audit.records.filter((x) => x.status === 'excluded')
  });
}
module.exports = { getAudit, normalizedUrl, titleFromUrl };
