'use strict';
/* Public gallery catalog. Only media marked public, visible and published in
 * the gallery data is shown. This status is not a clinical endorsement. */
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
const videoLabels = {
  '01_exterior_day_to_twilight.mp4': ['Clinic exterior at dusk', 'A view of the clinic exterior as daylight changes to evening.'],
  '02_entrance_and_reception.mp4': ['Clinic entrance and reception', 'A walk-through from the entrance into the reception area.'],
  '03_reception_and_lounge.mp4': ['Reception and lounge', 'A view of the reception desk and adjoining lounge.'],
  '04_corridor_and_office.mp4': ['Corridor and office', 'A view along a clinic corridor and into an office.'],
  '05_interior_design.mp4': ['Clinic interior', 'A tour of selected interior design details and shared spaces.']
};

const catalog = galleryFiles.map((name, index) => {
  const src = '/gallery/' + encodeURIComponent(name);
  const isVideo = /\.(mp4|webm|mov|m4v)$/i.test(name);
  const imageIndex = galleryFiles.slice(0, index).filter((file) => /\.png$/i.test(file)).length;
  const label = isVideo
    ? (videoLabels[name] || [name.replace(/\.[^.]+$/, ''), 'Clinic video'])
    : (galleryLabels[imageIndex] || 'Clinic gallery');
  return {
    id: 'gallery-' + (index + 1),
    kind: isVideo ? 'video' : 'image',
    src,
    thumbnail: src,
    title: Array.isArray(label) ? label[0] : label,
    alt: Array.isArray(label) ? label[0] : label,
    caption: Array.isArray(label) ? label[1] : label,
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
const awardVideoCaption = 'Award-event coverage from the International Glory Awards, credited to Zee Business and Times Magazine. This is an awards appearance, not an interview.';
catalog.push({
  id: 'award-event-zee-business-times',
  kind: 'video',
  src: '/assets/video/dr-vikas-singh-zee-business-times.mp4',
  thumbnail: '/images/doctors/dr-vikas-singh-media-poster.webp',
  poster: '/images/doctors/dr-vikas-singh-media-poster.webp',
  title: 'Award-event coverage',
  alt: awardVideoCaption,
  caption: awardVideoCaption,
  description: awardVideoCaption,
  category: 'Awards and Recognition',
  publicApproved: true,
  published: true,
  visible: true,
  galleryVisible: true,
  featured: false,
  order: catalog.length,
  source: 'public/assets/video',
  path: 'public/assets/video/dr-vikas-singh-zee-business-times.mp4',
  size: fs.statSync(path.join(__dirname, '..', 'public', 'assets', 'video', 'dr-vikas-singh-zee-business-times.mp4')).size
});

module.exports = { catalog, audit };
