'use strict';

// Canonical route registry. Existing authored content remains in content/library;
// this is the only assembly point used by the generator and route verification.
const { site, home, pages } = require('./content');
const { libraryPages } = require('./library');
const { articles } = require('./blog');
const publishedBlogs = require('./published-blogs');
const { contact, legal, locationsPage } = require('./extra-pages');
const { expandedPages: batchOnePages } = require('./expanded-content');
const { surgicalSubpages: batchTwoSurgicalSubpages } = require('./surgical-subpages');
const { nonsurgicalSubpages: batchThreeNonsurgicalSubpages } = require('./nonsurgical-subpages-content');
const { batchFourNonsurgicalSubpages, batchFourSurgicalSubpages } = require('./batch4-subpages');
const { trendingOptionsPage } = require('./trending-options');
const surgicalSubpages = batchTwoSurgicalSubpages.concat(batchFourSurgicalSubpages);
const nonsurgicalSubpages = batchThreeNonsurgicalSubpages.concat(batchFourNonsurgicalSubpages);
const expandedPages = batchOnePages.concat(surgicalSubpages);
const { siteImages, topicImage } = require('./site-images');
const { treatmentCases } = require('./treatment-media');
const clone = (value) => JSON.parse(JSON.stringify(value));
const source = new Map(pages.concat(libraryPages).map((p) => [p.url, p]));
// New editorial pages are assembled through this registry as well, so route
// membership, cards, breadcrumbs, schema and the sitemap cannot drift apart.
expandedPages.forEach((p) => source.set(p.url, p));
nonsurgicalSubpages.forEach((p) => source.set(p.url, p));
// The trending-options hub is a navigated non-surgical topic of its own rather
// than an expansion of an existing guide, so it joins the registry directly.
source.set(trendingOptionsPage.url, trendingOptionsPage);
const get = (url) => {
  if (!source.has(url)) throw new Error('Missing source content: ' + url);
  return clone(source.get(url));
};
const sections = [
  { label: 'Surgical Breast Enlargement', href: '/surgical-breast-enlargement/' },
  { label: 'Non-Surgical Breast Enlargement', href: '/non-surgical-breast-enlargement/' },
  { label: 'Education & Research', href: '/education-research/' }
];
const surgical = [
  ['/surgical/breast-augmentation/', 'Breast Augmentation: Implants & Fat Transfer'],
  ['/breast-implants/', 'Breast Implants: Types, Placement & Long-Term Reality'],
  ['/breast-implant-safety/', 'Breast Implant Safety: Rupture, ALCL, Contracture & Monitoring'],
  ['/surgical/fat-transfer-breast-augmentation/', 'Fat Transfer Breast Augmentation: What to Know'],
  ['/surgical/breast-lift/', 'Breast Lift Surgery (Mastopexy): Shape, Scars & Longevity'],
  ['/surgical/breast-revision/', 'Breast Revision Surgery: Implant Exchange, Removal & Repair'],
  ['/surgical/breast-filler-removal/', 'Breast Filler Removal: Clearing Injected Fillers & Silicone'],
  ['/surgical/breast-reduction/', 'Breast Reduction Surgery: Benefits, Techniques & Recovery'],
  ['/surgical/mastectomy-chest-surgery/', 'Mastectomy & Chest Contouring Surgery: Patient Information']
];
const nonsurgical = [
  ['/non-surgical/trending-options/', 'Commonly Marketed Non-Surgical Treatments: Evidence and Safety'],
  ['/breast-enlargement-without-surgery/', 'Breast Enlargement Without Surgery: What Works — Evidence Guide'],
  ['/non-surgical/', 'Non-Surgical Breast Enhancement: Options & Safety'],
  ['/non-surgical/dermal-fillers/', 'Breast fillers: understand the risks'],
  ['/non-surgical/breast-threads/', 'Breast Thread Procedures: Uses & Limitations'],
  ['/non-surgical/mono-threads/', 'Mono Threads: Uses and Limitations'],
  ['/non-surgical/prp/', 'PRP and Breast Enhancement: Evidence Explained'],
  ['/non-surgical/biostimulators/', 'Biostimulators: Collagen-Stimulating Treatments'],
  ['/non-surgical/sculptra-plla/', 'Sculptra and PLLA: Uses, Safety & Evidence'],
  ['/non-surgical/regenerative-medicine/', 'Stem Cells and Regenerative Medicine']
];
const education = [
  ['/understanding-breast-enlargement/', 'Understanding Breast Enlargement: An Evidence-Aware Overview'],
  ['/breast-anatomy/', 'Breast Anatomy Explained: Tissue, Ligaments and Blood Supply'],
  ['/breast-enhancement-comparison/', 'Breast Enhancement Options Compared: Surgical vs Non-Surgical'],
  ['/breast-enlargement-safety/', 'Breast Enlargement Safety: Candidacy, Risks and Warning Signs'],
  ['/research/', 'Breast Enlargement Research Library'],
  ['/references/', 'Clinical Studies, Reviews and Research References'],
  ['/glossary/', 'Glossary of Medical Terms'],
  ['/faqs/', 'Breast Enlargement FAQs: 15 Questions Answered']
];
const expandedSurgical = expandedPages.filter((p) => p.section === 'surgical');
const expandedNonsurgical = expandedPages.filter((p) => p.section === 'non-surgical');
const expandedEducation = expandedPages.filter((p) => p.section === 'education');
const toEntry = (list) => list.map((p) => [p.url, p.cardTitle]);
const expandedSurgicalEntries = toEntry(expandedSurgical);
const expandedNonsurgicalEntries = toEntry(expandedNonsurgical);
const nonsurgicalSubpageEntries = toEntry(nonsurgicalSubpages);
const expandedEducationEntries = toEntry(expandedEducation);
const expandedSurgicalImplants = toEntry(expandedSurgical.filter((p) => p.group === 'implants'));
const expandedSurgicalProcedures = toEntry(expandedSurgical.filter((p) => p.group === 'procedures'));
const expandedSurgicalAugmentation = toEntry(expandedSurgical.filter((p) => p.group === 'augmentation'));
const expandedSurgicalSafety = toEntry(expandedSurgical.filter((p) => p.group === 'safety'));
const expandedSurgicalSurface = toEntry(expandedSurgical.filter((p) => [
  'how-breast-implants-are-made',
  'implant-profile-width-volume',
  'implant-rippling',
  'implant-surface-texture',
  'implant-records-warranties'
].includes(p.slug)));
const redirects = [
  { from: '/surgical-breast-enhancement/', to: sections[0].href },
  { from: '/choosing-a-surgeon/', to: '/breast-enlargement-safety/#choosing-a-surgeon' },
  { from: '/breast-enlargement-research/', to: '/research/#pubmed' },
  { from: '/research/breast-enlargement/', to: '/research/#pmc' }
];

