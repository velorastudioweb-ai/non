'use strict';
/* Public gallery catalog derived from the source-aware media audit. */
const { getAudit } = require('./media-audit');

const audit = getAudit();
const galleryEligible = audit.eligible.filter((record) =>
  record.kind === 'video' || record.category === 'Doctor Profiles'
);
const catalog = galleryEligible.map((record, index) => ({
  id: 'public-' + record.hash.slice(0, 16),
  kind: record.kind,
  src: record.src,
  thumbnail: record.thumbnail || record.src,
  poster: record.kind === 'video' ? '/images/doctors/dr-vikas-singh-media-poster.webp' : '',
  title: record.kind === 'video'
    ? 'Professional feature — Dr. Vikas Singh on Zee Business / Times'
    : record.title,
  alt: record.alt,
  caption: record.title,
  description: record.kind === 'video'
    ? 'Authorized professional media appearance. Award status is not asserted by this gallery title.'
    : record.title,
  category: record.kind === 'video' ? 'Awards and Recognition' : 'Doctor Profiles',
  publicApproved: true,
  published: true,
  visible: true,
  galleryVisible: true,
  featured: false,
  order: index,
  source: record.source,
  size: record.size,
  path: record.path,
  productCardUsage: record.productCardUsage
})).sort((a, b) => {
  const rank = (item) => item.category === 'Doctor Profiles' ? 0 : item.category === 'Awards and Recognition' ? 1 : 2;
  return rank(a) - rank(b) || a.title.localeCompare(b.title);
}).map((item, index) => Object.assign(item, { order: index }));

module.exports = { catalog, audit };
