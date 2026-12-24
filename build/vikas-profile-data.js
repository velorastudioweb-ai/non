'use strict';

/*
 * Editorial content inventory for the Dr. Vikas Singh professional profile.
 *
 * This is the single source of truth for the enhanced profile sections. Public
 * output is generated only from records whose publication_status is 'published'.
 * Records marked 'draft' or with verification_status 'Pending' are retained for
 * editorial review and are never rendered as verified public claims.
 */

const record = (id, data) => Object.assign({
  id,
  slug: id,
  description: '',
  source: 'Supplied professional content inventory (drvikassingh.co.in)',
  verification_status: 'Pending',
  publication_status: 'Draft',
  created_at: '2026-11-30',
  updated_at: '2026-11-30'
}, data);

const professionalProfile = record('professional-profile', {
  title: 'Dr. Vikas Singh — professional identity',
  name: 'Dr. Vikas Singh',
  tagline: 'Clinical Expertise. Ethical Practice. Healthcare Innovation.',
  positioning: [
    'Healthcare entrepreneur',
    'Founder of Kosmedixx Clinics',
    'Aesthetic medicine professional',
    'Clinical network development',
    'Medical education and institutional development'
  ],
  mission: 'To support patient-centered healthcare through responsible clinical practice, individualized care, professional education and multidisciplinary collaboration.',
  vision: 'To establish a collaborative healthcare network emphasizing clinical excellence, accessibility, transparency and responsible innovation.',
  guidingPhilosophy: 'Aesthetics with Ethics.',
  values: ['Medical ethics', 'Patient safety', 'Professional integrity', 'Evidence-informed practice', 'Individualized care', 'Continuous education', 'Multidisciplinary collaboration'],
  publication_status: 'Published',
  note: 'Mission and vision are proposed editorial wording pending owner approval.'
});

const careerMilestones = [
  record('kosmedixx-2005', {
    title: 'Establishment of Kosmedixx Clinics',
    year: '2005',
    category: 'Founding milestone',
    description: 'The establishment of Kosmedixx Clinics is reported as the starting point of Dr. Singh’s healthcare entrepreneurship.',
    verification_status: 'Pending',
    publication_status: 'Published'
  }),
  record('bodyline-clinic', {
    title: 'Establishment of Bodyline Clinic',
    year: null,
    category: 'Entrepreneurial milestone',
    description: 'A healthcare venture identified in the supplied biography. No year is supplied.',
    publication_status: 'Published'
  }),
  record('ree-age-clinic', {
    title: 'Establishment of Ree Age Clinic',
    year: null,
    category: 'Entrepreneurial milestone',
    description: 'A healthcare venture identified in the supplied biography. No year is supplied.',
    publication_status: 'Published'
  }),
  record('kosmedixx-institute', {
    title: 'Kosmedixx Global Aesthetic Institute',
    year: null,
    category: 'Medical education initiative',
    description: 'Presented in the supplied inventory as an educational and professional-development initiative. No courses, accreditation or partnerships are asserted.',
    publication_status: 'Published'
  }),
  record('efams-affiliation', {
    title: 'European Federation of Aesthetic Medicine and Surgery (EFAMS)',
    year: null,
    category: 'Affiliation record',
    description: 'The supplied biography references EFAMS. Exact title and membership status require confirmation.',
    publication_status: 'Draft'
  }),
  record('network-expansion', {
    title: 'Expansion of healthcare network',
    year: null,
    category: 'Collaboration',
    description: 'Professional collaboration and clinic-network development are represented only through confirmed institutional relationships.',
    publication_status: 'Draft'
  }),
  record('present-day', {
    title: 'Present day',
    year: null,
    category: 'Current focus',
    description: 'Clinical practice, professional education and healthcare leadership, pending owner approval.',
    publication_status: 'Draft'
  })
];