function contentBlocks(page) { return page.blocks.filter((b) => b.type !== 'cta'); }
function articleSections(slug, indices) {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error('Missing article ' + slug);
  return { type: 'prose', html: a.body.filter((_, i) => !indices || indices.includes(i))
    .map(([h, text]) => '<h2 class="h3">' + h + '</h2>' + text).join('') };
}
const topicPages = surgical.concat(
  expandedSurgicalEntries,
  nonsurgical,
  nonsurgicalSubpageEntries,
  expandedNonsurgicalEntries,
  education.filter(([u]) => u !== '/research/'),
  expandedEducationEntries
).map(([url, title]) => {
  const p = get(url);
  if (!p.cardTitle) {
    p.h1 = title;
    p.seoTitle = title + ' | Quantum Health';
  }
  return p;
});
const byUrl = new Map(topicPages.map((p) => [p.url, p]));
const append = (url, block) => byUrl.get(url).blocks.push(block);
// Recover the unique scar-care content from the abandoned wiki implementation.
const fs = require('fs');
const path = require('path');
const { parseFrontMatter, markdownToHtml } = require('./markdown');
const scars = parseFrontMatter(fs.readFileSync(path.join(__dirname, '..', 'content', 'sections', 'breast-augmentation-scars.md'), 'utf8'));
append('/surgical/breast-augmentation/', { type: 'group', id: 'scars', heading: 'Incision sites, scar healing and aftercare', blocks: [
  { type: 'prose', html: markdownToHtml(scars.body.replace(/^\|\s*---.*\|\s*$/gm, '')) },
  { type: 'faq', id: 'scar-faq', heading: 'Scar-care questions', items: scars.data.faq.map((f) => ({ q: f.q, a: '<p>' + f.a + '</p>' })) },
  { type: 'notice', title: 'Scar-care source references', icon: 'evidence', text: '<ul>' + scars.data.references.map((r) => '<li>' + r + '</li>').join('') + '</ul>' }
] });

// Consolidate the articles by meaning: retain their unique questions/discussion,
// rather than reprinting summaries already present on the clinical topic pages.
append('/breast-enhancement-comparison/', articleSections('surgical-vs-non-surgical-breast-enhancement'));
append('/non-surgical/prp/', articleSections('prp-and-breast-enhancement-what-the-evidence-says', [1, 2]));
append('/breast-enlargement-safety/', articleSections('ten-questions-to-ask-at-a-breast-enhancement-consultation'));
append('/breast-implants/', articleSections('before-choosing-breast-implants', [0, 1]));
const blogTargets = [
  '/breast-enhancement-comparison/', '/breast-implants/', '/non-surgical/prp/',
  '/breast-enlargement-safety/', '/non-surgical/dermal-fillers/', '/breast-enlargement-without-surgery/'
];
articles.forEach((a, i) => {
  redirects.push({ from: '/blogs/' + a.slug + '/', to: blogTargets[i] });
  // Preserve the original reference wording and attribution, even where an
  // article only supplied a publisher name rather than an actual link.
  if (blogTargets[i] !== '/non-surgical/dermal-fillers/') {
    append(blogTargets[i], { type: 'notice', icon: 'evidence', title: 'Further reading from the consolidated article',
      text: '<ul>' + a.references.map((r) => '<li>' + r + '</li>').join('') + '</ul>' });
  }
});
const safety = byUrl.get('/breast-enlargement-safety/');
const surgeonGuide = contentBlocks(get('/choosing-a-surgeon/'));
if (surgeonGuide[0] && surgeonGuide[0].type === 'prose') {
  surgeonGuide[0].id = 'choosing-a-surgeon';
  surgeonGuide[0].html = '<h2>Choosing a qualified surgeon</h2>' + surgeonGuide[0].html;
} else {
  surgeonGuide.unshift({ type: 'prose', id: 'choosing-a-surgeon', html: '<h2>Choosing a qualified surgeon</h2>' });
}
safety.blocks.push(...surgeonGuide);
// The shared FAQ answers cross-category questions. Treatment-specific answers
// already live in their guides and are linked here instead of repeated.
const sharedFaq = byUrl.get('/faqs/');
sharedFaq.blocks.find((b) => b.type === 'faq').id = 'shared-faq';
const augmentation = byUrl.get('/surgical/breast-augmentation/');
augmentation.blocks.filter((b) => b.type === 'faq').forEach((b) => {
  b.items = b.items.filter((i) => i.q !== 'How do I know which approach is right for me?');
});

// The options/safety topic is distinct from its new category landing page.
// Remove the old duplicate topic grid; the category is the single topic index.
const nsOverview = byUrl.get('/non-surgical/');
nsOverview.blocks = nsOverview.blocks.filter((b) => b.type !== 'cards');
nsOverview.blocks.unshift({ type: 'prose', html: '<p>For the individual evidence guides, explore the <a href="/non-surgical-breast-enlargement/">Non-Surgical Breast Enlargement section</a>.</p>' });

const publishers = [
  ['cochrane', 'cochranePage', 'cochrane', 'Cochrane systematic reviews and protocols'],
  ['fda', 'fdaPage', 'fda', 'U.S. FDA — regulator guidance'],
  ['nhs', 'nhsPage', 'nhs', 'NHS — UK patient information'],
  ['healthdirect', 'healthdirectPage', 'healthdirect', 'healthdirect — Australian health information'],
  ['clevelandclinic', 'clevelandClinicPage', 'clevelandclinic', 'Cleveland Clinic — external patient education'],
  ['asps', 'aspsPage', 'asps', 'American Society of Plastic Surgeons'],
  ['bapras', 'baprasPage', 'bapras', 'British Association of Plastic, Reconstructive and Aesthetic Surgeons'],
  ['baaps', 'baapsPage', 'baaps', 'British Association of Aesthetic Plastic Surgeons'],
  ['statpearls', 'statPearlsPage', 'statpearls', 'StatPearls — NCBI Bookshelf clinical review'],
  ['medlineplus', 'medlinePlusPage', 'medlineplus', 'MedlinePlus — National Library of Medicine'],
  ['wikipedia', 'wikipediaPage', 'wikipedia', 'Wikipedia — enlargement encyclopedia reference'],
  ['wikipedia-augmentation', 'wikipediaAugmentationPage', 'wikipediaaug', 'Wikipedia — augmentation encyclopedia reference']
];
const research = get('/breast-enlargement-research/');
research.url = '/research/';
research.slug = 'research';
research.h1 = 'Breast Enlargement Research Library';
research.seoTitle = research.h1 + ' | Quantum Health';
research.seoDescription = 'Published breast enlargement studies, systematic reviews, regulator guidance and searchable PMC citations, with external source attribution and evidence limitations.';
research.bannerLead = 'An independent reading guide to external research and patient information. These studies and source publications are not Quantum Health research.';
research.blocks = [
  { type: 'notice', icon: 'evidence', title: 'External research, clearly attributed', text: 'Quantum Health provides educational summaries, not original clinical research. Publication does not prove effectiveness. Read each source in context, check its date and jurisdiction, and distinguish a registered protocol from a completed review.' },
  { type: 'prose', html: '<nav class="source-index" aria-label="Research collections"><a href="#pubmed">PubMed study summaries</a> · <a href="#pmc">Search PMC records</a> · ' + publishers.map(([, , id, title]) => '<a href="#' + id + '">' + title + '</a>').join(' · ') + '</nav>' },
  { type: 'group', id: 'pubmed', heading: 'PubMed: topic-grouped study findings', open: true, blocks: contentBlocks(research) },
  { type: 'group', id: 'pmc', heading: 'PubMed Central: searchable citation archive', open: true, blocks: contentBlocks(clone(require('./research').researchPage)) }
];
publishers.forEach(([module, exported, id, title]) => {
  const p = clone(require('./' + module)[exported]);
  redirects.push({ from: p.url, to: '/research/#' + id });
  // Source documents use common fragment names such as doc-complications.
  // Namespace them when combining collections into one HTML document.
  p.blocks = JSON.parse(JSON.stringify(p.blocks)
    .replace(/id=\\"([^"\\]+)\\"/g, (_, anchor) => 'id=\\"' + id + '-' + anchor + '\\"')
    .replace(/href=\\"#([^"\\]+)\\"/g, (_, anchor) => 'href=\\"#' + id + '-' + anchor + '\\"'));
  p.blocks.forEach((b) => { if (b.id) b.id = id + '-' + b.id; });
  research.blocks.push({ type: 'group', id, heading: title, blocks: contentBlocks(p) });
});
topicPages.push(research);
byUrl.set(research.url, research);

