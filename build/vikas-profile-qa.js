'use strict';

// Check the published profile without external requests.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'doctors', 'dr-vikas-singh', 'index.html'), 'utf8');
const headings = [...html.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]);
for (const heading of ['About Dr. Vikas Singh', 'Career and organizations', 'Areas of professional focus',
  'Education and qualifications', 'Memberships and affiliations', 'Certifications and participation',
   'Awards and recognition', 'Dr. Vikas Singh — International Aesthetic Trainer', 'Services', 'Zee Business award video',
   'Related educational resources']) {
  assert(headings.includes(heading), 'Missing profile heading: ' + heading);
}
for (const id of ['profile-about', 'profile-career', 'profile-focus', 'profile-education',
  'profile-memberships', 'profile-training', 'profile-recognition', 'profile-services',
    'profile-trainer', 'profile-award-video']) {
  assert(html.includes('id="' + id + '"') && html.includes('href="#' + id + '"'), 'Broken profile navigation: ' + id);
}
assert(html.includes('require confirmation') || html.includes('not independently verified'), 'Profile must qualify source-reported details');
assert(html.includes('reported'), 'Profile must identify reported claims');
assert(html.includes('over 20 years'), 'Reported experience missing');
assert(html.includes('Hong Kong'), 'Updated profile base missing');
assert(html.includes('over 20 years'), 'Biography experience detail missing');
assert(html.includes('Founder &amp; CEO of Kosmedixx Clinics'), 'Biography leadership detail missing');
assert(html.includes('PRECISION. INNOVATION. EXCELLENCE.'), 'Biography principles missing');
assert(html.includes('Chief Consultant with Apollo Hospital'), 'Apollo role missing');
assert(html.includes('AIIMS (Bangalore Medical College and Research Centre)'), 'Updated education missing');
assert(html.includes('American Board of Hair Restoration'), 'Updated membership missing');
assert(html.includes('Restylane Fillers'), 'Updated training missing');
assert(!html.includes('+91') && !html.includes('drvikas090909@gmail.com'), 'Contact information must not be added from supplied treatment assets');
assert(html.includes('/assets/video/dr-vikas-singh-zee-business-times.mp4'), 'Zee award video missing');
assert(html.includes('dr-vikas-singh-media-poster.webp'), 'Zee award video poster missing');
assert(html.includes('Doctor Transform'), 'Biography known-as detail missing');
assert(html.includes('Vampire Facelifts'), 'Biography expertise detail missing');
assert(html.includes('Kosmedixx Global Aesthetic Institute'), 'Organization missing');
assert(html.includes('Micro Bio FUE'), 'Service/training detail missing');
assert(html.includes('European Federation of Aesthetic Medicine and Surgery'), 'EFAMS detail missing');
assert(html.includes('qh-vikas-award-feature'), 'Awards feature layout missing');
assert(html.includes('dr-vikas-singh-award-480.webp'), 'Awards image missing');
assert(html.includes('globally recognized Celebrity Hair Transplant Surgeon'), 'Awards biography missing');
assert(html.includes('Kosmedixx Global Aesthetic Institute'), 'Organization detail missing');
assert(html.includes('Clinical Dermatology'), 'Education detail missing');
assert(html.includes('Botox'), 'Services detail missing');
assert(!html.includes('Cosmetic Physician &amp; Hair Transplant Surgeon'), 'Removed hero title remains');
assert(!html.includes('qh-vikas-hero__bio'), 'Removed hero biography remains');
assert(!html.includes('Send an appointment enquiry'), 'Removed hero appointment CTA remains');
assert(html.includes('International Academy of Adistem'), 'Updated credentials missing');
assert(html.includes('Aesthetic Physician Fellowship'), 'Fellowship detail missing');
assert(html.includes('INTERNATIONAL AESTHETIC TRAINER'), 'Trainer title missing');
assert(html.includes('Kosmedix Global Aesthetic Institute (KGAI)'), 'Trainer institute missing');
assert(html.includes('DR. INJECTOR'), 'Trainer identity missing');
assert(html.includes('Complication Management'), 'Trainer methodology missing');
assert(html.includes('qh-vikas-training-gallery'), 'Trainer image gallery missing');
assert.equal((html.match(/\/images\/vikas-training\//g) || []).length, 5, 'Five trainer images missing');
for (const role of ['Kosmedixx Clinics — Founder &amp; CEO', 'Kosmedixx Global Aesthetic Institute — Founder', 'Bodyline Clinic — Founder', 'Ree Age Clinic — Founder', 'European Federation of Aesthetic Medicine and Surgery (EFAMS) — co-founder or unspecified role in supplied material', 'La Crown Aesthetic — co-founder in supplied material']) {
  assert(html.includes('<strong>' + role + '</strong>'), 'Career role is not bold: ' + role);
}
assert(!html.includes('Reported languages are English and Hindi'), 'Removed language notice remains');
assert(!html.includes('Medical registration is reported as KMC 71830'), 'Removed registration notice remains');
assert(!html.includes('The following education and qualification records are reported'), 'Removed education notice remains');
assert(!html.includes('Clinic locations'), 'Removed clinic locations section remains');
assert(!html.includes('Appointment and contact'), 'Removed appointment section remains');
assert(!html.includes('Sources and verification note'), 'Removed sources section remains');
assert(html.includes('luxury-burgundy-suit-editorial-portrait-480.webp') && html.includes('luxury-burgundy-suit-editorial-portrait-960.webp'), 'Replacement Vikas portrait is missing');
assert(html.includes('Celebrity Hair Transplant Surgeon &amp; Cosmetic Dermatologist'), 'Hero subtitle missing');
assert(fs.statSync(path.join(__dirname, '..', 'public', 'images', 'doctors', 'luxury-burgundy-suit-editorial-portrait-480.webp')).size > 1000, 'Mobile portrait file is empty');
assert(fs.statSync(path.join(__dirname, '..', 'public', 'images', 'doctors', 'luxury-burgundy-suit-editorial-portrait-960.webp')).size > 1000, 'Desktop portrait file is empty');
assert(html.includes('globally recognized celebrity hair transplant surgeon'), 'Hero biography missing');
assert(html.includes('qh-vikas-hero__bio'), 'Hero biography layout missing');
assert.equal((html.match(/<main\b/gi) || []).length, 1, 'Expected one main landmark');
assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected one H1');
console.log(JSON.stringify({ headings: headings.length, responsivePortrait: true, result: 'PASS' }, null, 2));