const institutions = [
  record('kosmedixx-clinics', {
    title: 'Kosmedixx Clinics',
    category: 'Healthcare organization',
    role: 'Founder and CEO (subject to confirmation)',
    founded: '2005',
    description: 'A healthcare organization associated with aesthetic medicine, clinical service development and multidisciplinary care.',
    verification_status: 'Pending',
    publication_status: 'Published'
  }),
  record('bodyline', {
    title: 'Bodyline Clinic',
    category: 'Healthcare venture',
    role: 'Founder',
    founded: null,
    description: 'A healthcare venture identified in the supplied biography.',
    publication_status: 'Published'
  }),
  record('ree-age', {
    title: 'Ree Age Clinic',
    category: 'Healthcare venture',
    role: 'Founder',
    founded: null,
    description: 'A healthcare venture identified in the supplied biography.',
    publication_status: 'Published'
  }),
  record('kgai', {
    title: 'Kosmedixx Global Aesthetic Institute',
    category: 'Medical education initiative',
    role: 'Founder',
    founded: null,
    description: 'Professional development and clinical education, without unsupported accreditation or certification claims.',
    publication_status: 'Published'
  })
];

const recognitions = [
  record('best-cosmetic-physician', { title: 'Best Cosmetic Physician — South India', awarding_organization: 'Times of India (as stated in the reference award photograph)', year: '2023', category: 'Award', source_page: 'https://www.drvikassingh.co.in/', supporting_media: 'https://drvikassingh.co.in/wp-content/uploads/2025/07/Kosmedix-Award.png' }),
  record('global-impact-award', { title: 'Global Impact Award in Aesthetic Medicine', awarding_organization: 'India Health Congress', year: null, category: 'Award' }),
  record('rising-star-injectables', { title: 'Rising Star Award in Injectables', awarding_organization: 'WCD', year: null, category: 'Award' }),
  record('elle-vogue-feature', { title: 'Doctors-to-watch feature', awarding_organization: 'Elle and Vogue', year: null, category: 'Media recognition' }),
  record('leadership-award', { title: 'Leadership Award', awarding_organization: 'Times Group and Ministry of Health', year: null, category: 'Award' }),
  record('nmc-advisory', { title: 'Medical advisory appointment — cosmetic guidelines task force', awarding_organization: 'NMC', year: null, category: 'Professional appointment' })
];

const contributions = [
  record('clinical-practice', { title: 'Clinical practice', category: 'Clinical practice', description: 'Approved medical information concerning clinical responsibilities is published only after medical review.', publication_status: 'Published' }),
  record('entrepreneurship', { title: 'Healthcare entrepreneurship', category: 'Healthcare entrepreneurship', description: 'Development of associated healthcare ventures.', publication_status: 'Published' }),
  record('medical-education', { title: 'Medical education', category: 'Medical education', description: 'Professional development activities associated with Kosmedixx Global Aesthetic Institute.', publication_status: 'Published' }),
  record('institutional-collaboration', { title: 'Institutional collaboration', category: 'Institutional collaboration', description: 'Authorized professional associations and multidisciplinary collaborations.', publication_status: 'Published' }),
  record('clinical-innovation', { title: 'Clinical innovation', category: 'Clinical innovation', description: 'No claim of being first to introduce a technology is published without independent historical evidence.', publication_status: 'Published' }),
  record('international-collaboration', { title: 'International collaboration', category: 'International collaboration', description: 'Confirmed international professional relationships are presented separately from operating clinic locations.', publication_status: 'Published' })
];

const medicalTeam = [
  record('subramini', { name: 'Dr. Subramini', specialization: 'Cosmetic, plastic and craniofacial reconstructive surgery', qualifications: ['MS', 'MCh', 'FICS', 'FAIS', 'PhD'], recognition_note: 'Individual academic recognitions belong to Dr. Subramini, not Dr. Vikas Singh.', publication_status: 'Published' }),
  record('nandita', { name: 'Dr. Nandita', specialization: 'Oral and maxillofacial surgery', qualifications: ['MDS (OMFS)'], publication_status: 'Published' }),
  record('sekhar', { name: 'Dr. D. R. Sekhar', specialization: 'Plastic, aesthetic and reconstructive surgery', role: 'Senior consultant', qualifications: [], publication_status: 'Published' }),
  record('surindher', { name: 'Dr. Surindher D.S.A.', specialization: 'Plastic surgery', qualifications: ['MBBS', 'MS (General Surgery)', 'MCh (Plastic Surgery)'], publication_status: 'Published' }),
  record('amod', { name: 'Dr. Aamod Rao', specialization: 'Cosmetic surgery', qualifications: ['MBBS', 'MS (General Surgery)', 'Fellowship in aesthetic surgery, Brazil'], publication_status: 'Published' }),
  record('arivazhagan', { name: 'Dr. Arivazhagan', specialization: 'Cardiovascular and cardiothoracic care', qualifications: ['MBBS', 'MS (General Surgery)', 'MCh (Cardiothoracic and Vascular Surgery)'], experience_note: 'Reported 38 years of experience is not published without confirmation.', publication_status: 'Published' }),
  record('mohsin-pasha', { name: 'Dr. Mohsin Pasha', specialization: 'General medicine', qualifications: [], publication_status: 'Draft' })
];