function cards(entries, heading, lead) {
  const fourThreeCardUrls = new Set([
    '/surgical/fat-transfer-survival/',
    '/surgical/breast-lift-vs-augmentation/',
    '/surgical/breast-asymmetry/',
    '/surgical/breast-surgery-warning-signs/',
    '/surgical/bia-alcl-implant-illness/',
    '/surgical/mammograms-with-implants/',
    '/surgical/pregnancy-breastfeeding-implants/',
    '/surgical/how-breast-implants-are-made/',
    '/surgical/implant-profile-width-volume/',
    '/surgical/implant-rippling/',
    '/surgical/implant-surface-texture/',
    '/surgical/implant-records-warranties/',
    '/surgical/breast-implant-risks/',
    '/surgical/implant-rupture/',
    '/surgical/early-implant-complications/',
    '/surgical/who-should-delay-implants/'
  ]);
  const conciseCopy = {
    '/surgical/breast-augmentation/': ['Breast augmentation', 'Compare implant-based augmentation with using your own fat, including planning, recovery and risks.'],
    '/breast-implants/': ['Breast implants', 'Learn how saline and silicone-gel implants differ, and what long-term follow-up involves.'],
    '/breast-implant-safety/': ['Implant safety and monitoring', 'Review rupture, screening, BIA-ALCL and capsular contracture — tight scar tissue around an implant.'],
    '/surgical/fat-transfer-breast-augmentation/': ['Fat transfer breast augmentation', 'Using your own fat can add volume, but the amount that remains varies from person to person.'],
    '/surgical/fat-transfer-survival/': ['How much transferred fat remains', 'Understand why fat retention varies and why a fixed result or number of sessions cannot be promised.'],
    '/surgical/breast-augmentation-candidacy/': ['Candidacy', 'What a surgeon considers about health, anatomy, expectations and reasons to wait.'],
    '/surgical/breast-augmentation-procedure/': ['Consultation and procedure', 'A plain-language guide to planning, anaesthesia, surgery, recovery and follow-up.'],
    '/surgical/breast-augmentation-incisions/': ['Incision options', 'Compare common incision routes and the trade-offs involving scar position, access and sensation.'],
    '/surgical/preparing-for-breast-augmentation/': ['Preparing for surgery', 'Questions and practical steps about health checks, medicines, nicotine, support and aftercare.'],
    '/surgical/breast-augmentation-results/': ['Recovery and results', 'How swelling, healing, scars, ageing and weight change can affect results over time.'],
    '/surgical/silicone-vs-saline-implants/': ['Silicone gel vs saline', 'Compare filling, feel, rupture signs and monitoring without assuming one is right for everyone.'],
    '/surgical/round-vs-anatomical-implants/': ['Round vs anatomical implants', 'How shape affects appearance and rotation, and why implant surface is also a safety question.'],
    '/surgical/implant-size/': ['Choosing implant size', 'Why cup size is not a reliable measure and how width, tissue and expectations guide planning.'],
    '/surgical/implant-placement/': ['Implant placement', 'Where an implant sits can affect appearance, movement, recovery and some complications.'],
    '/surgical/implant-longevity/': ['How long implants last', 'Implants are not lifetime devices; learn why future assessment or surgery may be needed.'],
    '/surgical/implant-profile-width-volume/': ['Profile, width and volume', 'Understand the measurements used to match an implant to your chest and existing tissue.'],
    '/surgical/implant-rippling/': ['Rippling and visibility', 'Why an implant edge or wave may be seen or felt, and which factors can influence it.'],
    '/surgical/implant-surface-texture/': ['Smooth vs textured surfaces', 'Compare implant surfaces and understand why texture is relevant to BIA-ALCL risk.'],
    '/surgical/how-breast-implants-are-made/': ['How implants are made', 'What the shell and filling are, how devices are tracked and what to record.'],
    '/surgical/implant-records-warranties/': ['Implant records and warranties', 'Keep the implant card and learn what records, recalls and warranties can and cannot do.'],
    '/surgical/mammograms-with-implants/': ['Implants and mammograms', 'Screening still matters; learn what to tell the imaging team and why extra views may be used.'],
    '/surgical/pregnancy-breastfeeding-implants/': ['Pregnancy and breastfeeding', 'Discuss timing, possible changes to breast shape and the fact that breastfeeding is not guaranteed.'],
    '/surgical/capsular-contracture/': ['Capsular contracture', 'Scar tissue can tighten around an implant, making the breast firm, painful or distorted.'],
    '/surgical/bia-alcl-implant-illness/': ['BIA-ALCL and implant illness', 'BIA-ALCL is a rare implant-associated lymphoma; this guide separates it from symptoms some people attribute to implants.'],
    '/surgical/breast-implant-risks/': ['Risks overview', 'A balanced overview of surgical, implant-related and long-term risks — without predicting what will happen to you.'],
    '/surgical/implant-rupture/': ['Implant rupture', 'How saline and silicone-gel ruptures can differ, including rupture that causes no obvious symptoms.'],
    '/surgical/breast-sensation-changes/': ['Sensation changes', 'Numbness, increased sensitivity or other changes may occur after surgery and can sometimes persist.'],
    '/surgical/early-implant-complications/': ['Early complications', 'Recognise infection, bleeding (haematoma) and fluid collection (seroma) after surgery.'],
    '/surgical/who-should-delay-implants/': ['Who may need to wait', 'Health, nicotine, pregnancy, screening and expectation factors may make timing or suitability different.'],
    '/surgical/breast-lift/': ['Breast lift', 'A lift (mastopexy) reshapes and raises sagging tissue; it does not add volume on its own.'],
    '/surgical/breast-lift-vs-augmentation/': ['Lift vs augmentation', 'A lift changes position and shape; augmentation adds volume. Some people may discuss combining them.'],
    '/surgical/breast-revision/': ['Breast revision', 'Why implant exchange, removal or repair may be considered after a previous operation.'],
    '/surgical/breast-reduction/': ['Breast reduction', 'A related procedure that reduces size and weight; it is not a breast-enlargement operation.'],
    '/surgical/mastectomy-chest-surgery/': ['Mastectomy and chest contouring', 'Related procedures with different goals, including disease treatment, risk reduction and chest contouring.'],
    '/surgical/breast-filler-removal/': ['Filler removal and corrective surgery', 'Injected fillers or liquid silicone are not implants; complications may need specialist assessment and staged treatment.'],
    '/surgical/breast-asymmetry/': ['Breast asymmetry', 'Small differences are common; a new or rapidly changing difference needs medical assessment.'],
    '/surgical/breast-surgery-warning-signs/': ['Warning signs', 'Know when pain, swelling, fever, wound changes, breathing problems or other symptoms need urgent care.']
  };
  const id = 'pathway-' + heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return { type: 'cards', id, cols: 3, heading, lead, items: entries.map(([href, title, summary]) => {
    const p = byUrl.get(href);
    const imageKey = {
      '/breast-enlargement-without-surgery/': 'withoutSurgery',
      '/surgical/breast-augmentation-results/': 'breastAugmentationResults',
      '/surgical/silicone-vs-saline-implants/': 'siliconeVsSaline',
      '/surgical/round-vs-anatomical-implants/': 'roundVsAnatomical',
      '/surgical/implant-size/': 'choosingImplantSize',
      '/surgical/implant-longevity/': 'breastImplantLongevity',
      '/breast-implants/': 'breastImplants',
      '/surgical/breast-augmentation/': 'breastAugmentation',
      '/surgical/breast-augmentation-candidacy/': 'breastAugmentationCandidacy',
      '/surgical/breast-augmentation-procedure/': 'breastAugmentationJourney',
      '/breast-implant-safety/': 'breastImplantSafety',
      '/surgical/fat-transfer-breast-augmentation/': 'fatTransferGuide',
      '/surgical/breast-lift/': 'elegantPinkBeautyLiftBanner',
      '/surgical/breast-revision/': 'breastRevision',
      '/surgical/mastectomy-chest-surgery/': 'mastectomyChestSurgery',
      '/surgical/breast-filler-removal/': 'breastFillerRemoval',
      '/surgical/breast-reduction/': 'breastReduction',
      '/non-surgical/': 'nonSurgicalSafety',
      '/non-surgical/dermal-fillers/': 'dermalFillers',
      '/surgical/fat-transfer-survival/': 'fatTransferSurvivalCard',
      '/surgical/breast-lift-vs-augmentation/': 'breastLiftVsAugmentationCard',
      '/surgical/breast-asymmetry/': 'breastAsymmetryCard',
      '/surgical/breast-surgery-warning-signs/': 'breastSurgeryWarningSignsCard',
      '/surgical/bia-alcl-implant-illness/': 'biaAlclImplantIllnessCard',
      '/surgical/mammograms-with-implants/': 'implantsMammogramsCard',
      '/surgical/pregnancy-breastfeeding-implants/': 'pregnancyBreastfeedingImplantsCard',
      '/surgical/how-breast-implants-are-made/': 'implantManufacturingCard',
      '/surgical/implant-profile-width-volume/': 'implantProfileWidthVolumeCard',
      '/surgical/breast-implant-risks/': 'breastImplantRisksCard',
      '/surgical/implant-rupture/': 'implantRuptureCard',
      '/surgical/early-implant-complications/': 'earlyImplantComplicationsCard',
      '/surgical/who-should-delay-implants/': 'whoShouldDelayImplantsCard'
    }[href];
    const groupImageKey = {
      augmentation: 'qh-augmentation-planning',
      implants: 'qh-implant-shell-profiles',
      safety: 'qh-implant-monitoring',
      procedures: 'qh-fat-transfer-tissue',
      nonsurgical: 'qh-non-surgical-safety-review',
      education: 'qh-understanding-options'
    }[p.group];
    let media;
    if (imageKey) media = topicImage(imageKey);
    else if (groupImageKey) media = require('./images').picture(groupImageKey, { variant: 'card', alt: 'Educational illustration: ' + title.toLowerCase() });
     const copy = conciseCopy[href];
     return { title: copy ? copy[0] : title, href, text: copy ? copy[1] : (summary || p.seoDescription), slot: title, media, ratio: fourThreeCardUrls.has(href) ? 'ratio-4-3' : undefined };
  }) };
}
function landing(section, title, lead, blocks, slug) {
  return { url: section.href, slug, h1: title, seoTitle: title + ' | Quantum Health',
    seoDescription: lead, bannerLead: lead, bannerEyebrow: 'Patient education',
    breadcrumb: [{ label: title }], blocks,
    schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: site.url + section.href }] };
}
const oldSurgical = get('/surgical-breast-enhancement/');
const surgicalIntro = contentBlocks(oldSurgical).filter((b) => b.id === 'surgical-augmentation-overview');
const surgicalGuidance = contentBlocks(oldSurgical).filter((b) => b.type !== 'cards' && b.id !== 'surgical-augmentation-overview');
const landings = [
  landing(sections[0], sections[0].label, oldSurgical.bannerLead, [
    ...surgicalIntro,
    { type: 'prose', html: '<nav class="source-index" aria-label="Surgical breast enlargement pathways"><strong>Choose a starting point:</strong> <a href="#pathway-breast-augmentation-options">Breast augmentation options</a> · <a href="#pathway-planning-and-recovery">Planning and recovery</a> · <a href="#pathway-implant-choices-and-long-term-care">Implant choices and long-term care</a> · <a href="#pathway-other-breast-and-chest-procedures">Other breast and chest procedures</a> · <a href="#pathway-safety-and-urgent-concerns">Safety and urgent concerns</a></nav>' },
    cards([
      surgical[0], surgical[1], surgical[3], ['/surgical/fat-transfer-survival/', 'How much fat survives']
    ], 'Breast augmentation options', 'Start here if your goal is more breast volume. Implants and fat transfer are different operations with different limits, risks and follow-up needs.'),
    cards(expandedSurgicalAugmentation, 'Planning and recovery', 'Use these guides to think through suitability, consultation, incision choices, preparation, healing and results.'),
    cards(expandedSurgicalImplants, 'Implant choices and long-term care', 'Compare implant design and placement, then learn what monitoring, records and future care involve.'),
    cards([
      ['/surgical/breast-lift/', 'Breast lift'],
      ['/surgical/breast-lift-vs-augmentation/', 'Lift vs augmentation'],
      ['/surgical/breast-revision/', 'Breast revision'],
      ['/surgical/breast-reduction/', 'Breast reduction'],
      ['/surgical/mastectomy-chest-surgery/', 'Mastectomy and chest contouring']
    ], 'Other breast and chest procedures', 'These related procedures may change shape, reduce volume, correct an earlier operation or contour the chest; they are not all enlargement procedures.'),
    cards([
      ['/surgical/breast-filler-removal/', 'Filler removal'],
      ...expandedSurgicalSafety,
      ['/surgical/breast-asymmetry/', 'Breast asymmetry'],
      ['/surgical/breast-surgery-warning-signs/', 'Breast surgery warning signs']
    ], 'Safety and urgent concerns', 'Read this section for complications, symptoms that need prompt care and the limits of filler removal. Seek urgent help for severe or rapidly worsening symptoms.'),
    { type: 'notice', icon: 'evidence', title: 'Sources and limits', text: 'This is general education, not an individual recommendation. Compare it with current guidance from the <a href="https://www.fda.gov/medical-devices/implants-and-prosthetics/breast-implants" target="_blank" rel="noopener">U.S. FDA breast implant information</a>, the <a href="https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/breast-enlargement/" target="_blank" rel="noopener">NHS breast enlargement guidance</a> and <a href="/research/">the research library</a>. Suitability, screening and follow-up depend on the person, implant and jurisdiction.'},
    ...surgicalGuidance
  ], 'surgical-breast-enhancement'),
  landing(sections[1], sections[1].label, 'Understand what changes appearance, what has evidence for lasting volume, and which breast-enlargement claims are unsupported or unsafe.', [
    {
      type: 'prose',
      html: '<p class="lead">“Non-surgical breast enlargement” is not one treatment category. Some approaches may briefly change shape, skin feel or the way the breasts look; that does not necessarily mean added or lasting breast volume. Evidence, risks and regulatory status depend on the exact product, procedure, body area and country.</p>' +
        '<p>Use the sections below to find one main guide for each topic. No option on this page should be assumed to be effective, safe, permanent or suitable for you without an individual assessment.</p>'
    },
    cards([
      ['/non-surgical/dermal-fillers/', 'Injected fillers', 'What breast filler claims mean, why facial filler evidence does not transfer automatically, and the safety and imaging concerns.'],
      ['/non-surgical/sculptra-plla/', 'Sculptra and other biostimulators', 'What poly-L-lactic acid and similar collagen-stimulating products do, and why a collagen claim is not proof of breast-volume increase.']
    ], '1. Injected fillers and injectable products', 'Start with the exact product and its approved or registered use.'),
    cards([
      ['/non-surgical/breast-threads/', 'Thread procedures', 'What PDO and cog threads are intended to do, what “lift” means, and the limitations and complications to discuss.'],
      ['/non-surgical/mono-threads/', 'Mono threads', 'How smooth threads differ from barbed threads, and why collagen stimulation is not the same as added breast tissue.']
    ], '2. Threads and thread-based procedures', 'These guides explain the relationship between the main thread guide and the more specific mono-thread guide.'),
    cards([
      ['/non-surgical/prp/', 'PRP (platelet-rich plasma)', 'How PRP is prepared, what breast research has and has not shown, and why using your own blood does not prove effectiveness.'],
      ['/non-surgical/regenerative-medicine/', 'Regenerative treatments and cell products', 'How to distinguish research terms, clinic marketing and the regulatory status of the exact product and indication.']
    ], '3. PRP and regenerative treatments', '“Regenerative” describes a broad area of research, not a guarantee of tissue growth or approval.'),
    cards([
      ['/breast-enlargement-without-surgery/', 'What works: the evidence guide', 'A method-by-method scorecard covering appearance options, creams, pills, massage, exercise, suction devices and procedures.'],
      ['/non-surgical/creams-pills-massage/', 'Creams, pills and massage', 'What topical products, supplements and massage can and cannot show, including questions about ingredients and safety.']
    ], '4. Creams, pills, massage, exercise and suction devices', 'Most of these options change neither breast tissue nor lasting volume; the evidence guide explains the differences.'),
    cards([
      ['/non-surgical/', 'Non-surgical options and safety', 'A concise overview of intended effects, limitations, safety questions and alternatives across non-surgical approaches.'],
      ['/non-surgical/unsafe-breast-injections/', 'Unsafe injections and warning signs', 'Why unknown or unapproved injections can cause serious harm, and when an existing symptom needs prompt care.'],
      ['/non-surgical/breast-enlargement-myths/', 'Common myths and unsupported claims', 'How to spot promises about cup sizes, permanence, “natural” growth and risk-free treatment.'],
      ['/non-surgical/reading-the-evidence/', 'How to read the evidence', 'A practical way to check whether a study measures appearance, skin quality or actual lasting breast volume.'],
      ['/breast-enhancement-comparison/', 'Evidence summaries and comparisons', 'A side-by-side view of intended effects, evidence limits, risks and the difference between surgical and non-surgical options.']
    ], '5. Safety concerns, unsupported claims and evidence comparisons', 'Use these guides before booking or relying on an advertisement.')
  ], 'non-surgical'),
  landing(sections[2], 'General Education & Research', 'Shared information on anatomy, comparisons, candidacy, warning signs and the external evidence behind surgical and non-surgical options.', [
    cards(education, 'Learn, compare and read the evidence'),
    cards(expandedEducationEntries, 'Decision and practical guides')
  ], 'education-research')
];
landings[0].bannerImage = siteImages.surgicalOverview.src;
landings[0].bannerWidth = siteImages.surgicalOverview.width;
landings[0].bannerHeight = siteImages.surgicalOverview.height;
landings[1].bannerImage = siteImages.nonSurgicalHero.src;
landings[1].bannerWidth = siteImages.nonSurgicalHero.width;
landings[1].bannerHeight = siteImages.nonSurgicalHero.height;
const topicMembership = new Map();
[surgical, nonsurgical, education].forEach((entries, i) => entries.forEach(([url]) => topicMembership.set(url, i)));
const expandedSectionIndex = { surgical: 0, 'non-surgical': 1, education: 2 };
expandedPages.forEach((p) => topicMembership.set(p.url, expandedSectionIndex[p.section]));
nonsurgicalSubpages.forEach((p) => topicMembership.set(p.url, expandedSectionIndex[p.section]));
topicPages.forEach((p) => {
  const section = sections[topicMembership.get(p.url)];
  p.sectionUrl = section.href;
  p.bannerEyebrow = section.label;
  p.breadcrumb = [{ label: section.label, href: section.href }, { label: p.h1 }];
  const parentUrl = p.parent || p.parentUrl;
  const parentLabel = p.parentLabel || p.parentTitle;
  if (parentUrl && parentLabel) {
    p.breadcrumb = [
      { label: section.label, href: section.href },
      { label: parentLabel, href: parentUrl },
      { label: p.h1 }
    ];
  }
  // Detailed guidance comes before FAQs; shared related links remain last.
  const topicBlocks = contentBlocks(p);
  const faqBlocks = topicBlocks.filter((b) => b.type === 'faq');
  p.blocks = topicBlocks.filter((b) => b.type !== 'faq').concat(faqBlocks);
  const relatedItems = [
    { title: section.label, href: section.href, text: 'Return to the full category guide.' },
    { title: 'Safety and warning signs', href: '/breast-enlargement-safety/', text: 'Candidacy, risks and when to seek medical help.' },
    { title: 'External research and sources', href: '/research/', text: 'Study findings, limitations and original publications.' },
    ...(p.related || []).map(([href, title, text]) => ({ href, title, text }))
  ].filter((item, index, all) => item.href !== p.url && all.findIndex((other) => other.href === item.href) === index);
  if (p.url !== '/non-surgical/dermal-fillers/') {
    p.blocks.push({ type: 'cards', cols: 3, eyebrow: 'Continue reading', heading: 'Related education', items: relatedItems });
  }
  const medicalSchema = { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: p.h1, url: site.url + p.url, isPartOf: { '@type': 'CollectionPage', url: site.url + section.href } };
  const existingSchema = Array.isArray(p.schema) ? p.schema : p.schema ? [p.schema] : [];
  p.schema = [medicalSchema, ...existingSchema]
    .filter((entry, index, all) => all.findIndex((other) => other['@type'] === entry['@type']) === index);
});

