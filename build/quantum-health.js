'use strict';

const { doctorPortraits, siteImages } = require('./site-images');
const { locations: globalLocations } = require('./locations');
const { site } = require('./content');
const vikasData = require('./vikas-profile-data');

// Structured Quantum Health content. Portraits intentionally remain pending until
// approved, original clinician photographs are supplied.
const doctors = [
  { id:'vikas', name:'Dr. Vikas Singh', designation:'Founder & CEO', specialisations:['Cosmetic Dermatologist | Hair Transplant Surgeon','Longevity & Regenerative Medicine Expert'], qualifications:['MBBS, MD (Dermatology)','Fellowships in Aesthetic Medicine','AAAM (USA) | ISHRS'], slug:'dr-vikas-singh' },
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
  title:'International Celebrity Hair Transplant Surgeon | Cosmetic Dermatologist | Regenerative Medicine Expert',
  supportingHeading:'Hong Kong-Based International Aesthetic & Hair Restoration Specialist',
  experience:'Over 20 Years of Experience in Aesthetic Dermatology, Hair Restoration, Regenerative Medicine and Advanced Cosmetic Treatments',
  biography:[
    'Dr. Vikas Singh is an internationally oriented hair restoration surgeon and cosmetic dermatologist, recognised for his expertise in advanced hair transplantation, aesthetic dermatology, regenerative medicine and anti-ageing treatments. With over two decades of professional experience, he brings together clinical knowledge, aesthetic precision and a personalised approach to patient care.',
    'Based in Hong Kong at Santunman Center, Dr. Singh maintains an international professional presence through visiting consultancy engagements and associations across the Middle East, Asia and India. His professional interests encompass advanced hair restoration, minimally invasive aesthetic procedures, regenerative treatment approaches and comprehensive hair and skin rejuvenation.',
    'With a commitment to innovation, refined clinical techniques and individualised treatment planning, Dr. Singh aims to deliver natural-looking aesthetic outcomes while maintaining a strong focus on patient assessment, safety and professional standards.'
  ],
  glance:[
    ['Professional identity','Dr. Vikas Singh'],
    ['Primary positioning','International Celebrity Hair Transplant Surgeon'],
    ['Core disciplines','Hair restoration, cosmetic dermatology, aesthetic and regenerative medicine'],
    ['Experience','Over two decades of professional experience'],
    ['International base','Hong Kong — Santunman Center, as specified'],
    ['International consulting','Dubai, Bahrain, Thailand, Qatar and other destinations'],
    ['Indian base','Bengaluru, Karnataka'],
    ['Bengaluru locations','Jayanagar, Koramangala, Swiss Town, HSR Layout and HRBR Layout'],
    ['Other Indian cities','Hyderabad, Pune, Mumbai and Chennai'],
    ['Hair restoration expertise','FUE, Micro Bio-FUE, precision grafting and hair restoration planning'],
    ['Aesthetic expertise','Skin rejuvenation, anti-ageing, injectables and minimally invasive procedures'],
    ['Regenerative interests','PRP-based treatments and regenerative aesthetic approaches'],
    ['Leadership','Clinic development, aesthetic medicine education and professional training']
  ],
  international:[
    ['Hong Kong','Primary international base at Santunman Center.'],
    ['United Arab Emirates','Visiting consultancy in Dubai.'],
    ['Bahrain','International visiting consultancy.'],
    ['Thailand','Visiting professional engagements.'],
    ['Qatar','International visiting consultancy.'],
    ['India','Established professional presence in Bengaluru, with a broader network of visiting and consulting engagements in major Indian cities.'],
    ['Other International Destinations','Additional locations through professional collaborations and visiting consultations, subject to confirmed schedules.']
  ],
  bengaluru:['Jayanagar','Koramangala','Swiss Town','HSR Layout','HRBR Layout'],
  indianCities:['Hyderabad','Pune','Mumbai','Chennai'],
  specialisations:[
    'Advanced hair transplantation and hair restoration',
    'FUE (Follicular Unit Extraction)',
    'Micro Bio FUE and precision grafting techniques',
    'Hair loss assessment and treatment planning',
    'Cosmetic dermatology and skin rejuvenation',
    'Regenerative aesthetic medicine',
    'PRP-based hair restoration treatments',
    'Anti-ageing and minimally invasive aesthetic procedures',
    'Individualised hair, skin and aesthetic treatment programmes'
  ],
  credentials:[
    ['Awards and recognition','Cosmetic medicine, aesthetic practice, clinical excellence and leadership awards'],
    ['Media presence','Verified features in beauty, fashion, health and business publications'],
    ['Professional memberships','Relevant hair restoration, aesthetic medicine and laser medicine associations'],
    ['Education and training','Medical qualifications, dermatology training and hair restoration certifications'],
    ['Clinical innovation','Micro Bio-FUE, precision grafting and advanced aesthetic treatment approaches'],
    ['Academic contributions','Verified publications, conference presentations, workshops and professional teaching'],
    ['Leadership','Clinic development, practitioner training and aesthetic medicine initiatives']
  ],
  philosophy:"Dr. Vikas Singh believes that exceptional aesthetic medicine combines scientific understanding, technical precision, ethical practice and an appreciation of each patient's individual goals. His approach prioritises personalised assessment, realistic expectations, natural-looking results and continuity of care.",
  reference:'https://drvikassingh.co.in',
  credentialsNote:'The categories above are a credentials-content framework, not proof of specific achievements. Exact award titles, dates, issuing organisations, association memberships, degrees, certifications, registrations, media features, publications and participation must be verified against original records before publication. No specific award, membership or achievement is asserted here.'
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
const cards=items=>`<div class="qh-grid">${items.map(([a,b,...rest])=>`<article class="qh-card"><h3>${esc(a)}</h3><p>${esc(b)}</p>${rest.length?list(rest):''}</article>`).join('')}</div>`;
const section=(title,body,id)=>`<section${id?` id="${id}"`:''}><h2>${title}</h2>${body}</section>`;
function initialsFor(name) {
  return name.replace(/^Dr\.\s*/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}
function portrait(d, hero) {
  if (!d.portrait) {
    const initials = initialsFor(d.name);
    return `<div class="qh-portrait qh-portrait--initials" role="img" aria-label="${esc(initials)} monogram — a verified professional portrait of ${esc(d.name)} has not yet been supplied"><span aria-hidden="true">${esc(initials)}</span></div>`;
  }
  const image = d.portrait;
  const heroClass = hero ? ' qh-portrait-image--hero' : '';
  const priority = hero ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
  return `<img class="qh-portrait-image${heroClass}" src="${esc(image.src)}" alt="Portrait of ${esc(d.name)}" width="${image.width}" height="${image.height}"${priority} decoding="async">`;
}
function profileCard(d){return `<article class="qh-card">${portrait(d)}<h3><a href="${d.profileUrl}">${esc(d.name)}</a></h3><p>${esc(d.designation)}</p>${d.specialisations?list(d.specialisations):''}${d.qualifications.length?`<h4>Qualifications</h4>${list(d.qualifications)}`:''}${d.suppliedQualifications?`<h4>Qualifications listed in promotional material</h4>${list(d.suppliedQualifications)}`:''}${d.experience?`<p class="pink">${esc(d.experience)}</p>`:''}<div class="qh-actions"><a class="qh-btn" href="${d.profileUrl}">View Profile</a><a class="qh-btn secondary" href="/contact/">Book Consultation</a></div></article>`;}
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
  const items = vPublished(vikasData.careerMilestones).map((m) =>
    `<li class="qh-timeline__item"><span class="qh-timeline__year">${esc(m.year || 'Undated')}</span><div><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><p class="qh-timeline__category">${esc(m.category)}</p></div></li>`
  ).join('');
  return `<ol class="qh-timeline">${items}</ol>`;
}

function vVentures() {
  return `<div class="qh-grid qh-ventures">${vPublished(vikasData.institutions).map((i) => {
    const meta = [i.category, i.role, i.founded ? 'Founded ' + i.founded : null].filter(Boolean).map(esc).join(' · ');
    return vCard(i.title, `<p class="qh-card__meta">${meta}</p><p>${esc(i.description)}</p>`);
  }).join('')}</div>`;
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
  return item ? `<img class="qh-vikas-banner" src="${esc(item.local_path)}" alt="${esc(item.title)}" width="1440" height="810" loading="eager" fetchpriority="high" decoding="async">` : '';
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

const vEnhancedSections = [
  section('Professional Journey', vTimeline(), 'professional-journey'),
  section('Entrepreneurial Ventures & Institutions', vVentures(), 'ventures'),
  section('Contributions to Healthcare', vContributions(), 'contributions'),
  section('Medical Team & Associated Specialists', vTeam(), 'team'),
  section('Clinical Information Architecture', vClinical(), 'clinical-information'),
  vApprovedGallery(),
  vApprovedRecognition(),
  vApprovedMediaCoverage(),
  vApprovedInstitutionalContributions()
].filter(Boolean).join('');

function vikasBody(){
  const table=`<div class="qh-table-wrap"><table class="qh-table"><thead><tr><th scope="col">Category</th><th scope="col">Details</th></tr></thead><tbody>${vikasProfile.glance.map(([a,b])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>`;
  const intl=`<div class="qh-grid">${vikasProfile.international.map(([a,b])=>`<article class="qh-card"><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join('')}</div>`;
  const locations=`<h3>Bengaluru locations</h3><div class="qh-grid qh-locations">${vikasProfile.bengaluru.map((x,i)=>`<article class="qh-card"><span class="qh-location-number">0${i+1}</span><h3>${esc(x)}</h3></article>`).join('')}</div><h3>Other Indian cities</h3><div class="qh-tags">${vikasProfile.indianCities.map(x=>`<span>${esc(x)}</span>`).join('')}</div><p>His wider Indian consulting footprint includes Hyderabad, Pune, Mumbai and Chennai, alongside Bengaluru.</p>`;
  const specialties=`<div class="qh-grid">${vikasProfile.specialisations.map((x,i)=>`<article class="qh-card qh-specialty"><span class="qh-location-number">0${i+1}</span><p>${esc(x)}</p></article>`).join('')}</div>`;
  const credentialFramework=`<p>Dr. Singh's professional profile covers cosmetic medicine, aesthetic injectables and professional leadership. Formal awards, memberships and registration details are published only where documentary evidence is available.</p>`;
  const consultationLocations=`<div class="qh-grid">${globalLocations.map((location)=>`<article class="qh-card"><h3>${esc(location.name)}</h3><p>${location.addressLines.length ? esc(location.addressLines.join(', ')) : 'Telephone contact only'}</p><p>${location.phones.map((phone)=>`<a href="tel:${esc(phone.tel)}">${esc(phone.display)}</a>`).join(' · ')}</p>${location.whatsappUrl ? `<p><a class="qh-btn secondary" href="${esc(location.whatsappUrl)}" target="_blank" rel="noopener">WhatsApp enquiry</a></p>` : ''}<div class="qh-actions"><a class="qh-btn" href="/contact/?branch=${esc(location.id)}#appointment">Appointment enquiry</a></div><p class="qh-note">${esc(location.note)}</p></article>`).join('')}</div>`;
  const internalLinks=`<|end|><div class="qh-grid"><article class="qh-card"><h3>Regenerative Medicine</h3><p><a href="/non-surgical/regenerative-medicine/">Explore regenerative medicine education</a></p></article><article class="qh-card"><h3>PRP-Based Treatments</h3><p><a href="/non-surgical/prp/">Explore PRP education</a></p></article><article class="qh-card"><h3>Education & Research</h3><p><a href="/education-research/">Browse education and research</a></p></article></div>`;
  const contact=section('Contact & Enquiries',`<p>This website publishes Dr. Singh's professional profile for reference and does not arrange appointments or provide medical consultations. For general enquiries about this educational resource, use the <a href="/contact/">contact page</a> or email <a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>.</p><p>Professional, media and international enquiry routes are listed on Dr. Singh's published reference website: <a href="${vikasProfile.reference}" target="_blank" rel="noopener noreferrer">${esc(vikasProfile.reference)}</a>.</p><div class="qh-actions"><a class="qh-btn" href="/contact/">Contact us</a><a class="qh-btn secondary" href="${vikasProfile.reference}" target="_blank" rel="noopener noreferrer">Reference website</a></div>`);
  return `<nav class="qh-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Dr. Vikas Singh</span></nav><header class="qh-hero qh-vikas-hero qh-vikas-hero--banner"><div class="qh-vikas-hero__copy"><p class="eyebrow">QUANTUM HEALTH · AESTHETICS | REGENERATIVE | WELLNESS</p><h1>DR. VIKAS SINGH</h1><p>Founder &amp; CEO</p><p class="qh-note">Reported professional alias: Doctor Transform - pending confirmation</p><h2>${esc(vikasProfile.title)}</h2><p class="pink">${esc(vikasProfile.supportingHeading)}</p><p class="pink">${esc(vikasProfile.experience)}</p><div class="qh-actions"><a class="qh-btn" href="/contact/">Request a Consultation</a></div></div><div class="qh-portrait" role="img" aria-label="Approved professional portrait of Dr. Vikas Singh pending">Approved professional portrait pending — provide an authentic, approved image</div></header>${section('ABOUT DR. VIKAS SINGH',vikasProfile.biography.map(p=>`<p>${esc(p)}</p>`).join(''))}${section('Previously Supplied Professional Specialisations',list(doctors[0].specialisations))}${section('Previously Supplied Qualifications',list(doctors[0].qualifications))}${section('Professional Profile at a Glance',`${table}`)}${section('An International Medical Presence',`<p>Dr. Singh's stated professional network spans several international destinations.</p>${intl}`)}${section('Indian Clinical Network',`<p>Dr. Singh's stated Indian professional presence includes the following Bengaluru locations.</p>${locations}`)}${vEnhancedSections}${contact}${section('Areas of Specialisation',specialties)}${section('Awards, Achievements and Professional Affiliations',credentialFramework)}${section('Professional Philosophy',`<p>${esc(vikasProfile.philosophy)}</p>`)}${section('Related Educational Resources',internalLinks)}${section('Dr. Vikas Singh — International Experience. Advanced Aesthetic Expertise. Personalised Care.',`<div class="qh-actions"><a class="qh-btn" href="/contact/">Enquire About a Consultation</a></div>`)}`;
}
const profilePages=doctors.map(d=>{let body=d.id==='vikas'?vikasBody():d.profile?alishaBody:`<header class="qh-hero"><p class="eyebrow">AESTHETICS | REGENERATIVE | WELLNESS</p>${portrait(d,true)}<h1>${esc(d.name)}</h1><h2>${esc(d.designation)}</h2>${d.specialisations?d.specialisations.map(x=>`<p>${esc(x)}</p>`).join(''):''}${d.experience?`<p class="pink">${esc(d.experience)}</p>`:''}</header>${d.qualifications.length?section('Qualifications',list(d.qualifications)):''}${d.suppliedQualifications?section('Qualifications listed in promotional material',`${list(d.suppliedQualifications)}`):''}<div class="qh-actions"><a class="qh-btn" href="/contact/">Book Consultation</a></div>`;const description=d.id==='vikas'?'Dr. Vikas Singh — international hair restoration surgeon, cosmetic dermatologist and regenerative medicine expert. Profile and stated professional locations.':'Professional profile and supplied qualifications for '+d.name+'.';return page(d.profileUrl, d.name+' — '+(d.id==='vikas'?vikasProfile.title:d.designation),description,body);});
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
  vikasPage.schema = [
    { '@context': 'https://schema.org', '@type': 'Physician', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/', image: site.url + '/images/doctors/luxury-burgundy-suit-editorial-portrait.png', description: 'Professional profile of Dr. Vikas Singh.' },
    { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Dr. Vikas Singh', url: site.url + '/doctors/dr-vikas-singh/' }
  ];
}
const vikas = doctors.find(d => d.id === 'vikas');
const vikasCredentials = section('Degrees & Qualifications', `${list(vikas.qualifications)}`);
const vikasMemberships = '';
const vikasCertifications = '';
const vikasAwards = '';
const vikasMediaVideo = {
  src: '/assets/video/dr-vikas-singh-zee-business-times.mp4',
  poster: '/images/doctors/dr-vikas-singh-media-poster.webp',
  width: 1280,
  height: 720
};
const vikasMedia = section('Media', `<p>The video below is award-event coverage supplied by the Quantum Health team, who credit it to Zee Business and Times Magazine. It was recorded at the International Glory Awards and shows Dr. Vikas Singh attending the event.</p><figure class="qh-video" id="media"><video class="qh-video__player" controls playsinline preload="none" poster="${vikasMediaVideo.poster}" width="${vikasMediaVideo.width}" height="${vikasMediaVideo.height}"><source src="${vikasMediaVideo.src}" type="video/mp4"></video><figcaption>Award-event coverage from the International Glory Awards, credited to Zee Business and Times Magazine. This is an awards appearance, not an interview.</figcaption></figure><p><a href="https://drvikassingh.co.in/our-gallery/" target="_blank" rel="noopener noreferrer">View the published media gallery</a></p>`);
const vikasBlogs = section('Blogs', '<p><a href="https://drvikassingh.co.in/blog/" target="_blank" rel="noopener noreferrer">Read published blog articles</a></p>');
if (vikasPage) {
  vikasPage.blocks[0].html = vikasPage.blocks[0].html
    .replace('<div class="qh-portrait" role="img" aria-label="Approved professional portrait of Dr. Vikas Singh pending">Approved professional portrait pending — provide an authentic, approved image</div>', vApprovedPortrait() || `<img class="qh-vikas-banner" src="${esc(siteImages.vikasBanner.src)}" alt="${esc(siteImages.vikasBanner.alt)}" width="${siteImages.vikasBanner.width}" height="${siteImages.vikasBanner.height}" loading="eager" fetchpriority="high" decoding="async">`)
    .replace(/<section><h2>Previously Supplied Professional Specialisations<\/h2>[\s\S]*?<\/section><section><h2>Previously Supplied Qualifications<\/h2>[\s\S]*?<\/section>(?=<section><h2>Professional Profile at a Glance)/, `${vikasCredentials}${vikasMemberships}${vikasCertifications}`)
    .replace(/<section><h2>Awards, Achievements and Professional Affiliations<\/h2>[\s\S]*?<\/section>(?=<section><h2>Professional Philosophy)/, vikasAwards)
    .replace('<section><h2>Professional Philosophy</h2>', `${vikasMedia}${vikasBlogs}<section><h2>Professional Philosophy</h2>`);
}
const pages=[page('/meet-doctors/','Meet Doctors','Meet the Quantum Health doctors and executive leadership team, with supplied profiles, qualifications, experience and consultation locations.',directoryBody),...profilePages,page('/leadership/dr-sunitha-devaraj/','Dr. Sunitha Devaraj — Executive Director','Executive Director of Quantum Health: nutrition, aesthetics, regenerative medicine and longevity.',sunithaBody)];
module.exports={doctors,sunitha,alisha,vikasProfile,pages,doctorPortraits};
