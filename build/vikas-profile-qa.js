'use strict';

// Check the published profile without external requests.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
for (const heading of ['About Dr. Vikas Singh', 'Career and organizations', 'Areas of professional focus',
  'Education and qualifications', 'Memberships and affiliations', 'Certifications and participation',
  'Awards and recognition', 'Services', 'Clinic locations', 'Appointment and contact',
  'Related educational resources', 'Sources and verification note']) {
  assert(headings.includes(heading), 'Missing profile heading: ' + heading);
}
for (const id of ['profile-about', 'profile-career', 'profile-focus', 'profile-education',
  'profile-memberships', 'profile-training', 'profile-recognition', 'profile-services',
  'profile-locations', 'profile-contact']) {
  assert(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), 'Broken profile navigation: ' + id);
}
assert(html.includes('require confirmation'), 'Profile must qualify source-reported details');
assert(html.includes('reported'), 'Profile must identify reported claims');
assert(html.includes('over 20 years'), 'Reported experience missing');
assert(html.includes('Bengaluru'), 'Reported base missing');
assert(html.includes('Kosmedixx Global Aesthetic Institute'), 'Organization missing');
assert(html.includes('Micro Bio FUE'), 'Service/training detail missing');
assert(html.includes('KMC 71830'), 'Registration detail missing');
assert(html.includes('European Federation of Aesthetic Medicine and Surgery'), 'EFAMS detail missing');
assert(html.includes('Kosmedixx Global Aesthetic Institute'), 'Organization detail missing');
assert(html.includes('Clinical Dermatology'), 'Education detail missing');
assert(html.includes('Botox'), 'Services detail missing');
assert(html.includes('Cosmetic Physician &amp; Hair Transplant Surgeon'), 'Professional title missing');
assert(html.includes('Doctor Transform'), 'Known-as detail missing');
assert(html.includes('English and Hindi'), 'Language detail missing');
assert(html.includes('Aesthetic Physician Fellowship'), 'Fellowship detail missing');
assert(html.includes('Koramangala'), 'Clinic location missing');
assert(html.includes('drvikas090909@gmail.com'), 'Contact detail missing');
assert(html.includes('Clinictor biography'), 'Source link missing');
assert(html.includes('alt="Dr. Vikas Singh"'), 'Missing portrait alt text');
assert(html.includes('/images/doctors/dr-vikas-singh-profile-480.webp') && html.includes('/images/doctors/dr-vikas-singh-profile-960.webp'), 'Missing responsive portrait');
assert(fs.statSync(path.join(__dirname, '..', 'dist', 'images', 'doctors', 'dr-vikas-singh-profile-480.webp')).size > 1000, 'Mobile portrait file is empty');
assert(fs.statSync(path.join(__dirname, '..', 'dist', 'images', 'doctors', 'dr-vikas-singh-profile-960.webp')).size > 1000, 'Desktop portrait file is empty');
assert(!html.includes('Portrait of Dr. Vikas Singh not available'), 'Portrait fallback remains');
assert.equal((html.match(/<main\b/gi) || []).length, 1, 'Expected one main landmark');
assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected one H1');
console.log(JSON.stringify({ headings: headings.length, responsivePortrait: true, result: 'PASS' }, null, 2));
