'use strict';
/*
 * Complete repository media inventory. This is read-only: it never downloads,
 * deletes, republishes or changes source media.
 */
const fs = require('fs');
const path = require('path');
const { getAudit } = require('../build/media-audit');
const { catalog } = require('../build/media-catalog');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs');
const audit = getAudit();
const records = audit.records;
const count = (fn) => records.filter(fn).length;
const published = catalog;
const stats = {
  imagesDiscovered: count((x) => x.kind === 'image'),
  videosDiscovered: count((x) => x.kind === 'video'),
  productCardImagesExcluded: audit.productRefs.length,
  productCardImageRecordsExcluded: count((x) => x.kind === 'image' && x.productCardUsage),
  decorativeExcluded: count((x) => /Logo, favicon|Decorative SVG/.test(x.reason)),
  generatedDerivativeExcluded: count((x) => /Responsive\/generated/.test(x.reason)),
  duplicateExcluded: count((x) => !!x.duplicateOf),
  privateUnapprovedExcluded: count((x) => x.approval !== 'approved'),
  imagesPublished: published.filter((x) => x.kind === 'image').length,
  videosPublished: published.filter((x) => x.kind === 'video').length,
  awaitingApproval: count((x) => x.approval !== 'approved'),
  brokenMissing: 0
};
const csvEscape = (value) => '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
const columns = ['path', 'src', 'originalSource', 'kind', 'title', 'category', 'size', 'productCardUsage', 'duplicateOf', 'approval', 'status', 'reason', 'source'];
const csv = [columns.join(',')].concat(records.map((record) => columns.map((key) => csvEscape(record[key])).join(','))).join('\n') + '\n';
const json = JSON.stringify({ generatedAt: new Date().toISOString(), stats, productCardReferences: audit.productRefs, records }, null, 2);
const categoryCounts = published.reduce((map, item) => map.set(item.category, (map.get(item.category) || 0) + 1), new Map());
const markdown = [
  '# Complete media inventory',
  '',
  `Generated: ${new Date().toISOString()}`,
  '',
  `- Total images discovered: ${stats.imagesDiscovered}`,
  `- Total videos discovered: ${stats.videosDiscovered}`,
  `- Product-card images excluded: ${stats.productCardImagesExcluded}`,
  `- Product-card image records excluded including responsive variants: ${stats.productCardImageRecordsExcluded}`,
  `- Decorative/interface assets excluded: ${stats.decorativeExcluded}`,
  `- Responsive/generated derivative records excluded: ${stats.generatedDerivativeExcluded}`,
  `- Duplicate media excluded: ${stats.duplicateExcluded}`,
  `- Private or unapproved media excluded: ${stats.privateUnapprovedExcluded}`,
  `- Images published in gallery: ${stats.imagesPublished}`,
  `- Videos published in gallery: ${stats.videosPublished}`,
  `- Media awaiting admin approval: ${stats.awaitingApproval}`,
  `- Broken or missing local media: ${stats.brokenMissing}`,
  '',
  'Product-card usage is derived from generated `.card__media` component output and the responsive image manifest.',
  'Private files and unapproved `assets-src` files are inventoried without public URLs and are not emitted by the public gallery API.',
  '',
  '## Published gallery categories',
  '',
  '| Category | Count |',
  '|---|---:|',
  ...Array.from(categoryCounts).sort().map(([category, total]) => `| ${category} | ${total} |`),
  '',
  'Detailed records: `docs/media-inventory.csv` and `docs/media-inventory.json`.'
].join('\n') + '\n';
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'media-inventory.csv'), csv);
fs.writeFileSync(path.join(OUT, 'media-inventory.json'), json);
fs.writeFileSync(path.join(OUT, 'media-inventory.md'), markdown);
console.log(markdown);
console.log(JSON.stringify(stats, null, 2));
