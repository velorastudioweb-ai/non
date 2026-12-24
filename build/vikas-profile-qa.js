'use strict';

/*
 * Public-profile safety checks. These inspect generated HTML only and never
 * contact an external source or submit a form.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vikasData = require('./vikas-profile-data');

const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const sectionHeadings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
const schemaJson = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
for (const heading of [
  'About Dr. Vikas Singh',
  'Education',
  'Memberships and affiliations',
  'Certifications and participation',
  'Career and organizations',
  'Awards and recognition',
  'Services'
]) {
  assert(sectionHeadings.includes(heading), 'Missing required profile heading: ' + heading);
}

for (const phrase of [
  'reference photograph',
  'luxury-burgundy-suit-editorial-portrait'
]) {
  assert(!html.includes(phrase), 'Unsupported/editorial phrase remains public: ' + phrase);
}

assert(html.includes('Portrait of Dr. Vikas Singh not available'));
assert(html.includes('Professional profile'));
assert(html.includes('Degree titles, awarding institutions'));
assert(html.includes('Product training is not professional accreditation.'));
assert(html.includes('No doctor-specific service list'));
for (const phrase of [
  'AIIMS (Bangalore Medical College and Research Centre)',
  'Clinical Dermatology — Cardiff University',
  'American Academy of Aesthetic Medicine',
  'International Society of Hair Restoration Surgery',
  'Best Cosmetic Physician',
  'Global Impact Award',
  'Founder and CEO',
  'Mission:',
  'Vision:',
  'Aesthetics with Ethics',
  'Micro Bio-FUE Hair Transplant',
  'European Federation of Aesthetic Medicine and Surgery',
  'supplied/reference material',
  'pending owner approval',
  'reference award photograph'
]) {
  assert(!html.includes(phrase), 'Unapproved profile claim remains public: ' + phrase);
}
for (const recognition of vikasData.recognitions) {
  assert(!html.includes(recognition.title), 'Draft recognition title remains public: ' + recognition.title);
}
assert(!JSON.stringify(schemaJson).includes('AIIMS'), 'Unverified education entered public schema.');
assert(!JSON.stringify(schemaJson).includes('Global Impact Award'), 'Unverified recognition entered public schema.');
assert(!JSON.stringify(schemaJson).includes('Founder and CEO'), 'Unverified leadership title entered public schema.');
assert(!html.includes('Best Cosmetic Physician'), 'Draft recognition record was published.');
assert(!html.includes('European Federation of Aesthetic Medicine and Surgery (EFAMS)'), 'Draft career record was published.');

console.log(JSON.stringify({
  requiredHeadings: sectionHeadings.length,
  publicMembershipEntries: 0,
  publicRecognitionEntries: 0,
  portraitFallback: true,
  result: 'PASS'
}, null, 2));
