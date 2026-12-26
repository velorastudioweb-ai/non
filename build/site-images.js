'use strict';

/*
 * Canonical local-image registry.
 *
 * Topic artwork is intentionally declared once so a treatment keeps the same
 * approved illustration wherever that same concept is introduced. Editorial
 * article artwork remains in published-blogs.js when it illustrates a distinct
 * article rather than the treatment itself.
 */
const siteImages = Object.freeze({
  ourApproach: { src: '/images/home/quantum-health-consultation-scene.webp', width: 1536, height: 969, alt: 'Illustrative consultation scene: a clinician talks a patient through non-surgical breast enhancement options' },
  'consultation-illustrative': { src: '/images/home/consultation-illustrative-1600.webp', width: 1600, height: 1200, alt: 'Illustrative scene of a patient and healthcare professional discussing breast enhancement options in a calm consultation setting' },
  'recovery-illustrative': { src: '/images/home/recovery-illustrative-1600.webp', width: 1600, height: 1200, alt: 'Illustrative respectful scene of an adult woman resting comfortably, representing recovery education' },
  surgicalOverview: { src: '/images/surgical/breast-augmentation-consultation-illustration.webp', width: 1600, height: 600, alt: 'Surgical breast augmentation consultation' },
  surgicalConsultationPreparation: { src: '/images/home/personalized-breast-consultation-scene.png', width: 1536, height: 1024, alt: 'Illustration of a patient preparing for a breast-surgery consultation' },
  surgicalOptions: { src: '/images/surgical/surgical.webp', width: 1254, height: 1254, alt: 'Surgical breast enlargement options' },
  mastectomyChestSurgery: { src: '/images/surgical/breast-surgery-planning-and-recovery-collage.png', width: 1536, height: 1024, alt: 'Mastectomy and chest contouring surgery planning and recovery' },
  breastFillerRemoval: { src: '/images/nonsurgical/breast-filler-removal-medical-infographic.png', width: 1254, height: 1254, alt: 'Breast filler removal medical infographic' },
  // Wide banners for the surgical sub-pages share the parent guide's approved
  // conceptual artwork rather than presenting a new clinical image.
  fatTransferBanner: { src: '/images/banners/qh-fat-transfer-tissue-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of fat-tissue and cannula concepts for fat transfer' },
  breastLiftBanner: { src: '/images/banners/qh-mastopexy-planning-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of breast-lift incision-pattern concepts' },
  // Supplied banner artwork (November 2026) for the breast-lift topic card.
  elegantPinkBeautyLiftBanner: { src: '/images/banners/elegant-pink-beauty-lift-banner.png', width: 1536, height: 1024, alt: 'Elegant pink beauty lift banner artwork for breast lift surgery' },
  breastRevisionBanner: { src: '/images/banners/qh-implant-revision-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of implant review and revision planning' },
  breastFillerRemovalBanner: { src: '/images/banners/qh-filler-removal-assessment-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of assessment of previously injected materials' },
  breastReductionBanner: { src: '/images/banners/qh-reduction-planning-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of assessment before breast reduction' },
  breastReduction: { src: '/images/home/123213.png', width: 1536, height: 1024, alt: 'Breast reduction surgery: benefits, techniques and recovery' },
  breastReductionBenefits: { src: '/images/surgical/breast-reduction-benefits-infographic.png', width: 1536, height: 1024, alt: 'Infographic summarising the benefits of breast reduction surgery' },
  nonSurgicalOverview: { src: '/png/non-surgical-breast-enhancement.png', width: 1440, height: 810, alt: 'Non-surgical breast enhancement' },
  nonSurgicalHero: { src: '/png/non-surgical-breast-enlargement-overview.png', width: 1440, height: 810, alt: 'Non-surgical breast enlargement overview' },
  nonSurgicalSafety: { src: '/png/trending-non-surgical-breast-options.png', width: 1440, height: 810, alt: 'Trending non-surgical breast treatments' },
  withoutSurgery: { src: '/png/breast-enlargement-without-surgery.png', width: 1440, height: 810, alt: 'Breast enlargement without surgery' },
  nonSurgicalEnhancement: { src: '/png/non-surgical-breast-enhancement.png', width: 1440, height: 810, alt: 'Non-surgical breast enhancement' },
  educationResearch: { src: '/images/home/education-research.webp', width: 1536, height: 1024, alt: 'Breast enlargement education and research' },
  dermalFillers: { src: '/png/breast-dermal-fillers.png', width: 1440, height: 810, alt: 'Breast dermal fillers' },
  prp: { src: '/png/prp-breast-enhancement.png', width: 1440, height: 810, alt: 'PRP breast enhancement' },
  threadProcedures: { src: '/png/breast-thread-procedures.png', width: 1440, height: 810, alt: 'Breast thread procedures' },
  sculptraBiostimulators: { src: '/png/sculptra-plla-collagen-stimulation.png', width: 1440, height: 810, alt: 'Sculptra and PLLA collagen stimulation' },
  monoThreads: { src: '/png/mono-threads.png', width: 1440, height: 810, alt: 'Mono threads' },
  biostimulators: { src: '/png/breast-biostimulators.png', width: 1440, height: 810, alt: 'Breast biostimulators' },
  regenerativeMedicine: { src: '/png/stem-cells-regenerative-medicine.png', width: 1440, height: 810, alt: 'Stem cells and regenerative medicine' },
  // Each treatment keeps its own named illustration; do not share the fat-transfer
  // infographic between implant and fat-transfer concepts.
  breastImplants: { src: '/images/surgical/cosmetic-implant-infographic-in-burgundy.png', width: 2048, height: 768, alt: 'Breast implants' },
  roundVsAnatomical: { src: '/images/surgical/round-vs-anatomical-implants-a-visual-guide.png', width: 1536, height: 1024, alt: 'Infographic comparing round and anatomical (teardrop) breast implants: shape, appearance, rotation risk and practical notes, covering symmetrical dome shape with more upper-pole fullness versus a teardrop shape with a more natural slope, rotation behaviour, and questions to ask your surgeon' },
  breastImplantPlacement: { src: '/images/surgical/breast-implant-placement-comparison.png', width: 1536, height: 1024, alt: 'Infographic comparing breast implant placement options: subglandular over the muscle, submuscular under the muscle and dual plane, showing how each affects appearance, recovery, complications and final shape, with key takeaways and questions to ask your surgeon' },
  fatTransfer: { src: '/images/surgical/breast-fat-transfer-medical-infographic.png', width: 1254, height: 1254, alt: 'Fat transfer breast augmentation' },
  fatTransferSurvivalCard: { src: '/images/surgical/qh-fat-transfer-survival.webp', width: 1448, height: 1086, alt: 'Medical illustration of fat cell survival, blood supply and gradual reabsorption.' },
  breastLiftVsAugmentationCard: { src: '/images/surgical/qh-breast-lift-vs-augmentation.webp', width: 1448, height: 1086, alt: 'Medical teaching models illustrating the distinction between breast lift and augmentation.' },
  breastAsymmetryCard: { src: '/images/surgical/qh-breast-asymmetry.webp', width: 1448, height: 1086, alt: 'Educational illustration of natural variations in breast anatomy.' },
  breastSurgeryWarningSignsCard: { src: '/images/surgical/qh-breast-surgery-warning-signs.webp', width: 1448, height: 1086, alt: 'Medical illustration of postoperative warning signs and access to emergency medical care.' },
  biaAlclImplantIllnessCard: { src: '/images/surgical/qh-bia-alcl-implant-illness.webp', width: 1448, height: 1086, alt: 'Medical illustration of an implant capsule, immune cells, laboratory investigation and clinical consultation.' },
  implantsMammogramsCard: { src: '/images/surgical/qh-implants-mammograms.webp', width: 1448, height: 1086, alt: 'Educational illustration of mammography equipment, breast implants and an imaging consultation.' },
  pregnancyBreastfeedingImplantsCard: { src: '/images/surgical/qh-pregnancy-breastfeeding-implants.webp', width: 1448, height: 1086, alt: 'Medical illustration of pregnancy, breastfeeding, breast anatomy and healthcare consultation.' },
  implantManufacturingCard: { src: '/images/surgical/qh-implant-manufacturing.webp', width: 1448, height: 1086, alt: 'Illustration of breast implant materials, manufacturing, laboratory inspection and sterile packaging.' },
  implantProfileWidthVolumeCard: { src: '/images/surgical/qh-implant-profile-width-volume.webp', width: 1448, height: 1086, alt: 'Educational diagram of medical implant dimensions, base width and projection.' },
  breastImplantRisksCard: { src: '/images/surgical/qh-breast-implant-risks.webp', width: 1448, height: 1086, alt: 'Educational medical illustration of breast implant risks, tissue changes, monitoring and clinical consultation.' },
  implantRuptureCard: { src: '/images/surgical/qh-implant-rupture.webp', width: 1448, height: 1086, alt: 'Medical illustration of implant shell rupture, diagnostic imaging and follow-up monitoring.' },
  earlyImplantComplicationsCard: { src: '/images/surgical/qh-early-implant-complications.webp', width: 1448, height: 1086, alt: 'Medical illustration of potential early implant complications and clinical assessment.' },
  whoShouldDelayImplantsCard: { src: '/images/surgical/qh-who-should-delay-implants.webp', width: 1448, height: 1086, alt: 'Medical consultation illustration representing health assessment, pregnancy considerations and reasons to postpone elective surgery.' },
  fatTransferGuide: { src: '/images/home/dfsjifl.png', width: 1254, height: 1254, alt: 'Illustration of fat-transfer breast augmentation from liposuction to transfer' },
  breastAugmentation: { src: '/images/surgical/breast-augmentation-options-infographic.png', width: 1536, height: 1024, alt: 'Breast augmentation options' },
  // Supplied candidacy artwork (November 2026): assessment and preparation
  // themes, not a patient, an operative view or a treatment result.
  breastAugmentationCandidacy: { src: '/images/surgical/preparing-for-breast-augmentation.png', width: 1536, height: 1024, alt: 'Illustration of a woman considering breast augmentation, surrounded by assessment and preparation themes: a clinician consultation, a health checklist with blood-sample tubes, medication, a no-smoking symbol, a breast outline on a planning card, recovery pillows and towels, and a support bra' },
  breastAugmentationPreparation: { src: '/images/surgical/preparing-for-breast-augmentation.png', width: 1536, height: 1024, alt: 'Illustration of breast augmentation preparation with a consultation, medical checks, medicines, no-smoking guidance, a recovery checklist and home arrangements' },
  breastAugmentationProcedure: { src: '/images/surgical/breast-augmentation-procedure-journey.png', width: 1536, height: 1024, alt: 'Illustration of the breast augmentation journey from consultation and anaesthesia to surgery, recovery and follow-up' },
  // Supplied infographic (November 2026) for the "procedure step by step" card.
  breastAugmentationJourney: { src: '/images/surgical/breast-augmentation-journey-infographic.png', width: 1536, height: 1024, alt: 'Infographic of the breast augmentation journey from consultation and anaesthesia to surgery, recovery and follow-up' },
  breastAugmentationPlanning: { src: '/images/surgical/breast-augmentation-options-infographic.png', width: 1536, height: 1024, alt: 'Breast augmentation options and planning' },
  breastAugmentationResults: { src: '/images/surgical/breast-augmentation-results-timeline.png', width: 1536, height: 1024, alt: 'Timeline illustration of breast augmentation results from the first one to two weeks through settling at one to three months, stabilisation at six to twelve months and the long term years later' },
  siliconeVsSaline: { src: '/images/surgical/silicone-vs-saline-implant-guide.png', width: 1536, height: 1024, alt: 'Infographic comparing silicone gel and saline breast implants, covering feel, appearance, rupture detection, monitoring and questions to ask your surgeon' },
  choosingImplantSize: { src: '/images/surgical/choosing-implant-size-a-visual-guide.png', width: 1536, height: 1024, alt: 'Infographic explaining how to choose breast implant size: why cup size is unreliable, how surgeons assess implant volume, key factors to consider and the typical look at around 250, 300, 350 and 400 cc' },
  breastImplantLongevity: { src: '/images/surgical/breast-implant-longevity-guide.png', width: 1536, height: 1024, alt: 'Infographic explaining how long breast implants last: typical lifespan of around 10 to 20 years, what affects how long they last, why monitoring matters, and when replacement or removal may be needed, with key takeaways and questions to ask your surgeon' },
  breastRevision: { src: '/images/surgical/breast-implant-revision-infographic.png', width: 1254, height: 1254, alt: 'Illustration of breast implant revision planning' },
  breastImplantSafety: { src: '/images/surgical/breast-implant-safety-infographic.png', width: 1254, height: 1254, alt: 'Breast implant safety' },
  compareOptions: { src: '/images/home/breast-enhancement-options-infographic.webp', width: 1536, height: 1024, alt: 'Breast enhancement options compared' },
  breastAnatomy: { src: '/images/surgical/breast-anatomy-and-augmentation-illustration.webp', width: 1536, height: 1024, alt: 'Breast anatomy explained' },
  breastSafety: { src: '/images/surgical/breast-augmentation-safety-consultation-infographic.webp', width: 1536, height: 1024, alt: 'Breast enlargement safety consultation' },
  breastEducation: { src: '/images/home/breast-enhancement-medical-infographic.webp', width: 1536, height: 1024, alt: 'Understanding breast enlargement' },
  decisionPath: { src: '/images/home/five-step-beauty-consultation-journey.webp', width: 1536, height: 1024, alt: 'Five steps for using this educational website' },
  // Supplied Quantum Health brand artwork (November 2026).
  vikasBanner: { src: '/images/doctors/dr-vikas-singh-global-practice-banner.webp', width: 1828, height: 860, alt: 'Dr. Vikas Singh seated in front of a lit world map and the Hong Kong harbour skyline' },
  dubaiPanel: { src: '/images/locations/dubai-clinic-panel.webp', width: 1100, height: 714, alt: 'Dubai cityscape at night in a gold-outlined frame' },
  bengaluruPanel: { src: '/images/locations/bengaluru-clinic-panel.webp', width: 1100, height: 713, alt: 'Bengaluru cityscape at night in a gold-outlined frame' }
});

