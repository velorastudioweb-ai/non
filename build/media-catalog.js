'use strict';
/*
 * Canonical public media catalog. This deliberately consumes only local assets
 * already approved for the Quantum Health site. External media manifests are
 * editorial inventories and are never imported here.
 */
const { siteImages, doctorPortraits } = require('./site-images');

function titleFromAlt(alt) {
  return String(alt || 'Quantum Health media').replace(/\s+/g, ' ').trim().slice(0, 120);
}
function categoryFor(key) {
  if (/banner|panel/i.test(key)) return 'Professional Activities';
  return 'Educational Illustrations';
}
function item(id, src, title, category, extra) {
  return Object.assign({
    id, kind: 'image', src, thumbnail: src, title: titleFromAlt(title), alt: titleFromAlt(title),
    description: titleFromAlt(title), category, publicApproved: true,
    published: true, featured: false, order: 0, source: 'site'
  }, extra || {});
}

const images = [];
const seen = new Set();
Object.entries(siteImages).forEach(([key, value]) => {
  if (!value || !value.src || seen.has(value.src) || /logo|og-cover|hero-banner/i.test(value.src)) return;
  seen.add(value.src);
  images.push(item('site-' + key.replace(/[^a-z0-9]+/gi, '-').toLowerCase(), value.src, value.alt, categoryFor(key)));
});
Object.entries(doctorPortraits).forEach(([key, value]) => {
  if (!value || !value.src || seen.has(value.src)) return;
  seen.add(value.src);
  images.push(item('doctor-' + key, value.src, 'Professional portrait: ' + key, 'Doctor Profiles'));
});

const video = item('video-vikas-zee-business-times', '/assets/video/dr-vikas-singh-zee-business-times.mp4', 'Dr. Vikas Singh — Zee Business / Times professional appearance', 'Interviews and Press Coverage', {
  kind: 'video',
  thumbnail: '/images/doctors/dr-vikas-singh-media-poster.webp',
  poster: '/images/doctors/dr-vikas-singh-media-poster.webp',
  description: 'Authorized professional event appearance. This video is reused from the existing doctor profile and is not duplicated.',
  src: '/assets/video/dr-vikas-singh-zee-business-times.mp4'
});

const catalog = images.concat(video).map((entry, index) => Object.assign(entry, { order: index }));
module.exports = { catalog };