// Link each parent guide to its detailed sub-pages before the shared related
// links, so the narrower pages are reachable from the page they expand on.
[
  ['/surgical/breast-augmentation/', expandedSurgicalAugmentation, 'Candidacy, planning and recovery in more detail'],
  ['/breast-implants/', expandedSurgicalSurface, 'Implant design, records and visibility in more detail'],
  ['/breast-implant-safety/', expandedSurgicalSafety, 'Implant risks, rupture and complications in more detail']
].forEach(([url, entries, heading]) => {
  const parent = byUrl.get(url);
  const related = parent.blocks.pop();
  parent.blocks.push(cards(entries, heading));
  parent.blocks.push(related);
});

// Batch-2 sub-pages declare their parent guide. Link them from that guide so
// every new route is reachable by browsing, not only from the sitemap.
const subpagesByParent = new Map();
expandedPages.filter((p) => p.group === 'subpages').forEach((p) => {
  if (!subpagesByParent.has(p.parent)) subpagesByParent.set(p.parent, []);
  subpagesByParent.get(p.parent).push([p.url, p.cardTitle]);
});
subpagesByParent.forEach((entries, url) => {
  const parent = byUrl.get(url);
  if (!parent) throw new Error('Missing sub-page parent: ' + url);
  const related = parent.blocks.pop();
  const guideCards = cards(entries, 'Explore this guide in detail',
    'Five focused pages on the questions people ask most about this procedure.');
  guideCards.eyebrow = 'In this guide';
  parent.blocks.push(guideCards);
  parent.blocks.push(related);
});