const partners = [
  'Glowskin',
  'New Look Skin Hair and Laser Clinic',
  'Wellness @ New Look',
  'S.K. Speciality Medical Centre',
  'Ritz Medical and Surgical Centre',
  'New Metro Dental Center',
  'Renew Medical Center',
  'Beauty Tattva'
].map((name, i) => record('partner-' + (i + 1), {
  title: name, relationship_type: 'Reported partner institution', publication_status: 'Draft'
}));

const mediaCategories = [
  record('media-portraits', { title: 'Professional portraits', publication_status: 'Published' }),
  record('media-facilities', { title: 'Clinic facilities', publication_status: 'Draft' }),
  record('media-institutional', { title: 'Institutional activities', publication_status: 'Draft' }),
  record('media-conferences', { title: 'Medical conferences', publication_status: 'Draft' }),
  record('media-awards', { title: 'Awards and recognition', publication_status: 'Draft' }),
  record('media-education', { title: 'Professional education', publication_status: 'Draft' }),
  record('media-interviews', { title: 'Interviews and videos', publication_status: 'Published' }),
  record('media-clinical', { title: 'Authorized clinical documentation', publication_status: 'Draft' }),
  record('media-la-crown', { title: 'La Crown Wellness collection', publication_status: 'Draft' })
];

const articles = [
  record('article-hair-transplant', { title: 'Hair transplantation techniques', category: 'Education draft', publication_status: 'Draft' }),
  record('article-facial-comparisons', { title: 'Clinical facial-treatment comparisons', category: 'Education draft', publication_status: 'Draft' }),
  record('article-prp-research', { title: 'Platelet-rich plasma research', category: 'Education draft', publication_status: 'Draft' }),
  record('article-exosomes', { title: 'Emerging exosome research', category: 'Education draft', publication_status: 'Draft' })
];

/*
 * Additional claims supplied for possible profile expansion. These remain an
 * owner-review bundle because the supplied wording includes reported,
 * unspecified, or source-dependent assertions. The bundle is deliberately not
 * rendered and is excluded from the public records export.
 */
