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
  title:'Professional profile',
  biography:[
    'This page provides a concise reference profile for Dr. Vikas Singh. It is published by Quantum Health and is not a substitute for a clinical consultation.',
    'The details below are transcribed from supplied/reference material. Education, affiliations, awards, career roles, services and practitioner involvement require confirmation with Quantum Health and the relevant awarding or professional bodies.'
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
    blocks: [{ type: 'prose', wide: url === '/doctors/dr-vikas-singh/', html: `<div class="qh"><div class="qh-wrap">${body}</div></div>` }]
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
  const items = vPublished(vikasData.careerMilestones).map((m) =>
    `<li class="qh-timeline__item"><span class="qh-timeline__year">${esc(m.year || 'Undated')}</span><div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><p class="qh-timeline__category">${esc(m.category)}</p></div></li>`
  ).join('');
  return `<ol class="qh-timeline">${items}</ol>`;
}

function vVentures() {
  return `<div class="qh-grid qh-ventures">${vikasData.institutions.map((i) => {
    const meta = [i.category, i.role, i.founded ? 'Founded ' + i.founded : null].filter(Boolean).map(esc).join(' · ');
    return vCard(i.title, `<p class="qh-card__meta">${meta}</p><p>${esc(i.description)}</p>`);
  }).join('')}</div>`;
}

