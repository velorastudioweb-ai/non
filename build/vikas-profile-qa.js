'use strict';

/*
 * Public-profile safety checks. These inspect generated HTML only and never
 * contact an external source or submit a form.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const sectionHeadings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
const membershipSection = html.match(/<h2>Memberships and affiliations<\/h2>([\s\S]*?)<\/section>/);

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
  'AIIMS (Bangalore Medical College and Research Centre)',
  'Founder and CEO',
  'Best Cosmetic Physician',
  'Global Impact Award',
  'Mission:',
  'Vision:',
  'pending owner approval',
  'reference photograph',
  'luxury-burgundy-suit-editorial-portrait'
]) {
  assert(!html.includes(phrase), 'Unsupported/editorial phrase remains public: ' + phrase);
}

assert(html.includes('Approved portrait not available for Dr. Vikas Singh'));
assert(html.includes('Product training is not presented as professional accreditation.'));
assert(html.includes('Clinic services listed in the supplied source:'));
assert(html.includes('Clinic-level source listing only; not a doctor-specific claim.'));
assert(membershipSection && !/<li>/.test(membershipSection[1]), 'Membership entries must not be published pending confirmation.');
assert(membershipSection && !/<h3>/.test(membershipSection[1]), 'Memberships must remain distinct from training headings.');

console.log(JSON.stringify({
  requiredHeadings: sectionHeadings.length,
  publicMembershipEntries: 0,
  portraitFallback: true,
  result: 'PASS'
}, null, 2));
