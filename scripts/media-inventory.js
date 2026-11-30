'use strict';
/*
 * Reports the repository media inventory without downloading external media.
 * Generated derivatives and private/clinical paths are counted as discovered
 * but never treated as eligible public gallery assets.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { catalog } = require('../build/media-catalog');

const ROOT = path.join(__dirname, '..');
const MEDIA_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif', '.mp4', '.webm', '.mov', '.m4v']);
const VIDEO_EXT = new Set(['.mp4', '.webm', '.mov', '.m4v']);
const EXCLUDED = new Set(['node_modules', '.git', '.vercel', 'private']);
const files = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDED.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const relative = path.relative(ROOT, full).replace(/\\/g, '/');
    if (relative === 'docs/qa' || relative.startsWith('docs/qa/') || relative === 'docs/content-coverage' || relative.startsWith('docs/content-coverage/')) continue;
    if (entry.isDirectory()) walk(full);
    else if (MEDIA_EXT.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
}
walk(ROOT);
const hashes = new Map();
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  if (!hashes.has(hash)) hashes.set(hash, file);
}
const videos = catalog.filter((x) => x.kind === 'video');
const images = catalog.filter((x) => x.kind === 'image');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'vikas-media-manifest.json'), 'utf8'));
const candidates = (manifest.pages || []).reduce((n, p) => n + (Number(p.media_candidates) || 0), 0);
const report = [
  '# Media inventory',
  '',
  `Generated: ${new Date().toISOString()}`,
  '',
  `- Repository media files discovered: ${files.length}`,
  `- Unique binary hashes discovered: ${hashes.size}`,
  `- Discovered video files: ${files.filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase())).length}`,
  `- External manifest candidates: ${candidates} (not downloaded or published)`,
  `- Eligible canonical gallery images: ${images.length}`,
  `- Eligible canonical gallery videos: ${videos.length}`,
  `- Approved public gallery items: ${catalog.length}`,
  '- Pending approval: external manifest candidates remain private/unapproved',
  '- Excluded: private paths, unconfirmed external media, duplicate binaries, generated responsive derivatives, logos/icons and sensitive clinical footage',
  '',
  '## Categories',
  '',
  '| Category | Count |',
  '|---|---:|',
  ...Array.from(catalog.reduce((m, x) => m.set(x.category, (m.get(x.category) || 0) + 1), new Map())).sort().map(([k, v]) => `| ${k} | ${v} |`),
  ''
].join('\n');
const out = path.join(ROOT, 'docs', 'media-inventory.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, report);
console.log(report);
