'use strict';

// Check the public profile without making external requests.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
for (const heading of ['About Dr. Vikas Singh', 'Education', 'Memberships and affiliations',
  'Certifications and participation', 'Career and organizations', 'Awards and recognition',
  'Services', 'Related educational resources', 'Areas of Professional Focus']) {
  assert(headings.includes(heading), 'Missing profile heading: ' + heading);
}
assert(html.includes('https://drvikassingh.co.in/about-us/'), 'Missing source attribution');
assert(html.includes('require confirmation'), 'Missing qualification of reported details');
for (const title of ['Kosmedixx Clinics', 'Bodyline Clinic', 'Ree Age Clinic',
  'Kosmedixx Global Aesthetic Institute', 'Non-Surgical Breast Enhancement &amp; Liquid Breast Lift',
  'Non-Surgical Tummy Tuck &amp; Abdominal Contouring', 'Micro Bio FUE Hair Transplantation',
  'Liquid Facelift, Non-Surgical Facelift &amp; Anti-Ageing',
  'Image Makeover, Body Transformation &amp; Non-Surgical Mommy Makeover']) {
  assert(html.includes(title), 'Missing sourced profile detail: ' + title);
}
for (const id of ['profile-about', 'profile-career', 'profile-focus', 'profile-training', 'profile-recognition']) {
  assert(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), 'Broken profile navigation: ' + id);
}

assert(html.includes('Portrait of Dr. Vikas Singh not available'));
assert(html.includes('Professional profile'));
assert(html.includes('Degree titles and awarding institutions are being confirmed'));
assert(html.includes('Product training does not by itself establish professional accreditation'));
for (const phrase of [
  'KMC 71830',
  'Over 20 years',
  'Best Cosmetic Physician, South India, 2023',
  'La Crown Aesthetic',
  'PG Diploma in Clinical Dermatology'
]) {
  assert(!html.includes(phrase), 'Unapproved profile claim remains public: ' + phrase);
}
assert(html.includes('Product training does not by itself establish professional accreditation'), 'Missing training qualification');
assert(html.includes('Portrait of Dr. Vikas Singh not available'), 'Missing neutral portrait fallback');
assert(!html.includes('AIIMS (Bangalore Medical College'), 'Ambiguous degree wording is public');
assert(!html.includes('luxury-burgundy-suit-editorial-portrait'), 'Unapproved portrait is public');
assert.equal((html.match(/<main\b/gi) || []).length, 1, 'Expected one main landmark');
assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected one H1');
const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
assert(!JSON.stringify(schema).includes('AIIMS'), 'Unconfirmed degree in schema');
assert(!JSON.stringify(schema).includes('Global Impact Award'), 'Unconfirmed award in schema');
console.log(JSON.stringify({ headings: headings.length, attribution: true, result: 'PASS' }, null, 2));