const ownerReviewClaims = record('owner-review-vikas-additions', {
  title: 'Additional Dr. Vikas Singh profile claims',
  verification_status: 'Pending',
  publication_status: 'Draft',
  source: 'User-supplied profile additions, 2026-12-24',
  notes: [
    'Do not publish without clinic approval and documentary or first-party confirmation.',
    'Confirm whether “Bikas Singh” on Apollo refers to the same practitioner before using the registration record.',
    'Confirm exact legal names, roles, dates, issuing bodies, locations and current status.'
  ],
  identity: {
    experience: 'Over 20 years',
    based_in: 'Bengaluru, India',
    areas_of_practice: ['Aesthetic Medicine', 'Hair Restoration', 'Cosmetic Dermatology'],
    medical_registration: 'KMC 71830, listed on Apollo under the spelling Bikas Singh'
  },
  education: [
    { qualification: 'MBBS', institution: 'RGUHS, Bengaluru, according to professional biographies', country: 'India' },
    { qualification: 'Clinical Dermatology', institution: 'Cardiff University, Wales', country: 'UK' },
    { qualification: 'PG Diploma in Clinical Dermatology', institution: 'Listed on Apollo; institution needs confirmation', country: null },
    { qualification: 'Hair Transplant Surgery training', institution: 'ILAMED', country: 'Germany' },
    { qualification: 'Aesthetic Medicine certification', institution: 'American Academy of Aesthetic Medicine (AAAM), according to listings', country: 'USA' },
    { qualification: 'Cosmetic Dermatology training', institution: 'International Academy of Aesthetic Medicine, as named in the biography', country: 'USA' }
  ],
  certifications: [
    { title: 'Micro Bio FUE Hair Transplant', organisation: 'ISHRS' },
    { title: 'Non-Surgical Breast Dermal Filler', organisation: 'AAAM, USA' },
    { title: 'AAA Stem Cell Therapy', organisation: 'ADISTEM, Australia' },
    { title: 'Sculptra', organisation: 'Galderma, Switzerland' },
    { title: 'Hair Transplant Surgery', organisation: 'ILAMED, Germany, according to professional listings' },
    { title: 'Aesthetic Physician Training', organisation: 'International Academy of Aesthetic Medicine, according to professional listings' }
  ],
  training_topics: [
    'Photodynamic therapy',
    'Laser lipolysis',
    'Lipodissolve Ultra and Mesoglow',
    'Mesotherapy',
    'Acoustic lipolysis',
    'Cosmetic injectables',
    'Dermal fillers',
    'Fractional lasers',
    'CO₂ and Er:YAG laser resurfacing',
    'Chemical peels'
  ],
  memberships: [
    { organisation: 'American Academy of Aesthetic Medicine (AAAM)', relationship: 'Member' },
    { organisation: 'International Academy of Aesthetic Medicine (IAAM)', relationship: 'Member' },
    { organisation: 'American Society for Laser Medicine and Surgery (ASLMS)', relationship: 'Fellow member, according to biography' },
    { organisation: 'International Society of Hair Restoration Surgery (ISHRS)', relationship: 'Listed under memberships in faculty brochure' },
    { organisation: 'International Medi Spa Association', relationship: 'Listed under memberships in faculty brochure' },
    { organisation: 'ADISTEM, Australia', relationship: 'Listed under memberships/accreditations in brochure' },
    { organisation: 'European Federation of Aesthetic Medicine and Surgery (EFAMS)', relationship: 'Co-founder, according to brochure' }
  ],
  recognitions: [
    'Best Cosmetic Physician, South India, 2023',
    'Global Impact Award in Aesthetic Medicine, India Health Congress',
    'Rising Star Award in Injectables, WCD',
    'Elle and Vogue, Top 6 Doctors to Watch feature',
    'Leadership Award by Times Group and Ministry of Health',
    'Appointed Medical Advisor, NMC India Cosmetic Guidelines Taskforce'
  ],
  organisations: [
    { organisation: 'Kosmedixx Clinics', role: 'Founder & CEO' },
    { organisation: 'Kosmedixx Global Aesthetic Institute', role: 'Founder' },
    { organisation: 'Bodyline Clinic', role: 'Founder' },
    { organisation: 'Ree Age Clinic', role: 'Founder' },
    { organisation: 'European Federation of Aesthetic Medicine and Surgery', role: 'Co-founder, according to faculty brochure' },
    { organisation: 'La Crown Aesthetic', role: 'Co-founder, according to faculty brochure' }
  ],
  affiliations: [
    { organisation: 'European Federation of Aesthetic Medicine and Surgery (EFAMS)', relationship: 'Unspecified role' }
  ],
  services: [
    { category: 'Hair Restoration', treatments: ['Micro Bio FUE', 'DHI hair transplant', 'PRP', 'GFC'] },
    { category: 'Injectables', treatments: ['Botox', 'dermal fillers'] },
    { category: 'Skin Treatments', treatments: ['Acne', 'pigmentation', 'scar repair', 'laser rejuvenation'] },
    { category: 'Facial Treatments', treatments: ['PDO threads', 'HIFU', 'MNRF', 'exosome facial therapy'] },
    { category: 'Body Treatments', treatments: ['Body contouring', 'double chin reduction'] },
    { category: 'Other Services', treatments: ['Cosmetic surgery', 'non-surgical breast lift', 'laser hair reduction', 'IV vitamin therapy', 'EECP/ECMR', 'chelation/ozone therapy', 'sexual wellness', 'weight management', 'stem cell anti-ageing therapy'] }
  ]
});

const clinicalDepartments = [
  record('dept-hair', { title: 'Hair and scalp health', description: 'Approved hair and scalp education.', publication_status: 'Published' }),
  record('dept-dermatology', { title: 'Dermatology', description: 'Approved dermatology education.', publication_status: 'Published' }),
  record('dept-skin-care', { title: 'Clinical skin care', description: 'Approved clinical skin-care education.', publication_status: 'Published' }),
  record('dept-technology', { title: 'Medical technology', description: 'Approved information about medical technology.', publication_status: 'Published' }),
  record('dept-multidisciplinary', { title: 'Multidisciplinary specialist care', description: 'Approved multidisciplinary care information.', publication_status: 'Published' }),
  record('dept-education', { title: 'Healthcare and wellness education', description: 'Approved education and wellness information.', publication_status: 'Published' })
];

