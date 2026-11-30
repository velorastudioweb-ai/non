'use strict';
/* Public gallery feed. Only explicitly approved and published records leave
 * private CMS storage. Drafts, unapproved clinical media and private paths are
 * never returned to anonymous callers. */
const L = require('../_qh/lib');
const { catalog } = require('../../build/media-catalog');
function inGalleryScope(item) {
  return item.kind === 'video' ||
    item.category === 'Doctor Profiles' ||
    /\/images\/doctors\//i.test(String(item.src || item.thumbnail || ''));
}

module.exports = async function handler(req, res) {
  try {
    const doc = await L.readDoc('gallery.json', { items: [] });
    const overrides = await L.readDoc('media/library-overrides.json', { items: {} });
    const local = catalog.map((item) => Object.assign({}, item, overrides.items && overrides.items[item.id] || {}));
    const cmsItems = (Array.isArray(doc.items) ? doc.items : [])
      .filter((item) => item && item.published !== false && item.publicApproved === true)
      .filter((item) => item.galleryVisible !== false)
      .filter(inGalleryScope)
      .map((item) => Object.assign({ source: 'cms' }, item));
    const seen = new Set();
    const items = local.concat(cmsItems)
      .filter((item) => item.visible !== false && item.published !== false && item.publicApproved === true)
      .filter(inGalleryScope)
      .sort((a, b) => {
        const aVideo = a.kind === 'video' ? 1 : 0;
        const bVideo = b.kind === 'video' ? 1 : 0;
        return aVideo - bVideo || (Number(a.order) || 0) - (Number(b.order) || 0);
      })
      .filter((item) => {
        const key = item.src || item.mediaId || item.id;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .map((item) => ({
        id: item.id, alt: item.alt || item.title,
        title: item.kind === 'video'
          ? 'Professional feature — Dr. Vikas Singh on Zee Business / Times'
          : (item.title || 'Doctor Profile'),
        category: item.kind === 'video' ? 'Awards and Recognition' : 'Doctor Profiles',
        caption: item.caption || item.title,
        description: item.description, kind: item.kind === 'video' ? 'video' : 'image',
        thumbnail: item.thumbnail || item.src || '',
        featured: item.featured === true,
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
