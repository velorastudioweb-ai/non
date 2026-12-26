'use strict';
/* Public gallery feed. Only explicitly approved and published records leave
 * private CMS storage. Drafts, unapproved clinical media and private paths are
 * never returned to anonymous callers. */
const L = require('../_qh/lib');
const { catalog } = require('../../build/media-catalog');
const { imageInfo } = require('../../build/responsive-images');
function inGalleryScope(item) {
  return (item.kind === 'image' || item.kind === 'video')
    && (/^\/gallery\//.test(item.src || '') || item.src === '/assets/video/dr-vikas-singh-zee-business-times.mp4');
}

module.exports = async function handler(req, res) {
  try {
    const doc = await L.readDoc('gallery.json', { items: [] });
    const overrides = await L.readDoc('media/library-overrides.json', { items: {} });
    const local = catalog.map((item) => Object.assign({}, item, overrides.items && overrides.items[item.id] || {}));
    // The public gallery is intentionally limited to the approved files in
    // public/gallery; CMS media must not add extra items to this page.
    const cmsItems = [];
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
      .map((item) => {
        const thumbnail = item.thumbnail || (item.kind === 'video' ? '' : item.src || '');
        const thumbnailInfo = thumbnail && imageInfo(thumbnail);
        return {
        id: item.id, alt: item.alt || item.title,
        title: item.title || (item.kind === 'video' ? 'Professional video' : 'Doctor Profile'),
        category: item.category || 'Awards and Recognition',
        treatment: item.treatment || null,
        caption: item.caption || item.title,
        description: item.description, kind: item.kind === 'video' ? 'video' : 'image',
        thumbnail: thumbnailInfo ? thumbnailInfo.src : thumbnail,
        thumbnailSrcset: thumbnailInfo ? thumbnailInfo.srcset : '',
        thumbnailWidth: thumbnailInfo ? thumbnailInfo.width : 0,
        thumbnailHeight: thumbnailInfo ? thumbnailInfo.height : 0,
        featured: item.featured === true,
        src: item.src || (item.mediaId ? '/api/qh/file/media/gallery/' + encodeURIComponent(item.mediaId) : ''),
        poster: item.poster || '', before: item.before || null, after: item.after || null
        };
      });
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
