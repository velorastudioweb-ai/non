'use strict';

const { doctorPortraits, siteImages } = require('./site-images');
const { locations: globalLocations } = require('./locations');
const { site } = require('./content');
const vikasData = require('./vikas-profile-data');

const vikasEducation = [
  'MBBS, AIIMS (Bangalore Medical College and Research Centre)',
  'Clinical Dermatology — Cardiff University, Wales, U.K.'
];
const vikasMembershipList = [
  'American Academy of Aesthetic Medicine (U.S.A.)',
  'International Academy Adistem for Stem Cell Therapy (Australia)',
  'International Society of Hair Restoration Surgery (ISHRS)',
  'American Board of Hair Restoration & Surgery'
];
const vikasCertificationList = [
  'Botox — Allergan, U.S.A.',
  'Restylene Fillers — Sweden',
  'Juviderm — U.S.A.',
  'Laser Hair Reduction — Miles Man, Spain',
  'Alma Laser, Soprano Titanium — Israel',
  'Ultra Former HIFU — U.K.',
  'Micro Bio FUE Hair Transplant — ISHRS',
  'Non-Surgical Breast Dermal Filler — AAAM (U.S.A.)',
  'AAA Stem Cell Therapy — Adistem (Australia)',
  'Sculptra — Galderma (Switzerland)'
];
const vikasServices = [
  'Micro Bio-FUE Hair Transplant',
  'PRP & GFC Hair Therapy',
  'Botox & Fillers',
  'PDO Threads',
  'Exosome Facial Therapy',
  'Body Contouring & Double Chin Reduction',
  'Stem Cell Anti-Aging Therapy',
  'Acne, Pigmentation and Scar Repair',
  'Skin Laser Rejuvenation',
  'Morpheus MNRF',
  'DHI in Hair Transplant',
  'Sexual Wellness',
  'Cosmetic Surgery',
  'Non-Surgical Breast Lift',
  'Laser Hair Reduction',
  'IV Vitamin Therapy',
  'EECP-ECMR',
  'Chelation / Ozone Therapy'
];

// Structured Quantum Health content. The supplied Dr. Vikas Singh portrait is
// published from the local image registry; other clinician portraits remain
// governed by their individual registry entries.
const doctors = [
  { id:'vikas', name:'Dr. Vikas Singh', designation:'Professional profile', specialisations:[], qualifications:[], slug:'dr-vikas-singh' },
  { id:'surindher', name:'Dr. Surindher D.S.A', designation:'Plastic Surgeon', qualifications:['MBBS','MS (General Surgery)','MCh (Plastic Surgery)'], slug:'dr-surindher-dsa' },
  { id:'amod', name:'Dr. Amod Rao', designation:'Consultant — Cosmetic Surgery', qualifications:['MBBS','MS (General Surgery)','Fellowship in Aesthetic Surgery (Brazil)'], slug:'dr-amod-rao' },
  { id:'arivazhagan', name:'Dr. Arivazhagan', designation:'Cardiologist, Cardiothoracic & Vascular Surgeon', qualifications:['MBBS','MCh (Cardio Thoracic & Vascular Surgery)','MS (General Surgery)'], experience:'38 Years Experience', slug:'dr-arivazhagan' },
  { id:'subramini', name:'Dr. Subramini', designation:'Consultant Cosmetic, Plastic & Craniofacial Reconstructive Surgeon', qualifications:[], suppliedQualifications:['MS, MCh, F.I.C.S., F.A.I.S., Ph.D.','ALIMS (Bangalore Medical College & Research Centre)'], credentialNote:'Promotional-material transcription; qualification line requires verification. Not published as verified credentials.', slug:'dr-subramini' },
  { id:'sekhar', name:'Dr. D R Sekhar', designation:'Senior Consultant — Plastic, Aesthetic & Reconstructive Surgery', qualifications:['MBBS','MS (General Surgery)','MCh (Plastic Surgery)'], slug:'dr-dr-sekhar' },
  { id:'nandita', name:'Dr. Nandita', designation:'Oral & Maxillofacial Surgeon', qualifications:['MDS (OMFS)'], slug:'dr-nandita' },
  { id:'alisha', name:'Dr. Alisha Khan', designation:'Aesthetic Healer & Cosmetologist', specialisations:['Aesthetic Treatments | Cosmetology | Skin | Hair | Laser | Wellness | Training & Education'], experience:'Over 10 Years', qualifications:[], slug:'dr-alisha-khan', profile:true },
  { id:'madhusudhan', name:'Dr. Madhusudhan V.L', designation:'Plastic Surgeon', qualifications:['MBBS','MS - General Surgery','MCh - Plastic Surgery'], experience:'15 Years Experience Overall (7 years as specialist)', slug:'dr-madhusudhan-vl' },
  { id:'rutuja', name:'Dr. Rutuja R. Athawale', designation:'Senior Obstetrician, Gynaecologist & Fertility/IVF Specialist', specialisations:['Obstetrician','Gynecologist','Infertility Specialist','Minimal Access Surgeon'], qualifications:['MBBS','DGO (Diploma in Gynecology & Obstetrics)','CCGDM','Fellowship/Super-specialisation in Gynecological Endoscopy'], slug:'dr-rutuja-r-athawale' }
].map(d => ({ ...d, profileUrl: '/doctors/' + d.slug + '/', consultationLink: '/contact/', portrait: doctorPortraits[d.id] || null }));

