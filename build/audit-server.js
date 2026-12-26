'use strict';
// Audit a frozen production build so another local build cannot remove assets
// in the middle of a browser run. Each run owns its own temporary snapshot.
const fs = require('fs');
const path = require('path');
const { imageInfo } = require('./responsive-images');
const os = require('os');
const http = require('http');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
async function startAuditServer(base) {
  if (base) {
    await fetch(base);
    return { base, close: async () => {} };
  }
  const parent = path.join(os.tmpdir(), 'opencode');
  fs.mkdirSync(parent, { recursive: true });
  const snapshot = fs.mkdtempSync(path.join(parent, 'responsive-'));
  // Windows can transiently fail a recursive copy (antivirus/indexer lock).
  // Retry a clean snapshot before aborting a long browser audit.
  const source = path.join(__dirname, '../dist');
  for (let attempt = 1; ; attempt++) {
    try {
      fs.cpSync(source, snapshot, { recursive: true, force: true });
      break;
    } catch (error) {
      if (attempt >= 3) throw error;
      fs.rmSync(snapshot, { recursive: true, force: true });
      fs.mkdirSync(snapshot, { recursive: true });
      console.warn('Snapshot copy retry ' + attempt + ': ' + error.message);
    }
  }
  const server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/api/contact') return require('../api/contact')(req, res);
    if (pathname === '/api/qh/content' || pathname === '/api/qh/content/') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ overlay: {}, site: {} }));
    }
    if (pathname === '/api/qh/gallery' || pathname === '/api/qh/gallery/') {
      // The browser audit must be deterministic and must not depend on the
      // production-only private Blob store. Serve the approved local catalog
      // through the same public response shape as the serverless endpoint.
      const { catalog } = require('./media-catalog');
      const seen = new Set();
      const items = catalog
        .filter((item) => item.visible !== false && item.published !== false && item.publicApproved === true)
        .filter((item) => (item.kind === 'image' || item.kind === 'video')
          && (/^\/gallery\//.test(item.src || '') || item.src === '/assets/video/dr-vikas-singh-zee-business-times.mp4'))
        .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
        .filter((item) => {
          const key = item.src || item.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .map((item) => {
          const thumbnail = item.thumbnail || (item.kind === 'video' ? '' : item.src || '');
          const thumbnailInfo = thumbnail && imageInfo(thumbnail);
          return {
          id: item.id,
          alt: item.alt || item.title,
          title: item.title || 'Gallery item',
          category: item.category || 'Gallery',
          caption: item.caption || item.title,
          description: item.description,
          kind: item.kind === 'video' ? 'video' : 'image',
          thumbnail: thumbnailInfo ? thumbnailInfo.src : thumbnail,
          thumbnailSrcset: thumbnailInfo ? thumbnailInfo.srcset : '',
          thumbnailWidth: thumbnailInfo ? thumbnailInfo.width : 0,
          thumbnailHeight: thumbnailInfo ? thumbnailInfo.height : 0,
          featured: item.featured === true,
          src: item.src || '',
          poster: item.poster || '',
          before: item.before || null,
          after: item.after || null
          };
        });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ items, updatedAt: null }));
    }
    const requested = path.resolve(snapshot, '.' + pathname);
    let file = requested;
    if (!file.startsWith(snapshot + path.sep) && file !== snapshot) { res.writeHead(400); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    const exists = fs.existsSync(file) && fs.statSync(file).isFile();
    if (!exists) file = path.join(snapshot, '404.html');
    res.writeHead(exists ? 200 : 404, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  return {
    base: 'http://127.0.0.1:' + server.address().port,
    close: async () => {
      await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
      fs.rmSync(snapshot, { recursive: true, force: true });
    }
  };
}
module.exports = { startAuditServer };