// Batch-3 non-surgical pages use parentUrl/parentTitle. Surface each set from
// its canonical parent guide so the routes are reachable without a sitemap.
const nonsurgicalSubpagesByParent = new Map();
nonsurgicalSubpages.forEach((p) => {
  if (!nonsurgicalSubpagesByParent.has(p.parentUrl)) nonsurgicalSubpagesByParent.set(p.parentUrl, []);
  nonsurgicalSubpagesByParent.get(p.parentUrl).push([p.url, p.cardTitle]);
});
nonsurgicalSubpagesByParent.forEach((entries, url) => {
  if (url === '/non-surgical/dermal-fillers/') return;
  const parent = byUrl.get(url);
  if (!parent) throw new Error('Missing non-surgical sub-page parent: ' + url);
  const related = parent.blocks.pop();
  const guideCards = cards(entries, 'Explore this guide in detail',
    'Five focused pages on the questions people ask most about this option.');
  guideCards.eyebrow = 'In this guide';
  parent.blocks.push(guideCards);
  parent.blocks.push(related);
});

const finalHome = clone(home);
const pathways = finalHome.blocks.find((b) => b.id === 'treatments');
Object.assign(pathways, { cols: 3, eyebrow: 'Three educational sections', heading: 'Find your starting point', lead: 'Explore the options, then compare the evidence and safety considerations.', items: sections.map((s, i) => ({ title: s.label, href: s.href, text: landings[i].seoDescription, media: i === 0 ? topicImage('surgicalOptions', { alt: 'Surgical Breast Enlargement' }) : i === 1 ? topicImage('nonSurgicalHero', { alt: 'Non-Surgical Breast Enlargement' }) : i === 2 ? topicImage('educationResearch', { alt: 'Education and Research' }) : undefined, slot: undefined })) });
// Replace duplicate article and publisher archives on the home page with the
// canonical shared-education links; detailed topic content stays on its page.
finalHome.blocks = finalHome.blocks.filter((b) => !['Education and insights', 'Research & sources'].includes(b.eyebrow));
const foundationCards = cards(education.slice(0, 4), 'A clear foundation for your decision');
foundationCards.items[0].media = topicImage('breastEducation', { alt: 'Understanding Breast Enlargement' });
foundationCards.items[1].media = topicImage('breastAnatomy', { alt: 'Breast Anatomy Explained' });
foundationCards.items[2].media = topicImage('compareOptions', { alt: 'Breast Enhancement Options Compared' });
foundationCards.items[3].media = topicImage('breastSafety', { alt: 'Breast Enlargement Safety' });
finalHome.blocks.push(foundationCards);
finalHome.blocks.push({
  type: 'locations',
  variant: 'preview',
  eyebrow: 'Global locations',
  heading: 'Our global locations',
  action: { label: 'All locations & contacts', href: '/locations/' },
  locations: site.contact.locations
});
const homeOrder = [
  (b) => b.type === 'hero',
  (b) => b.id === 'treatments',
  (b) => b.eyebrow === 'Our approach',
  (b) => b.eyebrow === 'Our principles',
  (b) => b.eyebrow === 'Treatments',
  (b) => b.eyebrow === 'How to use this website',
  (b) => b.heading === 'A clear foundation for your decision',
  (b) => b.type === 'locations',
  (b) => b.type === 'cta'
];
finalHome.blocks = homeOrder.flatMap((match) => finalHome.blocks.filter(match));
const quantumHealth = require('./quantum-health');

