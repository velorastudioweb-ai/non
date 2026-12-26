'use strict';

/*
 * Cross-section regression checks for the directory, locations, gallery and
 * blogs. This is repository-only QA; it does not open external destinations,
 * place calls, send messages or submit forms.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { allPages } = require('./structure');
const { doctors } = require('./quantum-health');
const { locations } = require('./locations');
const { catalog } = require('./media-catalog');
const { articles } = require('./published-blogs');

const dist = path.join(__dirname, '..', 'dist');
const html = (route) => fs.readFileSync(path.join(dist, route.replace(/^\//, ''), 'index.html'), 'utf8');
const pageRoutes = new Set(allPages.map((page) => page.url));
const directory = html('/meet-doctors/');
const locationsPage = html('/locations/');
const gallery = html('/gallery/');
const blogs = html('/blogs/');

assert.equal(doctors.length, 11, 'Directory must contain eleven doctor cards');
for (const doctor of doctors) {
  assert(pageRoutes.has(doctor.profileUrl), 'Missing doctor profile route: ' + doctor.profileUrl);
  assert(directory.includes(`href="${doctor.profileUrl}"`), 'Directory card missing profile link: ' + doctor.name);
}
assert(directory.includes('Dr. Sunitha Devaraj'));
assert(directory.includes('href="/doctors/dr-sunitha-devaraj/"'), 'Sunitha must use the standard doctor profile route');
assert(!directory.includes('There is no separate public profile route for this listing.'));
assert(directory.includes('This educational directory does not confirm current specialty'));
assert(!directory.includes('qh-doctor-card__status'), 'Repeated directory notice should be replaced by one introduction');
assert(directory.includes('href="/contact/"'));
for (const doctor of doctors.filter((doctor) => !doctor.portrait)) {
  assert(directory.includes(`Portrait not available for ${doctor.name}`), 'Missing neutral portrait fallback: ' + doctor.name);
}
for (const doctor of doctors.filter((doctor) => doctor.portrait)) {
  assert(directory.includes(`alt="${doctor.name}"`), 'Portrait alt text does not match approved name: ' + doctor.name);
  const portraitStem = path.basename(doctor.portrait.src, path.extname(doctor.portrait.src));
  assert(directory.includes(portraitStem), 'Approved portrait is missing: ' + doctor.name);
}
for (const doctor of doctors) {
  for (const claim of [doctor.designation, ...(doctor.qualifications || []), ...(doctor.specialisations || [])]) {
    if (claim) assert(!directory.includes(claim), 'Unsupported directory claim remains public: ' + claim);
  }
}

assert.equal(locations.length, 4, 'Expected four location records');
for (const location of locations) {
  assert(locationsPage.includes(`id="${location.id}"`), 'Missing location anchor: ' + location.id);
  assert(locationsPage.includes(`contact/?branch=${location.id}#appointment`), 'Missing branch enquiry link: ' + location.id);
  assert(locationsPage.includes(`Open ${location.name} in Google Maps`), 'Missing accessible map action: ' + location.name);
  assert(locationsPage.includes(`Get directions to ${location.name}`), 'Missing directions action: ' + location.name);
  assert(location.mapUrl && location.directionsUrl, 'Location must have map and directions URLs: ' + location.id);
}
assert(locationsPage.includes('Exact Ritz street address requires clinic confirmation.'));
assert(locationsPage.includes('exact suite is not documented here.'));
assert(!locationsPage.match(/opening hours|open daily|available every day/i), 'Opening hours must not be invented');

const initialMatch = gallery.match(/data-media-initial>([\s\S]*?)<\/script>/);
assert(initialMatch, 'Gallery must include its local initial data');
const galleryItems = JSON.parse(initialMatch[1]);
assert(galleryItems.length > 0 && galleryItems.length <= catalog.length,
  'Initial gallery data must be a non-empty subset of the approved catalog');
assert(gallery.includes('data-media-status'));
for (const item of galleryItems) {
  assert(item.alt && item.caption, 'Gallery items need descriptive labels: ' + item.src);
  if (item.kind === 'video') assert(item.src && item.title, 'Video needs a source and title');
}
const categories = new Set(galleryItems.map((item) => item.category));
assert(categories.has('Clinic Gallery') && categories.has('Awards and Recognition'));
assert(categories.has('Surgical') && categories.has('Non-Surgical'));
assert(categories.has('India Branch'));
for (const category of categories) {
  assert(galleryItems.some((item) => item.category === category), 'Gallery category has no source item: ' + category);
}
for (const item of galleryItems.filter((item) => item.kind === 'image')) {
  const local = path.join(__dirname, '..', 'public', decodeURIComponent(item.src).replace(/^\//, ''));
  assert(fs.existsSync(local), 'Gallery image source missing: ' + item.src);
}

assert.equal(articles.length, 10, 'Expected ten published blog articles');
for (const category of ['All Articles', 'Breast Enlargement Education', 'Patient Perspectives']) {
  assert(blogs.includes(`data-blog-filter="${category}"`), 'Missing blog filter: ' + category);
}
for (const article of articles) {
  assert(pageRoutes.has('/blogs/' + article.slug + '/'), 'Missing blog route: ' + article.slug);
  assert(blogs.includes(`href="/blogs/${article.slug}/"`), 'Missing blog card link: ' + article.slug);
  if (article.perspective) {
    const articleHtml = html('/blogs/' + article.slug + '/');
    assert(articleHtml.includes('Fictional educational scenario — not a real patient testimonial.'));
  }
}

console.log(JSON.stringify({
  doctors: doctors.length,
  locations: locations.length,
  galleryItems: galleryItems.length,
  galleryCategories: [...categories],
  blogs: articles.length,
  result: 'PASS'
}, null, 2));
