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
  ourApproach: { src: '/Quantum Health Consultation Scene.webp', width: 1536, height: 969, alt: 'Illustrative consultation scene: a clinician talks a patient through non-surgical breast enhancement options' },
  'consultation-illustrative': { src: '/assets/img/consultation-illustrative-1600.webp', width: 1600, height: 1200, alt: 'Illustrative scene of a patient and healthcare professional discussing breast enhancement options in a calm consultation setting' },
  'recovery-illustrative': { src: '/assets/img/recovery-illustrative-1600.webp', width: 1600, height: 1200, alt: 'Illustrative respectful scene of an adult woman resting comfortably, representing recovery education' },
  surgicalOverview: { src: '/Breast Augmentation Consultation Illustration.webp', width: 1600, height: 600, alt: 'Surgical breast augmentation consultation' },
  surgicalConsultationPreparation: { src: '/Personalized Breast Consultation Scene.png', width: 1536, height: 1024, alt: 'Illustration of a patient preparing for a breast-surgery consultation' },
  surgicalOptions: { src: '/surgical.webp', width: 1254, height: 1254, alt: 'Surgical breast enlargement options' },
  mastectomyChestSurgery: { src: '/Breast Surgery Planning and Recovery Collage.png', width: 1536, height: 1024, alt: 'Mastectomy and chest contouring surgery planning and recovery' },
  breastFillerRemoval: { src: '/Breast Filler Removal Medical Infographic.png', width: 1254, height: 1254, alt: 'Breast filler removal medical infographic' },
  // Wide banners for the surgical sub-pages share the parent guide's approved
  // conceptual artwork rather than presenting a new clinical image.
  fatTransferBanner: { src: '/assets/img/qh-fat-transfer-tissue-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of fat-tissue and cannula concepts for fat transfer' },
  breastLiftBanner: { src: '/assets/img/qh-mastopexy-planning-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of breast-lift incision-pattern concepts' },
  // Supplied banner artwork (November 2026) for the breast-lift topic card.
  elegantPinkBeautyLiftBanner: { src: '/Elegant Pink Beauty Lift Banner.png', width: 1536, height: 1024, alt: 'Elegant pink beauty lift banner artwork for breast lift surgery' },
  breastRevisionBanner: { src: '/assets/img/qh-implant-revision-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of implant review and revision planning' },
  breastFillerRemovalBanner: { src: '/assets/img/qh-filler-removal-assessment-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of assessment of previously injected materials' },
  breastReductionBanner: { src: '/assets/img/qh-reduction-planning-banner-1600.webp', width: 1600, height: 640, alt: 'Educational illustration of assessment before breast reduction' },
  breastReduction: { src: '/123213.png', width: 1536, height: 1024, alt: 'Breast reduction surgery: benefits, techniques and recovery' },
  breastReductionBenefits: { src: '/Breast Reduction Benefits Infographic.png', width: 1536, height: 1024, alt: 'Infographic summarising the benefits of breast reduction surgery' },
  nonSurgicalOverview: { src: '/non surgical.webp', width: 1254, height: 1254, alt: 'Non-surgical breast enlargement evidence overview' },
  nonSurgicalHero: { src: '/Non-Surgical Breast Enhancement Infographic.png', width: 2048, height: 768, alt: 'Non-surgical breast enhancement evidence overview' },
  nonSurgicalSafety: { src: '/ChatGPT Image Oct 29, 2026, 07_10_19 AM.png', width: 1536, height: 1024, alt: 'Illustration of non-surgical breast enhancement techniques and medical assessment' },
  withoutSurgery: { src: '/Non-Surgical Breast Enhancement Guide.png', width: 1536, height: 1024, alt: 'Breast enlargement without surgery evidence guide' },
  educationResearch: { src: '/education-research.webp', width: 1536, height: 1024, alt: 'Breast enlargement education and research' },
  dermalFillers: { src: '/Medical Breast Augmentation Infographic.png', width: 1536, height: 1024, alt: 'Breast dermal fillers' },
  prp: { src: '/prp.webp', width: 1254, height: 1254, alt: 'Platelet-rich plasma evidence review' },
  threadProcedures: { src: '/threads.webp', width: 1254, height: 1254, alt: 'Thread-based breast procedure information' },
  sculptraBiostimulators: { src: '/sculptra.webp', width: 1254, height: 1254, alt: 'Sculptra and biostimulator information' },
  // Each treatment keeps its own named illustration; do not share the fat-transfer
  // infographic between implant and fat-transfer concepts.
  breastImplants: { src: '/Cosmetic Implant Infographic in Burgundy.png', width: 2048, height: 768, alt: 'Breast implants' },
  roundVsAnatomical: { src: '/Round vs. Anatomical Implants_ A Visual Guide.png', width: 1536, height: 1024, alt: 'Infographic comparing round and anatomical (teardrop) breast implants: shape, appearance, rotation risk and practical notes, covering symmetrical dome shape with more upper-pole fullness versus a teardrop shape with a more natural slope, rotation behaviour, and questions to ask your surgeon' },
  breastImplantPlacement: { src: '/Breast Implant Placement Comparison.png', width: 1536, height: 1024, alt: 'Infographic comparing breast implant placement options: subglandular over the muscle, submuscular under the muscle and dual plane, showing how each affects appearance, recovery, complications and final shape, with key takeaways and questions to ask your surgeon' },
  fatTransfer: { src: '/Breast Fat Transfer Medical Infographic.png', width: 1254, height: 1254, alt: 'Fat transfer breast augmentation' },
  fatTransferGuide: { src: '/dfsjifl.png', width: 1254, height: 1254, alt: 'Illustration of fat-transfer breast augmentation from liposuction to transfer' },
  breastAugmentation: { src: '/Breast Augmentation Options Infographic.png', width: 1536, height: 1024, alt: 'Breast augmentation options' },
  // Supplied candidacy artwork (November 2026): assessment and preparation
  // themes, not a patient, an operative view or a treatment result.
  breastAugmentationCandidacy: { src: '/Preparing for Breast Augmentation.png', width: 1536, height: 1024, alt: 'Illustration of a woman considering breast augmentation, surrounded by assessment and preparation themes: a clinician consultation, a health checklist with blood-sample tubes, medication, a no-smoking symbol, a breast outline on a planning card, recovery pillows and towels, and a support bra' },
  breastAugmentationPreparation: { src: '/Preparing for Breast Augmentation.png', width: 1536, height: 1024, alt: 'Illustration of breast augmentation preparation with a consultation, medical checks, medicines, no-smoking guidance, a recovery checklist and home arrangements' },
  breastAugmentationProcedure: { src: '/Breast Augmentation Procedure Journey.png', width: 1536, height: 1024, alt: 'Illustration of the breast augmentation journey from consultation and anaesthesia to surgery, recovery and follow-up' },
  // Supplied infographic (November 2026) for the "procedure step by step" card.
  breastAugmentationJourney: { src: '/Breast Augmentation Journey Infographic.png', width: 1536, height: 1024, alt: 'Infographic of the breast augmentation journey from consultation and anaesthesia to surgery, recovery and follow-up' },
  breastAugmentationPlanning: { src: '/Breast Augmentation Options Infographic.png', width: 1536, height: 1024, alt: 'Breast augmentation options and planning' },
  breastAugmentationResults: { src: '/Breast Augmentation Results Timeline.png', width: 1536, height: 1024, alt: 'Timeline illustration of breast augmentation results from the first one to two weeks through settling at one to three months, stabilisation at six to twelve months and the long term years later' },
  siliconeVsSaline: { src: '/Silicone vs Saline Implant Guide.png', width: 1536, height: 1024, alt: 'Infographic comparing silicone gel and saline breast implants, covering feel, appearance, rupture detection, monitoring and questions to ask your surgeon' },
  choosingImplantSize: { src: '/Choosing Implant Size_ A Visual Guide.png', width: 1536, height: 1024, alt: 'Infographic explaining how to choose breast implant size: why cup size is unreliable, how surgeons assess implant volume, key factors to consider and the typical look at around 250, 300, 350 and 400 cc' },
  breastImplantLongevity: { src: '/Breast Implant Longevity Guide.png', width: 1536, height: 1024, alt: 'Infographic explaining how long breast implants last: typical lifespan of around 10 to 20 years, what affects how long they last, why monitoring matters, and when replacement or removal may be needed, with key takeaways and questions to ask your surgeon' },
  breastRevision: { src: '/Breast Implant Revision Infographic.png', width: 1254, height: 1254, alt: 'Illustration of breast implant revision planning' },
  breastImplantSafety: { src: '/Breast Implant Safety Infographic.png', width: 1254, height: 1254, alt: 'Breast implant safety' },
  compareOptions: { src: '/Breast Enhancement Options Infographic.webp', width: 1536, height: 1024, alt: 'Breast enhancement options compared' },
  breastAnatomy: { src: '/Breast Anatomy and Augmentation Illustration.webp', width: 1536, height: 1024, alt: 'Breast anatomy explained' },
  breastSafety: { src: '/Breast Augmentation Safety Consultation Infographic.webp', width: 1536, height: 1024, alt: 'Breast enlargement safety consultation' },
  breastEducation: { src: '/Breast Enhancement Medical Infographic.webp', width: 1536, height: 1024, alt: 'Understanding breast enlargement' },
  decisionPath: { src: '/Five-Step Beauty Consultation Journey.webp', width: 1536, height: 1024, alt: 'Five steps for using this educational website' },
  // Supplied Quantum Health brand artwork (November 2026).
  vikasBanner: { src: '/Dr Vikas Singh Global Practice Banner.webp', width: 1600, height: 753, alt: 'Dr. Vikas Singh seated in front of a lit world map and the Hong Kong harbour skyline' },
  dubaiPanel: { src: '/Dubai Clinic Panel.webp', width: 1100, height: 714, alt: 'Dubai cityscape at night in a gold-outlined frame' },
  bengaluruPanel: { src: '/Bengaluru Clinic Panel.webp', width: 1100, height: 713, alt: 'Bengaluru cityscape at night in a gold-outlined frame' }
});

const doctorPortraits = Object.freeze({
  vikas: { src: '/Luxury Burgundy Suit Editorial Portrait.png', width: 1027, height: 1531 },
  surindher: { src: '/dr-surindher-dsa.png', width: 353, height: 317 },
  amod: { src: '/dr-amod-rao.png', width: 268, height: 342 },
  arivazhagan: { src: '/dr-arivazhagan.png', width: 367, height: 348 },
  sekhar: { src: '/dr-sekhar.png', width: 382, height: 372 },
  alisha: { src: '/dr-alisha-khan.png', width: 208, height: 246 },
  subramini: { src: '/dr-subramini.png', width: 376, height: 362 },
  nandita: { src: '/dr-nandita.png', width: 377, height: 370 },
  sunitha: { src: '/dr-sunitha-devaraj.png', width: 426, height: 452 }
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