const escapeAboutText = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const aboutDoctorCards = quantumHealth.doctors.map((doctor) => {
  const initials = doctor.name.replace(/^Dr\.\s*/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const portrait = doctor.portrait
    ? `<img class="qh-portrait-image qh-doctor-card__image" src="${escapeAboutText(doctor.portrait.src)}" alt="${escapeAboutText(doctor.name)}" width="${doctor.portrait.width}" height="${doctor.portrait.height}" loading="lazy" decoding="async">`
    : `<div class="qh-portrait qh-portrait--initials qh-doctor-card__image" role="img" aria-label="Portrait not available for ${escapeAboutText(doctor.name)}"><span aria-hidden="true">${escapeAboutText(initials)}</span></div>`;
  return `<article class="qh-card qh-doctor-card">${portrait}<h3>${escapeAboutText(doctor.name)}</h3><div class="qh-actions"><a class="qh-btn" href="${escapeAboutText(doctor.profileUrl)}" aria-label="${escapeAboutText(`View ${doctor.name}'s profile`)}">View profile</a></div></article>`;
}).join('');
const aboutBody = `
  <section id="our-doctors" aria-labelledby="our-doctors-heading">
    <div class="qh-about-section-head"><div><p class="eyebrow">Educational directory</p><h2 id="our-doctors-heading">Our Doctors</h2></div></div>
     <p class="qh-about-note">This educational directory does not confirm current specialty, qualifications, affiliations, location or appointment availability. Check each profile and contact the team to confirm current information.</p>
     <div class="qh-grid">${aboutDoctorCards}</div>
  </section>
  <section id="leadership" class="qh-about-leadership" aria-labelledby="leadership-heading">
     <p class="eyebrow">Profile note</p>${quantumHealth.doctorPortraits.sunitha ? `<img class="qh-portrait-image" src="${escapeAboutText(quantumHealth.doctorPortraits.sunitha.src)}" alt="Dr. Sunitha Devaraj" width="${quantumHealth.doctorPortraits.sunitha.width}" height="${quantumHealth.doctorPortraits.sunitha.height}" loading="lazy" decoding="async">` : `<div class="qh-portrait qh-portrait--initials" role="img" aria-label="Portrait not available for Dr. Sunitha Devaraj"><span aria-hidden="true">SD</span></div>`}<div><h2 id="leadership-heading">Dr. Sunitha Devaraj</h2><p class="qh-about-note">This listing is retained as an informational profile only. A current role, credentials, professional affiliation and appointment availability have not been confirmed.</p><p class="qh-about-note">There is no separate public profile route for this listing.</p></div>
  </section>
  <section id="contact" class="qh-about-contact" aria-labelledby="about-contact-heading">
    <div><p class="eyebrow">Stay in touch</p><h2 id="about-contact-heading">Questions or corrections?</h2><p class="qh-about-note">Contact us about website content, sources, or accessibility.</p></div><a class="qh-btn" href="/contact/">Contact us</a>
  </section>`;
const about = {
  url: '/meet-doctors/',
  slug: 'meet-doctors',
  h1: 'Meet Doctors',
  seoTitle: 'Meet Doctors | Breast Enlargement Guide',
  seoDescription: 'Learn about this patient-education website on breast-enlargement options, evidence, limitations, and safety.',
  bannerEyebrow: 'Independent education',
  bannerLead: 'An evidence-aware guide to breast-enlargement options, limitations, and safety.',
  bannerImage: '/images/home/breast-health-education-workspace.png',
  bannerWidth: 1991,
  bannerHeight: 790,
  bannerAlt: 'Breast health education workspace: an open notebook, anatomical study materials and reference texts arranged on a quiet desk for patient education',
  showBanner: true,
  schema: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Meet Doctors', url: site.url + '/meet-doctors/' }],
  blocks: [{ type: 'prose', wide: true, html: '<div class="qh qh-about"><div class="qh-wrap">' + aboutBody + '</div></div>' }]
};
const doctorProfiles = quantumHealth.pages.filter((p) => p.url.startsWith('/doctors/'));
const blogCards = publishedBlogs.articles.map((a) => `<article class="blog-card" data-category="${a.category}" data-search="${(a.title+' '+a.category+' '+a.description+' '+a.keyword).toLowerCase()}"><a class="blog-card__image" href="/blogs/${a.slug}/" aria-label="${escapeAboutText('Read ' + a.title)}"><img src="${a.image}" alt="${escapeAboutText('Editorial illustration for the article ' + a.title)}" width="${a.imageWidth}" height="${a.imageHeight}" loading="lazy" decoding="async"></a><div><p class="eyebrow">${a.category}</p>${a.perspective ? '<p class="blog-card__disclosure"><strong>Fictional educational scenario — not a real patient testimonial.</strong></p>' : ''}<h2><a href="/blogs/${a.slug}/">${a.title}</a></h2><p>${a.description}</p><p class="blog-meta">${a.date} · ${a.readingMinutes} min read</p><a class="text-link" href="/blogs/${a.slug}/">Read article</a></div></article>`).join('');
const blogsIndex = { url: '/blogs/', slug: 'blogs', h1: 'Breast Enlargement Blogs', showBanner: false, seoTitle: 'Breast Enlargement Blogs | Quantum Health', seoDescription: 'Evidence-aware breast enlargement education and illustrative patient-perspective articles.', breadcrumb: [{ label: 'Blogs' }], schema: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Breast Enlargement Blogs', url: site.url + '/blogs/' }], blocks: [{ type: 'prose', wide: true, html: '' }] };
finalHome.schema[0].name = site.name;
// Keep the interactive listing semantic and theme-neutral. Styling is shared in
// components.css so this page cannot introduce a light-card colour scheme.
function blogIndexMarkup() {
  return `<div class="blog-hub">
    <p class="eyebrow">Patient education</p>
    <h1>Breast Enlargement Blogs</h1>
    <p class="lead">Clear, evidence-aware articles about options, safety, recovery and decision-making. Patient-perspective pieces are fictional educational scenarios, never testimonials.</p>
     <div class="blog-tools">
       <label for="blog-search">Search articles</label>
       <input id="blog-search" type="search" placeholder="Search by topic or keyword" autocomplete="off">
       <div class="blog-tabs" role="tablist" aria-label="Filter articles by category">
        <button type="button" role="tab" data-blog-filter="All Articles" aria-controls="blog-grid" aria-selected="true" tabindex="0">All Articles</button>
        <button type="button" role="tab" data-blog-filter="Breast Enlargement Education" aria-controls="blog-grid" aria-selected="false" tabindex="-1">Breast Enlargement Education</button>
        <button type="button" role="tab" data-blog-filter="Patient Perspectives" aria-controls="blog-grid" aria-selected="false" tabindex="-1">Patient Perspectives</button>
      </div>
    </div>
    <p id="blog-results" class="blog-meta" role="status" aria-live="polite">${publishedBlogs.articles.length} articles</p>
    <div class="blog-grid" id="blog-grid">${blogCards}</div>
    <p id="blog-empty" class="blog-empty" role="status" hidden>No articles match this category.</p>
  </div>`;
}
blogsIndex.blocks[0].html = blogIndexMarkup();
const clinicGalleryItems = [
    'ChatGPT Image Nov 30, 2026, 10_07_39 PM-1.png',
    'ChatGPT Image Nov 30, 2026, 10_07_41 PM-2.png',
    'ChatGPT Image Nov 30, 2026, 10_07_42 PM-3.png',
    'ChatGPT Image Nov 30, 2026, 10_07_43 PM-4.png',
    'ChatGPT Image Nov 30, 2026, 10_07_44 PM-5.png',
    'ChatGPT Image Nov 30, 2026, 10_07_46 PM-6.png',
    'ChatGPT Image Nov 30, 2026, 10_07_47 PM-7.png',
    'ChatGPT Image Nov 30, 2026, 10_07_48 PM-8.png',
    'ChatGPT Image Nov 30, 2026, 10_07_49 PM-9.png',
    'ChatGPT Image Nov 30, 2026, 10_07_51 PM-10.png'
  ];
const clinicGalleryLabels = [
  'Reception areas',
  'Entrance/facade',
  'Reception areas',
  'Reception areas',
  'Hallways',
  'Treatment room',
  'Exterior night',
  'Entrance/facade',
  'Consultation rooms',
  'Reception areas'
];
const clinicGalleryItemsWithLabels = clinicGalleryItems.map((name, index) => ({
    kind: 'image',
    category: 'Clinic Gallery',
    label: clinicGalleryLabels[index] || 'Clinic gallery',
    src: '/gallery/' + encodeURIComponent(name),
    title: clinicGalleryLabels[index] || 'Clinic gallery',
    alt: clinicGalleryLabels[index] || 'Clinic gallery',
    caption: clinicGalleryLabels[index] || 'Clinic gallery'
  }));
const clinicGalleryVideos = [
  ['01_exterior_day_to_twilight.mp4', 'Clinic exterior at dusk', 'A view of the clinic exterior as daylight changes to evening.'],
  ['02_entrance_and_reception.mp4', 'Clinic entrance and reception', 'A walk-through from the entrance into the reception area.'],
  ['03_reception_and_lounge.mp4', 'Reception and lounge', 'A view of the reception desk and adjoining lounge.'],
  ['04_corridor_and_office.mp4', 'Corridor and office', 'A view along a clinic corridor and into an office.'],
  ['05_interior_design.mp4', 'Clinic interior', 'A tour of selected interior design details and shared spaces.'],
  ['/assets/video/dr-vikas-singh-zee-business-times.mp4', 'Award-event coverage', 'Award-event coverage from the International Glory Awards, credited to Zee Business and Times Magazine. This is an awards appearance, not an interview.']
].map(([name, title, caption]) => ({
  kind: 'video',
  category: name.startsWith('/') ? 'Awards and Recognition' : 'Clinic Gallery',
  src: name.startsWith('/') ? name : '/gallery/' + encodeURIComponent(name),
  title,
  alt: title,
  caption
}));
const galleryPage = {
  url: '/gallery/', slug: 'gallery', h1: 'Quantum Health Gallery',
  seoTitle: 'Quantum Health Gallery',
  seoDescription: 'View Quantum Health clinic spaces and public gallery media, including images and videos of shared areas.',
  bannerEyebrow: 'Public gallery',
  bannerLead: 'A visual tour of clinic spaces and public media.',
  bannerImage: siteImages.nonSurgicalEnhancement.src,
  bannerWidth: siteImages.nonSurgicalEnhancement.width,
  bannerHeight: siteImages.nonSurgicalEnhancement.height,
  bannerAlt: siteImages.nonSurgicalEnhancement.alt,
  showBanner: true,
  blocks: [{ type: 'media-gallery', id: 'public-media', heading: 'Treatment before-and-after gallery', lead: 'Browse Quantum Health clinic media and the complete before-and-after treatment diagram collection. Use Surgical and Non-Surgical filters, then select any diagram for a full-size lightbox preview.', items: clinicGalleryItemsWithLabels.concat(clinicGalleryVideos, treatmentCases.filter((item) => item.galleryVisible)) }]
};
const allPages = [finalHome, ...landings, ...topicPages, blogsIndex, galleryPage, ...publishedBlogs.pages, about, clone(contact), clone(locationsPage), ...clone(legal), ...doctorProfiles];
const treatmentMediaRoutes = {
  'Breast Augmentation / Implants': '/surgical/breast-augmentation/',
  'Breast Filler Removal': '/surgical/breast-filler-removal/',
  'Breast Lift / Mastopexy': '/surgical/breast-lift/',
  'Breast Reduction': '/surgical/breast-reduction/',
  'Breast Revision / Asymmetry & Revision': '/surgical/breast-revision/',
  'Fat-Transfer Breast Augmentation': '/surgical/fat-transfer-breast-augmentation/',
  'Mastectomy & Reconstruction': '/surgical/mastectomy-chest-surgery/',
  'Biostimulators / CaHA / PCL': '/non-surgical/biostimulators/',
  'Breast Dermal Fillers': '/non-surgical/dermal-fillers/',
  'Evidence Review of Non-Surgical Methods': '/non-surgical/reading-the-evidence/',
  'Home Care & Skin-Quality Support': '/non-surgical/creams-pills-massage/',
  'Mono Threads': '/non-surgical/mono-threads/',
  'PDO Thread Procedures': '/non-surgical/breast-threads/',
  'PRP Rejuvenation': '/non-surgical/prp/',
  'Sculptra / PLLA Biostimulator': '/non-surgical/sculptra-plla/',
  'Stem-Cell Regenerative Therapy': '/non-surgical/regenerative-medicine/'
};
for (const [treatment, route] of Object.entries(treatmentMediaRoutes)) {
  const page = allPages.find((item) => item.url === route);
  if (!page) throw new Error('Missing non-surgical treatment route for media: ' + route);
  const items = treatmentCases.filter((item) => item.treatment === treatment);
  page.blocks.push({
    type: 'media-gallery',
    id: 'treatment-media-' + treatment.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    heading: treatment + ' treatment images',
    lead: 'Educational treatment images for this non-surgical topic.',
    items
  });
}
const finalSite = clone(site);
const menuLabel = (title) => title.split(':')[0];
// The main navigation promotes the clinician profile in the position formerly
// used by Education & Research. Education remains available from the homepage
// pathways, footer and in-content links, so its articles and URLs are retained.
const primarySections = sections.slice(0, 2);
finalSite.nav = [
  { label: 'Home', href: '/' },
  ...primarySections.map((s, i) => ({
    ...s,
    shortLabel: ['Surgical', 'Non-surgical'][i],
    children: [surgical, nonsurgical][i].map(([href, label]) => ({ href, label: menuLabel(label) }))
  })),
  {
    label: 'Dr. Vikas Singh',
    href: '/doctors/dr-vikas-singh/',
    shortLabel: 'Dr. Vikas',
    children: [
    ]
  },
  { label: 'Meet Doctors', href: '/meet-doctors/' },
  { label: 'Blogs', href: '/blogs/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Locations', href: '/locations/' },
  { label: 'Contact us', href: '/contact/' }
];
finalSite.footerExplore = [
  { label: 'Surgical Breast Enlargement', href: '/surgical-breast-enlargement/' },
  { label: 'Non-Surgical Breast Enlargement', href: '/non-surgical-breast-enlargement/' },
  { label: 'Education & Research', href: '/education-research/' },
  { label: 'Meet Doctors', href: '/meet-doctors/' },
  { label: 'Dr. Vikas Singh', href: '/doctors/dr-vikas-singh/' },
  { label: 'Blogs', href: '/blogs/' },
  { label: 'Gallery', href: '/gallery/' }
];
finalSite.footerPatient = [
  { label: 'Understanding breast enlargement', href: '/understanding-breast-enlargement/' },
  { label: 'Safety & candidacy', href: '/breast-enlargement-safety/' },
  { label: 'Research & sources', href: '/research/' },
  { label: 'References', href: '/references/' },
  { label: 'Glossary', href: '/glossary/' },
  { label: 'FAQs', href: '/faqs/' }
];
finalSite.footerContact = [
  { label: 'Contact & appointment enquiry', href: '/contact/' },
  { label: 'Our global locations', href: '/locations/' }
];
finalSite.medicalDisclaimerShort = '';

// Apply canonical replacements to every nested content field (including authored
// HTML). The registry is shared by redirects and the generator, avoiding drift.
const retired = require('./retired-routes');
redirects.push(...retired);
redirects.push(
  { from: '/about-us/', to: '/meet-doctors/' },
  { from: '/doctors/', to: '/doctors/dr-vikas-singh/' },
  { from: '/leadership/dr-sunitha-devaraj/', to: '/meet-doctors/#leadership' }
);
redirects.push(
  { from: '/wiki/breast-augmentation-scars/', to: '/surgical/breast-augmentation/#scars' },
  { from: '/wiki/non-surgical-breast-enlargement/', to: '/breast-enlargement-without-surgery/' }
);
const legacyLinks = {
  '/wiki/implant-placement/': '/breast-implants/',
  '/wiki/breast-implant-sizes/': '/breast-implants/',
  '/wiki/glossary/': '/glossary/',
  '/wiki/breast-augmentation-recovery/': '/surgical/breast-augmentation/',
  '/wiki/breast-augmentation-risks/': '/breast-implant-safety/',
  '/wiki/fat-transfer-breast-augmentation/': '/surgical/fat-transfer-breast-augmentation/',
  '/wiki/breast-implant-revision/': '/surgical/breast-revision/',
  '/wiki/breast-augmentation-surgery/': '/surgical/breast-augmentation/'
};
const map = new Map(redirects.map((r) => [r.from, r.to]));
Object.entries(legacyLinks).forEach(([from, to]) => map.set(from, to));
function canonical(url) {
  const [route, hash] = url.split('#');
  const target = map.get(route);
  if (!target) return url;
  const next = canonical(target);
  return next.includes('#') || !hash ? next : next + '#' + hash;
}
redirects.forEach((r) => { r.to = canonical(r.to); });
function rewrite(value) {
  if (typeof value === 'string') {
    if (value.startsWith('/') && !value.includes(' ')) return canonical(value);
    return value.replace(/(href=")[^"]+(?=")/g, (match) => 'href="' + canonical(match.slice(6)));
  }
  if (Array.isArray(value)) return value.map(rewrite);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v)]));
  return value;
}
// Deduplicate exact repeated blocks after canonical link rewriting, preserving
// distinct findings even when their topic is the same.
function dedupe(blocks) {
  const seen = new Set();
  return blocks.filter((b) => {
    if (b.blocks) b.blocks = dedupe(b.blocks);
    const key = JSON.stringify(b);
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });
}
const canonicalPages = rewrite(allPages);
canonicalPages.forEach((p) => { p.blocks = dedupe(p.blocks); });
module.exports = { allPages: canonicalPages, site: rewrite(finalSite), sections, surgical, nonsurgical, education, redirects };
