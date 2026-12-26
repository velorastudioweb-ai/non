'use strict';

// Check the public profile without making external requests.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
for (const heading of ['About Dr. Vikas Singh', 'Education and qualifications', 'Memberships and affiliations',
  'Certifications and participation', 'Career and organizations', 'Awards and recognition',
  'Areas of Professional Focus', 'Dr. Vikas Singh — International Aesthetic Trainer', 'Services',
  'Zee Business award video', 'Related educational resources']) {
  assert(headings.includes(heading), 'Missing profile heading: ' + heading);
}
assert(html.includes('https://drvikassingh.co.in/about-us/'), 'Missing source attribution');
assert(html.includes('require confirmation'), 'Missing qualification of reported details');
for (const title of ['Kosmedixx Clinics', 'Bodyline Clinic', 'Ree Age Clinic',
  'Kosmedixx Global Aesthetic Institute', 'Celebrity Hair Transplant Surgeon',
  'Micro Bio FUE Hair Transplantation', 'DR. INJECTOR',
  'Zee Business award video']) {
  assert(html.includes(title), 'Missing sourced profile detail: ' + title);
}
for (const id of ['profile-about', 'profile-career', 'profile-training', 'profile-recognition',
  'profile-education', 'profile-affiliations', 'profile-focus', 'profile-trainer', 'profile-services', 'profile-award-video']) {
  assert(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), 'Broken profile navigation: ' + id);
}

assert(html.includes('Portrait of Dr. Vikas Singh not available'));
assert(html.includes('Celebrity Hair Transplant Surgeon &amp; Cosmetic Dermatologist'));
assert(html.includes('supplied material and are not independently verified'));
assert(html.includes('Portrait of Dr. Vikas Singh not available'), 'Missing neutral portrait fallback');
assert(!html.includes('luxury-burgundy-suit-editorial-portrait'), 'Unapproved portrait is public');
assert.equal((html.match(/<main\b/gi) || []).length, 1, 'Expected one main landmark');
assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected one H1');
const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
console.log(JSON.stringify({ headings: headings.length, attribution: true, result: 'PASS' }, null, 2));