function vAwards() {
  return `<div class="qh-grid">${vPublished(vikasData.recognitions).map((award) =>
    vCard(award.title, `<p class="qh-card__meta">${[award.awarding_organization, award.year].filter(Boolean).map(esc).join(' · ')}</p>`)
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
  const about = section('About Dr. Vikas Singh',
    '<h3>Celebrity Hair Transplant Surgeon | Cosmetic Dermatologist | Aesthetic &amp; Regenerative Medicine Expert</h3>' +
    '<p><strong>A GLOBAL NAME IN AESTHETIC MEDICINE. A VISIONARY IN HAIR RESTORATION. AN EXPERT IN THE ART OF REJUVENATION.</strong></p>' +
    '<p>With over 20 years of distinguished experience in Aesthetic Medicine, Cosmetic Dermatology, Hair Restoration, Anti-Aging and Regenerative Medicine, Dr. Vikas Singh has established himself as an internationally recognised name in advanced aesthetic healthcare.</p>' +
    '<p>Currently based in Hong Kong, Dr. Singh extends his professional expertise across Dubai, Bahrain, Bangalore, Thailand, the Philippines and Canada, bringing advanced aesthetic treatments and medical techniques to an international clientele.</p>' +
    '<h3>A Pioneer in Advanced Aesthetic Medicine</h3>' +
    '<p>Dr. Vikas Singh is described in the supplied profile as being among the select group of aesthetic specialists with expertise in advanced, non-surgical body and facial rejuvenation procedures.</p>' +
    '<ul class="qh-credential-list"><li>Non-Surgical Breast Lift — advanced techniques designed to enhance breast contour, firmness and appearance.</li><li>Non-Surgical Tummy Tuck — non-surgical body contouring and abdominal rejuvenation.</li><li>Liquid Facelift — facial rejuvenation to restore youthful contours, balance and definition.</li><li>Advanced Cosmetic Dermatology — comprehensive skin rejuvenation and aesthetic enhancement.</li><li>Anti-Aging Medicine — modern approaches to healthy ageing and aesthetic longevity.</li><li>Regenerative Medicine — approaches focused on tissue rejuvenation and restoration.</li></ul>' +
    '<h3>Excellence in Hair Restoration</h3><h4>Is a Hair Transplant Worth It?</h4>' +
    '<p>One of Dr. Vikas Singh’s listed areas of specialisation is Micro Bio FUE Hair Transplantation, an advanced approach to hair restoration.</p>' +
    '<ul class="qh-credential-list"><li>Micro Bio FUE Hair Transplantation</li><li>Advanced follicular unit extraction techniques</li><li>Precision graft handling and placement</li><li>Natural hairline design</li><li>Personalised hair restoration strategies</li></ul>' +
    '<h3>International Education &amp; Professional Credentials</h3>' +
    '<p>Dr. Vikas Singh is described as having graduated from Bangalore Medical College and Research Centre (BMCRI), one of India’s renowned medical institutions. His listed international education, professional training and certifications include:</p>' +
    '<ul class="qh-credential-list"><li>American Academy of Aesthetic Medicine (AAAM), USA</li><li>International Society of Hair Restoration Surgery (ISHRS)</li><li>International Academy of Adistem, Australia, with specialised training in stem cell therapy and regenerative medicine</li></ul>' +
    '<h3>A Specialist in Regenerative &amp; Longevity Medicine</h3><p>Beyond conventional cosmetic procedures, the supplied profile describes a professional focus on Regenerative Medicine, Stem Cell Therapy and Anti-Aging Medicine.</p>' +
    '<ul class="qh-credential-list"><li>Stem Cell and Regenerative Therapies</li><li>Advanced Skin and Hair Rejuvenation</li><li>Cellular Health and Anti-Aging Medicine</li><li>Longevity and Preventive Aesthetic Medicine</li><li>Innovative Regenerative Treatment Approaches</li></ul>' +
    '<h3>International Glory Award – Best Cosmetic Doctor, 2019</h3><p>The supplied profile states that Dr. Vikas Singh was honoured with the International Glory Award in 2019, presented by Zee Business and Times Magazine. This is a supplied profile claim and is not independently verified here.</p>' +
    '<h3>Founder, Visionary &amp; Healthcare Entrepreneur</h3><ul class="qh-credential-list"><li>The Bodyline — aesthetic and cosmetic healthcare</li><li>Ree Age — beauty, rejuvenation and wellness</li><li>Kosmedixx and KO Clinics — advanced aesthetic treatment facilities</li><li>Quantum Health Clinics — integrated healthcare, wellness and regenerative medicine</li></ul>' +
    '<h3>The Vision Behind the Expertise</h3><blockquote>“Beauty is not merely about looking younger. It is about restoring confidence, enhancing individuality and achieving harmony between health, science and aesthetics.”</blockquote>' +
    '<p>For Dr. Vikas Singh, every patient represents a unique journey. His stated approach is guided by three principles: <strong>PRECISION. INNOVATION. EXCELLENCE.</strong></p>' +
    '<p class="qh-note">The professional descriptions in this section are supplied material and are not independently verified here.</p>', 'profile-about');
  const career = section('Career and organizations',
    '<ul class="qh-credential-list"><li>Kosmedixx Clinics — Founder &amp; CEO</li><li>Kosmedixx Global Aesthetic Institute — Founder</li><li>Bodyline Clinic — Founder</li><li>Ree Age Clinic — Founder</li><li>European Federation of Aesthetic Medicine and Surgery (EFAMS) — co-founder or unspecified role in supplied material</li><li>La Crown Aesthetic — co-founder in supplied material</li></ul>', 'profile-career');
  const awards = section('Awards and recognition',
    '<p>Dr. Vikas Singh is described in supplied professional material as a globally recognised Celebrity Hair Transplant Surgeon and Cosmetic Dermatologist, and as the Founder &amp; CEO of Kosmedixx Clinics.</p>' +
    '<p>Known fondly as “Doctor Transform”, Dr. Vikas is described as combining scientific expertise with artistic precision for a high-profile clientele.</p>' +
    '<ul class="qh-credential-list"><li>Best Cosmetic Physician, South India (2023)</li><li>Global Impact Award in Aesthetic Medicine — India Health Congress</li><li>Rising Star Award in Injectables — WCD</li><li>Elle and Vogue feature, “Top 6 Doctors to Watch”</li><li>Leadership Award — Times Group and Ministry of Health</li><li>NMC India Cosmetic Guidelines Taskforce advisory role</li></ul>', 'profile-recognition');
  const focus = section('Areas of Professional Focus',
    '<p><strong>Dr. Vikas Singh | Advanced Aesthetic Medicine, Regenerative Treatments &amp; Non-Surgical Body Transformation</strong></p>' +
    '<h3>1. Non-Surgical Breast Enhancement &amp; Liquid Breast Lift</h3><p>Dr. Vikas Singh is a specialist in advanced non-surgical breast enhancement and is among the few practitioners internationally focusing on combination-based breast rejuvenation and contouring techniques. He has developed a distinctive concept of Non-Surgical Liquid Breast Lift, integrating advanced aesthetic and regenerative approaches.</p><p>His treatment approach combines dermal fillers, biostimulators, stem-cell-based therapies, GFC (Growth Factor Concentrate) and PDO threads, with carefully planned combination protocols to address breast volume, contour, skin quality and support.</p><p>His signature approach focuses on achieving a naturally enhanced appearance, improved contour and breast rejuvenation without conventional surgery, subject to individual suitability and clinical assessment.</p>' +
    '<h3>2. Non-Surgical Tummy Tuck &amp; Abdominal Contouring</h3><p>Dr. Vikas Singh specialises in advanced non-surgical abdominal contouring, combining multiple aesthetic modalities to address skin laxity, abdominal definition and stubborn fat deposits.</p><p>His comprehensive treatment approach integrates PDO cog threads, mono threads, Sculptra biostimulation, lipodissolve treatments and personalised diet counselling. By combining these modalities into an individualised treatment plan, he aims to improve abdominal firmness, contour and overall body proportions without conventional tummy-tuck surgery.</p><p>His approach focuses on comprehensive abdominal rejuvenation, skin tightening and body shaping with minimal downtime where clinically appropriate.</p>' +
    '<h3>3. Micro Bio FUE Hair Transplantation</h3><p>Dr. Vikas Singh is known for his specialised Micro Bio FUE Hair Transplantation technique, a distinctive approach developed around precision graft extraction, meticulous implantation and natural-looking hair restoration.</p><p>His technique focuses on micro-level graft handling, attention to hairline design, graft distribution and natural hair direction to achieve aesthetically balanced results.</p><p>His hair restoration expertise also encompasses DHI hair transplantation, PRP, GFC and regenerative hair therapies, with treatment protocols tailored to individual hair-loss patterns and donor-area characteristics.</p>' +
    '<h3>4. Liquid Facelift, Non-Surgical Facelift &amp; Anti-Ageing</h3><p>Dr. Vikas Singh specialises in advanced facial rejuvenation and non-surgical facelift procedures, focusing on restoring youthful facial contours, improving skin quality and addressing visible signs of ageing.</p><p>His treatment philosophy combines dermal fillers, biostimulators, PDO threads, skin boosters and regenerative aesthetic treatments to address facial volume loss, skin laxity, wrinkles and age-related changes.</p><p>Through personalised combination treatments, he aims to achieve natural-looking facial rejuvenation while preserving individual facial expressions, proportions and identity.</p>' +
    '<h3>5. Image Makeover, Body Transformation &amp; Non-Surgical Mommy Makeover</h3><p>Dr. Vikas Singh is also recognised for his comprehensive approach to aesthetic image makeovers and non-surgical body transformation.</p><p>His approach combines facial rejuvenation, breast enhancement, abdominal contouring, skin tightening, body sculpting and regenerative aesthetic procedures to create a more harmonious overall appearance.</p><p>His non-surgical mommy makeover concept focuses on addressing common post-pregnancy aesthetic concerns, including abdominal laxity, changes in breast contour, stubborn fat deposits and skin-quality changes.</p><p>Each transformation is planned individually, with the objective of enhancing natural proportions, restoring confidence and achieving balanced aesthetic outcomes without necessarily undergoing conventional surgery.</p>' +
    '<h3>Body and breast procedures</h3><p>The site lists body contouring, double-chin reduction, cosmetic surgery and non-surgical breast lift. Suitability and risks need individual clinical assessment.</p>', 'profile-focus');
  const education = section('Education and qualifications',
    '<ul class="qh-credential-list"><li>MBBS — AIIMS (Bangalore Medical College and Research Centre), as supplied; exact institution wording requires confirmation</li><li>Clinical Dermatology — Cardiff University, Wales, UK</li><li>PG Diploma in Clinical Dermatology — institution requires confirmation</li><li>Hair Transplant Surgery — ILAMED, Germany</li><li>Aesthetic Medicine Certification — American Academy of Aesthetic Medicine (AAAM), USA</li><li>Cosmetic Dermatology Training — International Academy of Aesthetic Medicine, USA</li><li>Aesthetic Physician Fellowship — training in Singapore, Hong Kong, Manila and Bangkok</li></ul>', 'profile-education');
  const memberships = section('Memberships and affiliations',
    '<ul class="qh-credential-list"><li>American Academy of Aesthetic Medicine (AAAM), USA</li><li>International Academy ADISTEM for Stem Cell Therapy, Australia</li><li>International Society of Hair Restoration Surgery (ISHRS)</li><li>American Board of Hair Restoration &amp; Surgery</li><li>International Academy of Aesthetic Medicine (IAAM) — member</li><li>American Society for Laser Medicine and Surgery (ASLMS) — fellow member</li><li>International Medi Spa Association — listed in faculty material</li><li>European Federation of Aesthetic Medicine and Surgery (EFAMS) — co-founder or unspecified role</li></ul>', 'profile-affiliations');
  const certifications = section('Certifications and participation',
    '<ul class="qh-credential-list"><li>Botox — Allergan, USA</li><li>Restylane Fillers — Sweden</li><li>Juvederm — USA</li><li>Laser Hair Reduction — Milesman, Spain; exact spelling requires confirmation</li><li>Alma Laser — Soprano Titanium, Israel</li><li>Ultraformer HIFU — UK</li><li>Micro Bio FUE Hair Transplant — ISHRS</li><li>Non-Surgical Breast Dermal Filler — AAAM, USA; exact wording requires confirmation</li><li>AAA Stem Cell Therapy — ADISTEM, Australia; exact wording requires confirmation</li><li>Sculptra — Galderma, Switzerland</li><li>Hair Transplant Surgery — ILAMED, Germany</li><li>Clinical Dermatology — Cardiff University, UK</li><li>Aesthetic Medicine — AAAM, USA</li><li>Cosmetic Dermatology — International Academy of Aesthetic Medicine</li></ul>', 'profile-training');
  const trainer = section('Dr. Vikas Singh — International Aesthetic Trainer',
    '<p><strong>INTERNATIONAL AESTHETIC TRAINER | MASTER INJECTOR | FOUNDER – KOSMEDIX GLOBAL AESTHETIC INSTITUTE &amp; EFAMS</strong></p>' +
    '<p><strong>SHAPING THE NEXT GENERATION OF AESTHETIC DOCTORS. MASTERING THE ART OF INJECTABLES. SETTING NEW STANDARDS IN AESTHETIC EDUCATION.</strong></p>' +
    '<p>Dr. Vikas Singh is described in supplied material as an Aesthetic Educator, Clinical Trainer and mentor to aspiring aesthetic doctors. Widely known by the professional identity “DR. INJECTOR”, he shares knowledge of facial anatomy, aesthetic proportions, injection techniques, treatment planning, patient safety and natural-looking results.</p>' +
    '<h3>DR. INJECTOR — Training the Injectors of Tomorrow</h3>' +
    '<ul class="qh-credential-list"><li>Botulinum Toxin (Botox)</li><li>Dermal Fillers</li><li>Liquid Facelift</li><li>Lip Augmentation</li><li>Non-Surgical Rhinoplasty</li><li>Chin and Jawline Contouring</li><li>Tear Trough Rejuvenation</li><li>Skin Boosters and Biostimulators</li><li>PRP and GFC</li><li>PDO Thread Lifting</li><li>Advanced Combination Treatments</li></ul>' +
    '<h3>Training methodology</h3><ul class="qh-credential-list"><li>Scientific foundation</li><li>Clinical assessment and individualised treatment planning</li><li>Hands-on training and supervised clinical learning</li><li>Injection mastery</li><li>Complication management</li><li>Professional excellence and patient safety</li></ul>' +
    '<p>His stated teaching philosophy is: <strong>SCIENCE + SKILL + ARTISTRY.</strong></p><blockquote>“I don’t just teach doctors how to inject. I teach them how to understand the face, respect anatomy, master the science and create aesthetic excellence.”</blockquote>' +
    '<p class="qh-note">Training descriptions and institutional roles are supplied material and require confirmation.</p>', 'profile-trainer');
  const services = section('Services',
    '<ul class="qh-credential-list"><li>Hair restoration — Micro Bio FUE, DHI hair transplant, PRP and GFC hair therapy</li><li>Facial aesthetics — Botox, dermal fillers, PDO thread lifts, HIFU, MNRF/Morpheus and exosome facial therapy</li><li>Skin treatments — acne management, pigmentation treatment, scar repair, laser skin rejuvenation, chemical peels and laser hair reduction</li><li>Body aesthetics — body contouring, double-chin reduction, non-surgical breast lift, cosmetic surgery and weight management programmes</li><li>Other services listed by the clinic — stem-cell anti-ageing therapy, IV vitamin therapy, chelation/ozone therapy, EECP/ECMR and sexual wellness</li></ul>' +
    '<div class="qh-actions"><a class="qh-btn" href="/contact/#appointment">Send an appointment enquiry</a></div>', 'profile-services');
  const awardVideo = section('Zee Business award video',
    '<p>Dr. Vikas Singh at an award event.</p><p>Award-event coverage from the International Glory Awards, credited to Zee Business and Times Magazine. This is an awards appearance, not an interview.</p>' +
    '<video controls preload="none" data-video-src="/assets/video/dr-vikas-singh-zee-business-times.mp4" aria-label="Zee Business award video"></video>', 'profile-award-video');
  const resources = section('Related educational resources',
    '<div class="qh-grid">' + vCard('Non-surgical breast options', '<p><a href="/non-surgical/treatments-at-a-glance/">Read the treatment overview</a></p>') +
    vCard('Regenerative medicine', '<p><a href="/non-surgical/regenerative-medicine/">Read the educational overview</a></p>') +
    vCard('PRP', '<p><a href="/non-surgical/prp/">Read the evidence overview</a></p>') +
    '</div><p>Reference sources: <a href="https://drvikassingh.co.in/about-us/" rel="noopener">Dr. Vikas Singh’s professional biography</a> and <a href="https://drvikassingh.co.in/" rel="noopener">professional website</a>.</p>', 'profile-resources');
  const heroPortrait = `<div class="qh-portrait qh-portrait--initials qh-vikas-profile-placeholder" role="img" aria-label="Portrait of Dr. Vikas Singh not available"><span aria-hidden="true">VS</span></div>`;
  const contents = '<nav aria-label="On this profile" class="qh-actions"><a href="#profile-about">About</a><a href="#profile-career">Career</a><a href="#profile-recognition">Awards</a><a href="#profile-focus">Focus areas</a><a href="#profile-education">Education</a><a href="#profile-affiliations">Memberships</a><a href="#profile-training">Training</a><a href="#profile-trainer">Trainer</a><a href="#profile-services">Services</a><a href="#profile-award-video">Award video</a></nav>';
  return `<header class="qh-hero qh-vikas-hero"><div class="qh-vikas-hero__copy"><h1>DR. VIKAS SINGH</h1><h2>Celebrity Hair Transplant Surgeon &amp; Cosmetic Dermatologist</h2><p class="qh-vikas-hero__intro">Aesthetic &amp; Regenerative Medicine Expert</p><div class="qh-actions"><a class="qh-btn" href="/contact/#appointment">Send an appointment enquiry</a></div></div>${heroPortrait}</header>${contents}${about}${career}${awards}${focus}${education}${memberships}${certifications}${trainer}${services}${awardVideo}${resources}`;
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
  vikasPage.showBanner = false;
  vikasPage.schema = [
    { '@context': 'https://schema.org', '@type': 'Physician', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/', description: 'Professional profile of Dr. Vikas Singh.' },
    { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/' }
  ];
  vikasPage.blocks[0].html = `<div class="qh"><div class="qh-wrap">${vikasBody()}</div></div>`;
}
const pages=[page('/meet-doctors/','Meet Doctors','Meet the Quantum Health doctors and executive leadership team, with supplied profiles, qualifications, experience and consultation locations.',directoryBody),...profilePages,page('/leadership/dr-sunitha-devaraj/','Dr. Sunitha Devaraj — Executive Director','Executive Director of Quantum Health: nutrition, aesthetics, regenerative medicine and longevity.',sunithaBody)];
module.exports={doctors,sunitha,alisha,vikasProfile,pages,doctorPortraits};