const sunitha = {
  name:'DR. SUNITHA DEVARAJ', designation:'EXECUTIVE DIRECTOR — QUANTUM HEALTH',
  titles:['CLINICAL NUTRITIONIST | DIETICIAN','AESTHETICS & REGENERATIVE MEDICINE EXPERT','ANTI-AGING & LONGEVITY SPECIALIST'],
  about:'Dr. Sunitha Devaraj is the Executive Director of Quantum Health, bringing together science, aesthetics, nutrition and holistic wellness to create a new standard in preventive and regenerative healthcare. With over 15 years of expertise in clinical nutrition, aesthetics and regenerative medicine, she plays a key leadership role in developing integrated wellness and longevity programs that help people look younger, feel healthier and live better, for longer.',
  vision:'My vision is to inspire people to embrace healthier, younger and more vibrant lives through the power of science, nutrition and holistic care.',
  expertise:['Clinical Nutrition','Aesthetics & Regenerative Medicine','Anti-Ageing & Longevity Programs','Diet & Lifestyle Management','Preventive Healthcare','Holistic Wellness','Personalised Wellness Programs'],
  highlights:['15+ YEARS OF EXPERIENCE','GLOBAL WELLNESS LEADER','INTEGRATIVE HEALTHCARE EXPERT','PREVENTIVE & REGENERATIVE MEDICINE'],
  achievements:[['Founder of LA CROWN','Ultra Luxury Aesthetic Center, a premier destination for advanced aesthetic, wellness and transformation therapies.'],['International Recognition','Former fashion icon and international interior designer, bringing elegance, creativity and global exposure to the world of health and wellness.'],['Thought Leader','A pioneer in integrative nutrition, aesthetics and regenerative medicine for long-term health and vitality.'],['Global Partner — Quantum Health','Driving innovation and excellence in aesthetic, regenerative and wellness medicine.'],['Personalised Care','Known for her compassionate approach, empowering individuals to achieve their best version through science and lifestyle.']],
  services:[['Nutrition Solutions','Healthy from within.'],['Aesthetic Treatments','Enhance natural beauty.'],['Anti-Ageing & Longevity Care','Live younger, longer.'],['Regenerative Wellness Programs','Renew. Restore. Rejuvenate.'],['Personalised Diet & Lifestyle Plans','Sustainable healthy living.']]
};
const vikasProfile = {
  professionalTitle:'Professional profile',
  title:'Aesthetic medicine and hair restoration',
  biography:[
    'This page provides a concise reference profile for Dr. Vikas Singh. It is published by Quantum Health and is not a substitute for a clinical consultation.',
    'The clinic website identifies Dr. Singh as the founder of Kosmedixx Clinics, established in 2005. This profile does not add a biography, experience statement or leadership claim beyond that source.',
    'The clinic website lists hair restoration and aesthetic skin treatments among its services. Treatment suitability, practitioner involvement and clinical availability must be confirmed directly with the Quantum Health team.'
  ],
  reference:'https://drvikassingh.co.in'
};
const alisha = {
  about:'Dr. Alisha Khan is an Aesthetic Healer & Cosmetologist with over 10 years of experience in aesthetic treatments, cosmetology, skin, hair, laser and wellness. She specialises in advanced aesthetic procedures, holistic beauty care and professional training, empowering individuals to look better, feel healthier and more confident.',
  expertise:['Aesthetic Treatments','Skin Care & Facials','Hair & Scalp Therapies','Laser Treatments','Body Contouring','Wellness & Anti-Ageing','Training & Academy','Cosmetology & Beauty'],
  treatments:[['HYDRAFACIAL','DEEP CLEANSE','BRIGHTEN','REJUVENATE'],['CHEMICAL PEELS','RENEW SKIN','IMPROVE TEXTURE','GLOWING SKIN'],['LASER TREATMENTS','HAIR REDUCTION','PIGMENTATION','SKIN REJUVENATION'],['HAIR & SCALP THERAPIES','HAIR GROWTH','SCALP HEALTH','STRONGER HAIR'],['BODY CONTOURING','TONE','SCULPT','SLIM','REFINE'],['ANTI-AGEING TREATMENTS','FILLERS • BOTOX','SKIN BOOSTERS','REGENERATIVE CARE']],
  programmes:[['Hands-On Training','PRACTICAL & CLINICAL SKILLS'],['Certification Programs','PROFESSIONAL DEVELOPMENT'],['Advanced Aesthetic Courses','LATEST TECHNOLOGY'],['Team Training & Support','CLINIC EXCELLENCE']],
  credentials:['Aesthetic Training Certification','Laser & Skin Technology Certified','Cosmetology & Beauty Expertise','Trichology Training','Clinic Operations & Management','Leadership & Team Building','Global Aesthetic Standards','Continuous Professional Development']
};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=items=>`<ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const credentialList=items=>`<ul class="qh-credential-list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const cards=items=>`<div class="qh-grid">${items.map(([a,b,...rest])=>`<article class="qh-card"><h3>${esc(a)}</h3><p>${esc(b)}</p>${rest.length?list(rest):''}</article>`).join('')}</div>`;
const section=(title,body,id)=>`<section${id?` id="${id}"`:''}><h2>${title}</h2>${body}</section>`;
function initialsFor(name) {
  return name.replace(/^Dr\.\s*/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}
function portrait(d, hero) {
  if (!d.portrait) {
    const initials = initialsFor(d.name);
    return `<div class="qh-portrait qh-portrait--initials" role="img" aria-label="Portrait not available for ${esc(d.name)}"><span aria-hidden="true">${esc(initials)}</span></div>`;
  }
  const image = d.portrait;
  const heroClass = hero ? ' qh-portrait-image--hero' : '';
  const priority = hero ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
  return `<img class="qh-portrait-image${heroClass}" src="${esc(image.src)}" alt="${esc(d.name)}" width="${image.width}" height="${image.height}"${priority} decoding="async">`;
}
function profileCard(d){return `<article class="qh-card">${portrait(d)}<h3><a href="${d.profileUrl}">${esc(d.name)}</a></h3><p>Current profile details require confirmation with the clinic team.</p><div class="qh-actions"><a class="qh-btn" href="${d.profileUrl}" aria-label="View ${esc(d.name)}'s profile">View profile</a></div></article>`;}
function page(url, title, description, body) {
  return {
    url,
    slug: url.split('/').filter(Boolean).join('-') || 'home',
    h1: title,
    seoTitle: title + ' | Quantum Health',
    seoDescription: description,
    showBanner: false,
    blocks: [{ type: 'prose', wide: url === '/doctors/dr-vikas-singh/', html: `<main class="qh"><div class="qh-wrap">${body}</div></main>` }]
  };
}
const directoryBody=`<header class="qh-hero"><p class="eyebrow">AESTHETICS | REGENERATIVE | WELLNESS</p><h1>MEET OUR DOCTORS</h1><p class="pink">EXPERTISE. EXPERIENCE. EXCEPTIONAL CARE.</p><h2>LOOK BETTER<br>FEEL SEXIER<br>BE MORE CONFIDENT</h2><h2>A GLOBAL TEAM FOR A BEAUTIFUL, HEALTHIER YOU</h2><p>Beauty • Science • Longevity</p><p>SCIENCE • ARTISTRY • CARE</p></header>${section('Doctors',`<div class="qh-grid">${doctors.map(profileCard).join('')}</div>`)}${section('Executive Leadership',`<div class="qh-grid"><article class="qh-card"><div class="qh-portrait${doctorPortraits.sunitha ? '' : ' qh-portrait--initials'}" role="img" aria-label="${doctorPortraits.sunitha ? 'Dr. Sunitha Devaraj' : 'Professional portrait pending for Dr. Sunitha Devaraj'}">${doctorPortraits.sunitha ? `<img class="qh-portrait-image" src="${doctorPortraits.sunitha.src}" alt="Portrait of Dr. Sunitha Devaraj" width="${doctorPortraits.sunitha.width}" height="${doctorPortraits.sunitha.height}" loading="lazy" decoding="async">` : `<span aria-hidden="true">SD</span>`}</div><h3>DR. SUNITHA DEVARAJ</h3><p>EXECUTIVE DIRECTOR — QUANTUM HEALTH</p><p>CLINICAL NUTRITIONIST | DIETICIAN · AESTHETICS & REGENERATIVE MEDICINE EXPERT · ANTI-AGING & LONGEVITY SPECIALIST</p><div class="qh-actions"><a class="qh-btn" href="/leadership/dr-sunitha-devaraj/">View Profile</a><a class="qh-btn secondary" href="/contact/">Book Consultation</a></div></article></div>`)}${section('Core Values',`<div class="qh-tags">${['AESTHETIC EXCELLENCE','REGENERATIVE MEDICINE','NATURAL RESULTS','SAFE & TRUSTED CARE','GLOBAL STANDARDS','MULTIDISCIPLINARY EXPERTISE','PERSONALISED TREATMENTS','ADVANCED TECHNOLOGY','NATURAL BEAUTY','LONG-TERM WELLNESS'].map(x=>`<span>${x}</span>`).join('')}</div>`)}${section('Closing Statement',`<p class="qh-quote">“A Team of Experts, United by a Shared Vision — To Help You Look Better, Feel Healthier and Live More Confidently.”</p>`)} `;
const sunithaBody=`<header class="qh-hero"><p class="eyebrow">QUANTUM HEALTH · AESTHETICS | REGENERATIVE | WELLNESS</p><p class="eyebrow">SCIENCE. NUTRITION. AESTHETICS.</p><h1>FOR A LONGER, HEALTHIER YOU.</h1><p class="pink">LOOK BETTER<br>FEEL HEALTHIER<br>LIVE LONGER</p><h2>${sunitha.name}</h2><p>EXECUTIVE DIRECTOR</p><p>QUANTUM HEALTH</p>${sunitha.titles.map(x=>`<p>${x}</p>`).join('')}<p>Nutrition • Aesthetics • Longevity • Wellness</p></header>${section('ABOUT DR. SUNITHA DEVARAJ',`<p>${sunitha.about}</p>`)}${section('Vision',`<p class="qh-quote">“${sunitha.vision}”</p><p>— Dr. Sunitha Devaraj</p>`)}${section('Areas of Expertise',list(sunitha.expertise))}${section('Professional Highlights',`<div class="qh-tags">${sunitha.highlights.map(x=>`<span>${x}</span>`).join('')}</div><p class="qh-note">These are supplied promotional claims, not independently verified credentials.</p>`)}${section('KEY ACHIEVEMENTS',cards(sunitha.achievements))}${section('SERVICES',cards(sunitha.services))}${section('Core Values',`<div class="qh-tags">${['SCIENCE DRIVEN','COMPREHENSIVE CARE','NATURAL RESULTS','EXPERT TEAM','LONG-TERM WELLNESS'].map(x=>`<span>${x}</span>`).join('')}</div>`)}${section('QUANTUM HEALTH STEMCELL RESORT',`<h3>QUANTUM HEALTH STEMCELL RESORT</h3><p>BANGALORE • INDIA</p><p>A GLOBAL VISION FOR A HEALTHIER, BEAUTIFUL YOU</p><p class="qh-note">Proposed or upcoming concept; operational status has not been verified.</p>`)}<div class="qh-actions"><a class="qh-btn" href="/contact/">CONSULT OUR EXPERT</a></div>`;
const alishaBody=`<header class="qh-hero"><p class="eyebrow">QUANTUM HEALTH</p><p class="eyebrow">AESTHETICS | REGENERATIVE | WELLNESS</p><p class="eyebrow">BEAUTY · SCIENCE · WELLNESS</p><h1>DR. ALISHA KHAN</h1><h2>AESTHETIC HEALER & COSMETOLOGIST</h2><p>AESTHETIC TREATMENTS | COSMETOLOGY | SKIN | HAIR<br>LASER | WELLNESS | TRAINING & EDUCATION</p><p class="pink">LOOK BETTER · FEEL SEXIER · BE MORE CONFIDENT</p><p>TRAIN · LEARN · GROW · EXCEL · TRAINING · BEAUTY · WELLNESS · LEADERSHIP</p><p class="qh-quote">“Healing Confidence Through Aesthetics”</p></header>${section('ABOUT DR. ALISHA KHAN',`<p>${alisha.about}</p>`)}${section('Professional Highlights',`<div class="qh-tags">${['10+ YEARS EXPERIENCE','TRAINING & TEAM MANAGEMENT','CERTIFIED AESTHETIC PROFESSIONAL','ADVANCED AESTHETIC TECHNOLOGIES'].map(x=>`<span>${x}</span>`).join('')}</div>`)}${section('AREAS OF EXPERTISE',list(alisha.expertise))}${section('FEATURED TREATMENTS',cards(alisha.treatments))}${section('TRAINING & ACADEMY',cards(alisha.programmes))}<p class="qh-quote">“Training Today for a More Beautiful Tomorrow”</p>${section('CERTIFICATIONS & ACHIEVEMENTS',list(alisha.credentials))}<p class="qh-note">These are promotional headings, not proof of specific awarded certifications. No certificate numbers, accrediting bodies, dates or institutional affiliations are asserted.</p>${section('BOOK A CONSULTATION',`<div class="qh-tags">${['EXPERT TEAM','PREMIUM CLINIC','NATURAL RESULTS','BEAUTY FOR A LONGER YOU'].map(x=>`<span>${x}</span>`).join('')}</div><div class="qh-actions"><a class="qh-btn" href="/contact/">BOOK A CONSULTATION</a></div>`)}`;
/* --------------------------------------------------------------------------
   Enhanced professional profile sections.
   Only published editorial records appear here. Verification state, draft
   media, draft awards, draft partners and draft articles stay in the internal
   content inventory and are never rendered as public workflow notices.
   -------------------------------------------------------------------------- */
const vPublished = vikasData.published;
const vCard = (title, body) => `<article class="qh-card qh-enhanced-card"><h3>${esc(title)}</h3>${body}</article>`;

function vTimeline() {
  const items = vikasData.careerMilestones.map((m) =>
    `<li class="qh-timeline__item"><span class="qh-timeline__year">${esc(m.year || 'Undated')}</span><div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><p class="qh-timeline__category">${esc(m.category)}</p><p class="qh-note">Source-reported profile information${m.publication_status !== 'Published' || m.verification_status === 'Pending' ? ' — confirmation pending.' : '.'}</p></div></li>`
  ).join('');
  return `<ol class="qh-timeline">${items}</ol>`;
}

function vVentures() {
  return `<div class="qh-grid qh-ventures">${vikasData.institutions.map((i) => {
    const meta = [i.category, i.role, i.founded ? 'Founded ' + i.founded : null].filter(Boolean).map(esc).join(' · ');
    return vCard(i.title, `<p class="qh-card__meta">${meta}</p><p>${esc(i.description)}</p><p class="qh-note">Source-reported information; role and current status require confirmation.</p>`);
  }).join('')}</div>`;
}

function vAwards() {
  return `<div class="qh-grid">${vikasData.recognitions.map((award) =>
    vCard(award.title, `<p class="qh-card__meta">${[award.awarding_organization, award.year].filter(Boolean).map(esc).join(' · ')}</p><p class="qh-note">Source-reported award or recognition; not independently verified on this page.</p>`)
  ).join('')}</div>`;
}

function vLocations() {
  return `<div class="qh-grid">${globalLocations.map((location) =>
    vCard(location.name, `<address>${location.addressLines.map((line) => `<span>${esc(line)}</span>`).join('<br>')}</address><ul>${location.phones.map((phone) => `<li><a href="tel:${esc(phone.tel)}">${esc(phone.display)}</a></li>`).join('')}</ul><p class="qh-note">${esc(location.note || 'Confirm the exact meeting point and availability before travelling.')}</p>`)
  ).join('')}</div>`;
}

function vContributions() {
  return `<div class="qh-grid">${vPublished(vikasData.contributions).map((c) =>
    vCard(c.title, `<p>${esc(c.description)}</p>`)
  ).join('')}</div>`;
}

function vTeam() {
  return `<div class="qh-grid">${vPublished(vikasData.medicalTeam).map((t) => {
    const d = doctors.find((x) => t.name.toLowerCase().includes(x.name.replace(/^Dr\.\s*/i, '').toLowerCase().split(' ')[0].toLowerCase()));
    const photo = d && d.portrait
      ? `<img class="qh-portrait-image" src="${esc(d.portrait.src)}" alt="Portrait of ${esc(t.name)}" width="${d.portrait.width}" height="${d.portrait.height}" loading="lazy" decoding="async">`
      : `<div class="qh-portrait qh-portrait--initials" role="img" aria-label="Portrait of ${esc(t.name)} not available"><span aria-hidden="true">${esc(t.name.replace(/^Dr\.\s*/i, '').slice(0, 1))}</span></div>`;
    const note = t.recognition_note ? `<p class="qh-note">${esc(t.recognition_note)}</p>` : '';
    return `<article class="qh-card qh-team-card">${photo}<h3>${esc(t.name)}</h3><p>${esc(t.specialization)}</p>${t.role ? `<p>${esc(t.role)}</p>` : ''}${note}</article>`;
  }).join('')}</div><p class="qh-note">Associated specialists are listed independently; they are not presented as providing the same procedures.</p>`;
}

function vClinical() {
  return `<div class="qh-grid">${vPublished(vikasData.clinicalDepartments).map((d) => vCard(d.title, `<p>${esc(d.description)}</p>`)).join('')}</div><p>Clinical information is organized by department. Decisions about any procedure require assessment by a qualified medical professional, with discussion of risks, limitations and alternatives.</p>`;
}

/* Approval-gated media components. Each returns an empty string until a record
   is marked Published and given a local_path, so no workflow notices or empty
   galleries ever appear on the public site. */
function vApprovedPortrait() {
  const item = vPublished(vikasData.mediaApproval).find((m) => m.category === 'Professional portraits' && m.local_path);
  return item ? `<img class="qh-vikas-profile-image" src="${esc(item.local_path)}" alt="${esc(item.title)}" width="960" height="1200" loading="eager" fetchpriority="high" decoding="async">` : '';
}
function vApprovedGallery() {
  const items = vPublished(vikasData.mediaApproval).filter((m) => m.local_path && m.category !== 'Professional portraits');
  if (!items.length) return '';
  return section('Professional Gallery', `<div class="qh-grid">${items.map((m) => `<figure class="qh-card qh-enhanced-card"><img class="qh-portrait-image" src="${esc(m.local_path)}" alt="${esc(m.title)}" loading="lazy" decoding="async"><figcaption>${esc(m.title)}</figcaption></figure>`).join('')}</div>`, 'gallery');
}
function vApprovedRecognition() {
  const items = vPublished(vikasData.awardMediaAssociations).filter((a) => a.local_path && vikasData.recognitions.some((r) => r.id === a.recognition_id && r.publication_status === 'Published'));
  if (!items.length) return '';
  return section('Awards & Recognition', `<div class="qh-grid">${items.map((a) => `<figure class="qh-card qh-enhanced-card"><img class="qh-portrait-image" src="${esc(a.local_path)}" alt="${esc(a.recognition_id)}" loading="lazy" decoding="async"><figcaption>${esc(a.recognition_id)}</figcaption></figure>`).join('')}</div>`, 'recognition');
}
function vApprovedMediaCoverage() {
  const items = vPublished(vikasData.mediaCoverage).filter((m) => m.local_path);
  if (!items.length) return '';
  return section('Media Coverage', `<div class="qh-grid">${items.map((m) => `<article class="qh-card qh-enhanced-card"><p>${esc(m.title)}</p></article>`).join('')}</div>`, 'media-coverage');
}
function vApprovedInstitutionalContributions() {
  const items = vPublished(vikasData.institutionalMedia).filter((m) => m.local_path);
  if (!items.length) return '';
  return section('Institutional Contributions', `<div class="qh-grid">${items.map((m) => `<article class="qh-card qh-enhanced-card"><p>${esc(m.title)}</p></article>`).join('')}</div>`, 'institutional-media');
}

// The current profile intentionally publishes only the concise sections
// assembled in vikasBody(). Do not evaluate legacy unpublished records during
// a production build.
const vEnhancedSections = '';

function vikasBody(){
  const contact=section('Contact and enquiries',`<p>This profile is published by Quantum Health. The <a href="/contact/#appointment">appointment enquiry form</a> sends your request to the Quantum Health appointment team; it is an enquiry, not a confirmed appointment. The team replies to confirm what is available before any appointment or travel is arranged.</p><p>Official email: <a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>. You can also review <a href="${vikasProfile.reference}" target="_blank" rel="noopener noreferrer">Dr. Singh's reference website</a>.</p><div class="qh-actions"><a class="qh-btn" href="/contact/#appointment">Send an appointment enquiry</a><a class="qh-btn secondary" href="${vikasProfile.reference}" target="_blank" rel="noopener noreferrer">Dr. Singh's website</a></div>`);
  const about=section('About Dr. Vikas Singh',`${vikasProfile.biography.map(p=>`<p>${esc(p)}</p>`).join('')}<p><strong>Source-reported positioning:</strong> ${vikasData.professionalProfile.positioning.map(esc).join(' · ')}</p><p><strong>Mission:</strong> ${esc(vikasData.professionalProfile.mission)}</p><p><strong>Vision:</strong> ${esc(vikasData.professionalProfile.vision)}</p><p><strong>Guiding philosophy:</strong> ${esc(vikasData.professionalProfile.guidingPhilosophy)}</p><p class="qh-note">${esc(vikasData.professionalProfile.note)}</p>`);
  const education=section('Education',`${list(vikasEducation)}<p class="qh-note">Source-reported education information; certificates, institutions and current status should be confirmed directly.</p>`);
  const memberships=section('Memberships and affiliations',`${list(vikasMembershipList)}<p class="qh-note">Source-reported memberships and affiliations; current membership status is unconfirmed.</p>`);
  const certifications=section('Certifications and participation',`<h3>Certifications and training</h3>${list(vikasCertificationList)}<h3>Professional participation</h3>${list(vikasMembershipList)}<p class="qh-note">These items are supplied profile information and should be confirmed directly with the clinic team, including current validity and issuing-organisation details.</p>`);
  const career=section('Career and organizations',`${vTimeline()}${vVentures()}`);
  const awards=section('Awards and recognition',`${vAwards()}`);
  const services=section('Services',`<div class="qh-grid">${vikasServices.map((service)=>vCard(service, '<p>Service listed on the source website.</p>')).join('')}</div><p class="qh-note">These are source-reported service listings, not a recommendation, outcome claim or confirmation of practitioner availability.</p>`);
  const locations=section('Clinic locations and addresses',`<p>These contact locations are supplied in the Quantum Health contact registry. They should not be read as confirmation that Dr. Singh personally practices at every location.</p>${vLocations()}<p class="qh-note"><a href="/locations/">View the full locations page</a> for directions and appointment enquiries.</p>`);
  const phones=section('Phone numbers and email',`<ul>${globalLocations.flatMap((location)=>location.phones.map((phone)=>`<li>${esc(location.shortName)}: <a href="tel:${esc(phone.tel)}">${esc(phone.display)}</a></li>`)).join('')}</ul><p><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></p><p class="qh-note">Contact details are source-supplied and should be confirmed before travel or an appointment.</p>`);
  const social=section('Social media links',`<ul><li><a href="https://www.instagram.com/drvikassingh/" target="_blank" rel="noopener noreferrer">Instagram — @drvikassingh</a></li></ul><p class="qh-note">Instagram is the only verified destination link retained from the source page. Facebook, X/Twitter and YouTube labels were present there without usable destination URLs.</p>`);
  const availability=section('Locations and availability',`<p>Location listings and availability can change. This profile does not state that Dr. Singh practices, consults or accepts patients at any particular location. Ask the Quantum Health team to confirm the practitioner, location and availability for your enquiry.</p>`);
  const qualifications=section('Qualifications and affiliations',`<p>Current specialty, qualifications, affiliations, location and appointment availability have not been confirmed here. Contact the team to confirm current information. The education, membership and certification lists on this page are source-reported and are not presented as independently verified credentials.</p>`);
  const internalLinks=section('Related educational resources',`<div class="qh-grid"><article class="qh-card"><h3>Regenerative medicine</h3><p><a href="/non-surgical/regenerative-medicine/">Read the educational overview</a></p></article><article class="qh-card"><h3>PRP</h3><p><a href="/non-surgical/prp/">Read the evidence overview</a></p></article><article class="qh-card"><h3>Education and research</h3><p><a href="/education-research/">Browse the resource library</a></p></article></div>`);
  const heroPortrait = doctorPortraits.vikas
    ? `<img class="qh-vikas-profile-image" src="${esc(doctorPortraits.vikas.src)}" alt="${esc(doctorPortraits.vikas.alt || 'Portrait of Dr. Vikas Singh')}" width="${doctorPortraits.vikas.width}" height="${doctorPortraits.vikas.height}" loading="eager" fetchpriority="high" decoding="async">`
    : `<div class="qh-portrait qh-portrait--initials qh-vikas-profile-placeholder" role="img" aria-label="Portrait not available for Dr. Vikas Singh"><span aria-hidden="true">VS</span></div>`;
  return `<nav class="qh-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Dr. Vikas Singh</span></nav><header class="qh-hero qh-vikas-hero"><div class="qh-vikas-hero__copy"><p class="eyebrow">QUANTUM HEALTH · AESTHETICS | REGENERATIVE | WELLNESS</p><h2>DR. VIKAS SINGH</h2><h2>${esc(vikasProfile.title)}</h2><p class="pink">${esc(vikasProfile.professionalTitle)}</p><p class="qh-vikas-hero__intro">${esc(vikasProfile.biography[0])}</p><div class="qh-actions"><a class="qh-btn" href="/contact/#appointment">Send an appointment enquiry</a></div></div>${heroPortrait}</header>${about}${education}${memberships}${certifications}${career}${awards}${services}${locations}${phones}${social}${qualifications}${availability}${contact}${internalLinks}`;
}
const profilePages=doctors.map(d=>{const body=`<header class="qh-hero">${portrait(d,true)}<h1>${esc(d.name)}</h1><p>This profile is part of an educational directory. Current specialty, qualifications, affiliations, location and appointment availability have not been confirmed here.</p></header><div class="qh-actions"><a class="qh-btn" href="/contact/">Contact the team to confirm current information</a></div>`;return page(d.profileUrl, d.name, 'Educational directory profile for '+d.name+'. Current details require confirmation with the clinic team.',body);});
const alishaPage = profilePages.find(p => p.url === '/doctors/dr-alisha-khan/');
if (alishaPage) alishaPage.blocks[0].html = alishaPage.blocks[0].html.replace('<header class="qh-hero">', `<header class="qh-hero">${portrait(doctors.find(d => d.id === 'alisha'), true)}`);
const surindherPage = profilePages.find(p => p.url === '/doctors/dr-surindher-dsa/');
if (surindherPage) surindherPage.blocks[0].html = surindherPage.blocks[0].html.replace('<div class="qh-portrait" role="img" aria-label="Professional portrait pending for Dr. Surindher D.S.A">Approved professional portrait pending</div>', portrait(doctors.find(d => d.id === 'surindher'), true));
const amodPage = profilePages.find(p => p.url === '/doctors/dr-amod-rao/');
if (amodPage) amodPage.blocks[0].html = amodPage.blocks[0].html.replace('<div class="qh-portrait" role="img" aria-label="Professional portrait pending for Dr. Amod Rao">Approved professional portrait pending</div>', portrait(doctors.find(d => d.id === 'amod'), true));
const arivazhaganPage = profilePages.find(p => p.url === '/doctors/dr-arivazhagan/');
if (arivazhaganPage) arivazhaganPage.blocks[0].html = arivazhaganPage.blocks[0].html.replace('<div class="qh-portrait" role="img" aria-label="Professional portrait pending for Dr. Arivazhagan">Approved professional portrait pending</div>', portrait(doctors.find(d => d.id === 'arivazhagan'), true));
const vikasPage = profilePages.find(p => p.url === '/doctors/dr-vikas-singh/');
if (vikasPage) {
  vikasPage.showBanner = true;
  vikasPage.bannerEyebrow = 'Dr. Vikas Singh · Professional profile';
  vikasPage.bannerLead = 'A concise reference profile from Quantum Health.';
  vikasPage.bannerImage = siteImages.vikasBanner.src;
  vikasPage.bannerWidth = siteImages.vikasBanner.width;
  vikasPage.bannerHeight = siteImages.vikasBanner.height;
  vikasPage.bannerAlt = siteImages.vikasBanner.alt;
  vikasPage.schema = [
    { '@context': 'https://schema.org', '@type': 'Physician', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/', description: 'Professional profile of Dr. Vikas Singh.' },
    { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/' }
  ];
  vikasPage.blocks[0].html = `<main class="qh"><div class="qh-wrap">${vikasBody()}</div></main>`;
}
const pages=[page('/meet-doctors/','Meet Doctors','Meet the Quantum Health doctors and executive leadership team, with supplied profiles, qualifications, experience and consultation locations.',directoryBody),...profilePages,page('/leadership/dr-sunitha-devaraj/','Dr. Sunitha Devaraj — Executive Director','Executive Director of Quantum Health: nutrition, aesthetics, regenerative medicine and longevity.',sunithaBody)];
module.exports={doctors,sunitha,alisha,vikasProfile,pages,doctorPortraits};