const doctorPortraits = Object.freeze({
  // No approved, identity-verified Dr. Vikas Singh portrait is documented.
  // The profile therefore uses its neutral initials fallback.
  vikas: null,
  surindher: { src: '/images/doctors/dr-surindher-dsa.png', width: 353, height: 317 },
  amod: { src: '/images/doctors/dr-amod-rao.png', width: 268, height: 342 },
  arivazhagan: { src: '/images/doctors/dr-arivazhagan.png', width: 367, height: 348 },
  madhusudhan: { src: '/images/doctors/dr-madhusudhan-vl.jpeg', width: 1074, height: 1186 },
  sekhar: { src: '/images/doctors/dr-sekhar.png', width: 382, height: 372 },
  alisha: { src: '/images/doctors/dr-alisha-khan.png', width: 208, height: 246 },
  nandita: { src: '/images/doctors/dr-nandita.png', width: 377, height: 370 },
  subramini: { src: '/images/doctors/dr-subramini.png', width: 376, height: 362 },
  sunitha: { src: '/images/doctors/dr-sunitha-devaraj.png', width: 426, height: 452 }
});

const escapeAttribute = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

function topicImage(name, options = {}) {
  const image = siteImages[name];
  if (!image) throw new Error('Unknown canonical image: ' + name);
  const loading = options.loading === undefined ? 'lazy' : options.loading;
  const decoding = options.decoding === undefined ? 'async' : options.decoding;
  const attributes = [
    `src="${image.src}"`,
    `alt="${escapeAttribute(options.alt === undefined ? image.alt : options.alt)}"`,
    `width="${image.width}"`,
    `height="${image.height}"`
  ];
  if (loading) attributes.push(`loading="${loading}"`);
  if (decoding) attributes.push(`decoding="${decoding}"`);
  if (options.fetchpriority) attributes.push(`fetchpriority="${options.fetchpriority}"`);
  if (options.className) attributes.push(`class="${escapeAttribute(options.className)}"`);
  return `<img ${attributes.join(' ')}>`;
}

module.exports = { siteImages, doctorPortraits, topicImage };
