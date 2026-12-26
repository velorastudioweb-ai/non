'use strict';
/* Public gallery catalog. Only media marked public, visible and published in
 * the gallery data is shown. This status is not a clinical endorsement. */
const fs = require('fs');
const path = require('path');
const { getAudit } = require('./media-audit');
const { treatmentByRelativePath } = require('./treatment-media');
const { imageInfo } = require('./responsive-images');
const audit = getAudit();

const galleryDir = path.join(__dirname, '..', 'public', 'gallery');
function collectGalleryFiles(directory, prefix = '') {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? prefix + '/' + entry.name : entry.name;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectGalleryFiles(fullPath, relative);
    return /\.(png|jpe?g|mp4|webm|mov|m4v)$/i.test(entry.name) ? [relative] : [];
  });
}
const galleryFiles = collectGalleryFiles(galleryDir)
  .filter((name) => treatmentByRelativePath.get(name)?.galleryVisible !== false)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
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
const indiaBranchLabels = {
  '01_reception_lounge.jpg': ['India branch reception lounge', 'India branch reception lounge'],
  '02_front_desk.jpg': ['India branch front desk', 'India branch front desk'],
  '03_corridor.jpg': ['India branch corridor', 'India branch corridor'],
  '04_salon_floor.jpg': ['India branch salon floor', 'India branch salon floor'],
  '05_reception.jpg': ['India branch reception', 'India branch reception'],
  '06_corridor_warm.jpg': ['India branch warm corridor', 'India branch warm corridor'],
  '07_sofa.jpg': ['India branch lounge sofa', 'India branch lounge sofa']
};

const catalog = galleryFiles.map((name, index) => {
  const src = '/gallery/' + name.split('/').map(encodeURIComponent).join('/');
  const isVideo = /\.(mp4|webm|mov|m4v)$/i.test(name);
  const imageIndex = galleryFiles
    .slice(0, index)
    .filter((file) => !file.includes('/') && /\.png$/i.test(file))
    .length;
  const treatment = treatmentByRelativePath.get(name);
  const indiaLabel = name.startsWith('india/') ? indiaBranchLabels[name.split('/').pop()] : null;
  const label = treatment || indiaLabel || (isVideo
    ? (videoLabels[name] || [name.replace(/\.[^.]+$/, ''), 'Clinic video'])
    : (galleryLabels[imageIndex] || 'Clinic gallery'));
  const filePath = path.join(galleryDir, ...name.split('/'));
  const thumbnail = treatment ? treatment.thumbnail : (isVideo ? '' : src);
  const thumbnailInfo = thumbnail && imageInfo(thumbnail);
  return {
    id: treatment ? treatment.id : 'gallery-' + (index + 1),
    kind: treatment ? treatment.kind : (isVideo ? 'video' : 'image'),
    src: treatment ? treatment.src : src,
    thumbnail: thumbnailInfo ? thumbnailInfo.src : thumbnail,
    thumbnailSrcset: thumbnailInfo ? thumbnailInfo.srcset : '',
    thumbnailWidth: thumbnailInfo ? thumbnailInfo.width : 0,
    thumbnailHeight: thumbnailInfo ? thumbnailInfo.height : 0,
    title: treatment ? treatment.title : (Array.isArray(label) ? label[0] : label),
    alt: treatment ? treatment.alt : (Array.isArray(label) ? label[0] : label),
    caption: treatment ? treatment.caption : (Array.isArray(label) ? label[1] : label),
    description: treatment ? treatment.description : (isVideo ? 'Quantum Health clinic video.' : 'Quantum Health clinic interior and exterior photography.'),
    category: treatment ? treatment.category : (indiaLabel ? 'India Branch' : 'Clinic Gallery'),
    ...(treatment ? { treatment: treatment.treatment } : {}),
    publicApproved: true,
    published: true,
    visible: true,
    galleryVisible: true,
    featured: index === 0,
    order: index,
    source: 'public/gallery',
    path: path.join('public', 'gallery', ...name.split('/')).replace(/\\/g, '/'),
    size: fs.statSync(filePath).size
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
