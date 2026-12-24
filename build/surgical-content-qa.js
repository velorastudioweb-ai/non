'use strict';

/*
 * Surgical content regression checks. These are static, repository-only
 * assertions and do not contact clinics, regulators or external sources.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { allPages } = require('./structure');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const readPage = (route) => fs.readFileSync(
  path.join(dist, route.replace(/^\//, ''), 'index.html'),
  'utf8'
);
const text = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const surgicalRoutes = allPages
  .filter((page) => page.section === 'surgical' || page.url === '/surgical-breast-enhancement/')
  .map((page) => page.url);
assert(surgicalRoutes.length >= 50, 'Surgical route registry unexpectedly shrank');
for (const route of surgicalRoutes) {
  assert(fs.existsSync(path.join(dist, route.replace(/^\//, ''), 'index.html')), `Missing surgical output: ${route}`);
}

const overview = text(readPage('/surgical-breast-enlargement/'));
for (const phrase of ['Breast augmentation options', 'Implant choices and long-term care', 'Breast augmentation', 'Breast implants', 'Fat transfer', 'Breast revision']) {
  assert(overview.includes(phrase), `Surgical overview missing: ${phrase}`);
}
assert(overview.includes('augmentation') && overview.includes('fat transfer'));

const augmentation = text(readPage('/surgical/breast-augmentation/'));
for (const phrase of ['Before deciding', 'Breast augmentation FAQs', 'How the procedure is usually performed', 'Risks and safety', 'Recovery and results']) {
  assert(augmentation.includes(phrase), `Augmentation page missing: ${phrase}`);
}

const implants = text(readPage('/breast-implants/'));
for (const phrase of ['Filling, surface and shape', 'Placement and incisions', 'Longevity, monitoring and revision']) {
  assert(implants.includes(phrase), `Implant page missing: ${phrase}`);
}
assert(!implants.includes('as high as 36%'), 'Unsupported revision headline figure remains on implant overview');
assert(implants.includes('Published revision rates vary by device, patient group'));

const safety = text(readPage('/breast-implant-safety/'));
assert(!safety.includes('as high as 36%'), 'Unsupported revision headline figure remains on safety page');
assert(safety.includes('Monitoring, not reassurance'));

const lift = text(readPage('/surgical/breast-lift/'));
assert(lift.includes('does not add volume') && lift.includes('Scars are permanent'));

const fillerRemoval = text(readPage('/surgical/breast-filler-removal/'));
assert(fillerRemoval.includes('complete removal is not always possible'));
assert(text(readPage('/surgical/breast-filler-removal/permanent-unknown/')).toLowerCase().includes('permanent or unknown'));

const warningSigns = text(readPage('/surgical/breast-surgery-warning-signs/'));
assert(warningSigns.includes('Seek emergency care'));
assert(warningSigns.includes('A prompt call is better than waiting'));
assert(!warningSigns.includes('submit an enquiry') && !warningSigns.includes('appointment form'), 'Warning-sign page must not imply the enquiry form handles emergencies');

const fatTransfer = text(readPage('/surgical/fat-transfer-breast-augmentation/'));
assert(fatTransfer.includes('proportion that remains over time, vary'));
assert(fatTransfer.includes('more than one procedure may be needed'));
assert(fatTransfer.includes('relatively small increase'));

const revision = text(readPage('/surgical/breast-revision/'));
assert(revision.includes('not lifetime devices'));
assert(revision.includes('capsular contracture'));
assert(revision.includes('implant exchange') && revision.includes('removal'));

const implantChoice = text(readPage('/surgical/silicone-vs-saline-implants/'));
assert(implantChoice.includes('US FDA') && implantChoice.includes('Ask your surgeon what is recommended where you live'));
assert(implantChoice.includes('silicone elastomer shell'));

assert(augmentation.includes('American Society of Plastic Surgeons'));
assert(augmentation.includes('United States practice and regulation'));
assert(augmentation.includes('does not replace assessment'));
assert(!augmentation.includes('guarantee a specific cup size'));

const source = fs.readFileSync(path.join(root, 'build', 'surgical-subpages-content.js'), 'utf8');
assert(source.includes('draft for clinician review'));
assert(source.includes('current Indian device rules'));
assert(!source.includes('guarantee a specific cup size'));

const bapras = text(readPage('/research/'));
assert(bapras.includes('written for people considering breast enlargement in the United Kingdom'));
assert(!bapras.includes('no regular follow-up or scans are needed'));
assert(!bapras.includes('about 1% of patients have a re-operation each year'));

console.log(JSON.stringify({
  surgicalRoutes: surgicalRoutes.length,
  groups: ['augmentation', 'implants', 'fat transfer', 'lift', 'revision', 'reduction', 'chest surgery', 'filler removal'],
  result: 'PASS'
}, null, 2));
