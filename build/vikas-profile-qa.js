'use strict';

// Check the published profile without external requests.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
for (const heading of ['About Dr. Vikas Singh', 'Certifications and participation',
  'Awards and recognition', 'Related educational resources', 'Areas of professional focus']) {
  assert(headings.includes(heading), 'Missing profile heading: ' + heading);
}
for (const heading of ['Career and organizations', 'Approach to care', 'Services', 'Education', 'Memberships and affiliations']) {
  assert(!headings.includes(heading) && !html.includes('<h3>' + heading + '</h3>'), 'Removed heading remains: ' + heading);
}
for (const id of ['profile-about', 'profile-focus', 'profile-training', 'profile-recognition']) {
  assert(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), 'Broken profile navigation: ' + id);
}
assert(!html.includes('Product training does not by itself establish'), 'Removed training note remains');
assert(html.includes('alt="Dr. Vikas Singh"'), 'Missing portrait alt text');
assert(html.includes('/images/doctors/dr-vikas-singh-profile-480.webp') && html.includes('/images/doctors/dr-vikas-singh-profile-960.webp'), 'Missing responsive portrait');
assert(!html.includes('Portrait of Dr. Vikas Singh not available'), 'Portrait fallback remains');
assert.equal((html.match(/<main\b/gi) || []).length, 1, 'Expected one main landmark');
assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected one H1');
console.log(JSON.stringify({ headings: headings.length, responsivePortrait: true, result: 'PASS' }, null, 2));