/* Supplied local assets are registered in build/site-images.js. External
   reference media are held in mediaApproval below and are never republished
   without confirmed permission. */
const mediaAssets = [];

/*
 * Curated internal media approval inventory. These are source URLs only.
 * Nothing here is downloaded or republished until the owner confirms reuse
 * rights and a local_path is supplied by the editor.
 */
const mediaApproval = [
  record('media-portrait-vikas', {
    title: 'Dr. Vikas Singh professional portrait',
    category: 'Professional portraits',
    media_url: 'https://drvikassingh.co.in/wp-content/uploads/2025/06/Dr-vikas-1.png',
    source_page: 'https://www.drvikassingh.co.in/',
    proposed_placement: 'Doctor profile hero portrait (replaces banner artwork only after approval)',
    reuse_permission: 'Unconfirmed — owner approval required',
    local_path: null,
    priority: 1,
    evidence: 'Reference homepage og:image and Yoast primary image'
  }),
  record('media-award-best-cosmetic-physician', {
    title: 'Best Cosmetic Physician award photograph',
    category: 'Awards and recognition',
    media_url: 'https://drvikassingh.co.in/wp-content/uploads/2025/07/Kosmedix-Award.png',
    source_page: 'https://www.drvikassingh.co.in/',
    proposed_placement: 'Recognition section — Best Cosmetic Physician record',
    reuse_permission: 'Unconfirmed — owner approval required',
    local_path: null,
    priority: 1,
    evidence: 'Reference photograph states “SIA Received Best Cosmetic Physician Award South India 2022-23 by Times of India”'
  }),
  ...[
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-11.51.37-1.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-11.51.37-2.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-11.51.37-3.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-11.51.37.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-11.56.27.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-12.26.34.jpeg',
    'https://drvikassingh.co.in/wp-content/uploads/2026/05/WhatsApp-Image-2026-03-09-at-12.30.45.jpeg'
  ].map((url, i) => record('media-team-portrait-' + (i + 1), {
    title: 'Medical team portrait candidate ' + (i + 1),
    category: 'Medical team',
    media_url: url,
    source_page: 'https://www.drvikassingh.co.in/about-us/',
    proposed_placement: 'Medical team card — only after name/role confirmation',
    reuse_permission: 'Unconfirmed — owner approval required',
    local_path: null,
    evidence: 'Professional-style portrait published on reference About Us page; identity not yet confirmed'
  })),
  record('media-credential-fellowship', {
    title: 'Fellowship certificate document (visual candidate)',
    category: 'Certificates and credentials',
    media_url: 'https://drvikassingh.co.in/wp-content/uploads/2025/06/Chelation.png',
    source_page: 'https://www.drvikassingh.co.in/',
    proposed_placement: 'Credentials section — only after documentary verification',
    reuse_permission: 'Unconfirmed — owner approval required',
    local_path: null,
    evidence: 'Reference image shows a framed certificate labelled “Fellowship in Cosmetic Dermatology”; recipient and issuer require confirmation'
  })
];

const awardMediaAssociations = [
  record('award-media-best-cosmetic', {
    recognition_id: 'best-cosmetic-physician',
    media_url: 'https://drvikassingh.co.in/wp-content/uploads/2025/07/Kosmedix-Award.png',
    evidence: 'Reference award photograph text names the Best Cosmetic Physician award, South India, 2022-23, by Times of India.',
    publication_status: 'Draft'
  })
];

const mediaCoverage = [];
const institutionalMedia = [];

const published = (items) => (items || []).filter((item) => item.publication_status === 'Published');

module.exports = {
  record,
  professionalProfile,
  careerMilestones,
  institutions,
  recognitions,
  contributions,
  medicalTeam,
  partners,
  mediaCategories,
  articles,
  ownerReviewClaims,
  clinicalDepartments,
  mediaApproval,
  awardMediaAssociations,
  mediaCoverage,
  institutionalMedia,
  published,
  allRecords: [
    professionalProfile,
    ...careerMilestones,
    ...institutions,
    ...recognitions,
    ...contributions,
    ...medicalTeam,
    ...partners,
    ...mediaCategories,
    ...articles,
    ownerReviewClaims,
    ...clinicalDepartments,
    ...mediaApproval,
    ...awardMediaAssociations
  ]
};
