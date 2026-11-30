'use strict';
/* Public gallery catalog. Only the approved media in public/gallery are shown. */
const fs = require('fs');
const path = require('path');
const { getAudit } = require('./media-audit');
const audit = getAudit();

const galleryDir = path.join(__dirname, '..', 'public', 'gallery');
const galleryFiles = fs.existsSync(galleryDir)
  ? fs.readdirSync(galleryDir)
    .filter((name) => /\.(png|mp4|webm|mov|m4v)$/i.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  : [];
const galleryLabels = [
  'Reception areas',
  'Entrance/facade',
  'Reception areas',
  'Reception areas',
  'Hallways',
  'Treatment room',
  'Exterior night',
  'Entrance/facade',
  'Consultation rooms',
  'Reception areas'
];

const catalog = galleryFiles.map((name, index) => {
  const src = '/gallery/' + encodeURIComponent(name);
  const isVideo = /\.(mp4|webm|mov|m4v)$/i.test(name);
  const imageIndex = galleryFiles.slice(0, index).filter((file) => /\.png$/i.test(file)).length;
  const label = isVideo
    ? name.replace(/\.[^.]+$/, '')
    : (galleryLabels[imageIndex] || 'Clinic gallery');
  return {
    id: 'gallery-' + (index + 1),
    kind: isVideo ? 'video' : 'image',
    src,
    thumbnail: src,
    title: label,
    alt: label,
    caption: label,
    description: isVideo ? 'Quantum Health clinic video.' : 'Quantum Health clinic interior and exterior photography.',
    category: 'Clinic Gallery',
    publicApproved: true,
    published: true,
    visible: true,
    galleryVisible: true,
    featured: index === 0,
    order: index,
    source: 'public/gallery',
    path: path.join('public', 'gallery', name).replace(/\\/g, '/'),
    size: fs.statSync(path.join(galleryDir, name)).size
  };
});

module.exports = { catalog, audit };
