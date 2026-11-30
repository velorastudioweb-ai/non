'use strict';
/* Public gallery feed. Only explicitly approved and published records leave
 * private CMS storage. Drafts, unapproved clinical media and private paths are
 * never returned to anonymous callers. */
const L = require('../_qh/lib');

module.exports = async function handler(req, res) {
  try {
    const doc = await L.readDoc('gallery.json', { items: [] });
    const items = (Array.isArray(doc.items) ? doc.items : [])
      .filter((item) => item && item.published !== false && item.publicApproved === true)
      .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
      .map((item) => ({
        id: item.id, title: item.title, category: item.category, caption: item.caption,
        description: item.description, kind: item.kind === 'video' ? 'video' : 'image',
        src: item.src || (item.mediaId ? '/api/qh/file/media/gallery/' + encodeURIComponent(item.mediaId) : ''),
        poster: item.poster || '', before: item.before || null, after: item.after || null
      }));
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.end(JSON.stringify({ items, updatedAt: doc.updatedAt || null }));
  } catch (error) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: 'Gallery is temporarily unavailable.' }));
  }
};
