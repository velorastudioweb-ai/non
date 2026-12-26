'use strict';

/*
 * Explicit treatment-media registry. Keeping the public URL and treatment
 * mapping together prevents nested gallery assets from becoming anonymous
 * placeholders or losing their category in the public gallery feed.
 */
const treatmentCases = [
  ['Surgical', 'Breast Augmentation / Implants', 'breast_augmentation_implants_case1.png', 'Case 1'],
  ['Surgical', 'Breast Augmentation / Implants', 'breast_augmentation_implants_case2.png', 'Case 2'],
  ['Surgical', 'Breast Filler Removal', 'breast_filler_removal_case1.png', 'Case 1'],
  ['Surgical', 'Breast Filler Removal', 'breast_filler_removal_case2.png', 'Case 2'],
  ['Surgical', 'Breast Lift / Mastopexy', 'breast_lift_mastopexy_case1.png', 'Case 1'],
  ['Surgical', 'Breast Lift / Mastopexy', 'breast_lift_mastopexy_case2.png', 'Case 2'],
  ['Surgical', 'Breast Reduction', 'breast_reduction_case1.png', 'Case 1'],
  ['Surgical', 'Breast Reduction', 'breast_reduction_case2.png', 'Case 2'],
  ['Surgical', 'Breast Revision / Asymmetry & Revision', 'breast_revision_case1.png', 'Case 1'],
  ['Surgical', 'Breast Revision / Asymmetry & Revision', 'breast_revision_case2.png', 'Case 2'],
  ['Surgical', 'Fat-Transfer Breast Augmentation', 'fat_transfer_breast_augmentation_case1.png', 'Case 1'],
  ['Surgical', 'Fat-Transfer Breast Augmentation', 'fat_transfer_breast_augmentation_case2.png', 'Case 2'],
  ['Surgical', 'Mastectomy & Reconstruction', 'mastectomy_and_reconstruction_case1.png', 'Case 1'],
  ['Surgical', 'Mastectomy & Reconstruction', 'mastectomy_and_reconstruction_case2.png', 'Case 2'],
  ['Surgical', 'Breast Revision / Asymmetry & Revision', 'revision_surgery_asymmetry_correction_case1.png', 'Asymmetry correction case'],
  ['Surgical', 'Breast Revision / Asymmetry & Revision', 'surgical_revision_case2.png', 'Revision surgery case'],
  ['Non-Surgical', 'Biostimulators / CaHA / PCL', 'biostimulators_caha_pcl_case1.png', 'Case 1'],
  ['Non-Surgical', 'Biostimulators / CaHA / PCL', 'biostimulators_caha_pcl_case2.png', 'Case 2'],
  ['Non-Surgical', 'Breast Dermal Fillers', 'breast_dermal_fillers_case1.png', 'Case 1'],
  ['Non-Surgical', 'Breast Dermal Fillers', 'breast_dermal_fillers_case2.png', 'Case 2'],
  ['Non-Surgical', 'Evidence Review of Non-Surgical Methods', 'evidence_review_non_surgical_methods_case2.png', 'Evidence review case'],
  ['Non-Surgical', 'Home Care & Skin-Quality Support', 'home_care_skin_quality_support_case1.png', 'Skin-quality support case'],
  ['Non-Surgical', 'Mono Threads', 'mono_threads_case1.png', 'Case 1'],
  ['Non-Surgical', 'Mono Threads', 'mono_threads_case2.png', 'Case 2'],
  ['Non-Surgical', 'PDO Thread Procedures', 'pdo_thread_procedure_case1.png', 'Case 1'],
  ['Non-Surgical', 'PDO Thread Procedures', 'pdo_thread_procedure_case2.png', 'Case 2'],
  ['Non-Surgical', 'PRP Rejuvenation', 'prp_rejuvenation_case1.png', 'Case 1'],
  ['Non-Surgical', 'PRP Rejuvenation', 'prp_rejuvenation_case2.png', 'Case 2'],
  ['Non-Surgical', 'Sculptra / PLLA Biostimulator', 'sculptra_plla_biostimulator_case1.png', 'Case 1'],
  ['Non-Surgical', 'Sculptra / PLLA Biostimulator', 'sculptra_plla_biostimulator_case2.png', 'Case 2'],
  ['Non-Surgical', 'Stem-Cell Regenerative Therapy', 'stem_cell_regenerative_therapy_case1.png', 'Case 1'],
  ['Non-Surgical', 'Stem-Cell Regenerative Therapy', 'stem_cell_regenerative_therapy_case2.png', 'Case 2']
].map(([category, treatment, filename, caseLabel], index) => {
  const relativePath = category + '/' + filename;
  const src = '/gallery/' + relativePath.split('/').map(encodeURIComponent).join('/');
  return {
    id: 'treatment-case-' + String(index + 1).padStart(2, '0'),
    kind: 'image',
    src,
    thumbnail: src,
    category,
    treatment,
    title: treatment + ' — ' + caseLabel,
    alt: 'Before and after diagram for ' + treatment + ', ' + caseLabel,
    caption: treatment + ' · ' + caseLabel,
    description: 'Before and after treatment diagram supplied for educational gallery display.',
    publicApproved: true,
    published: true,
    visible: true,
     galleryVisible: category !== 'Non-Surgical',
    featured: false,
    order: index,
    source: 'public/gallery/' + relativePath,
    path: 'public/gallery/' + relativePath
  };
});

const treatmentByRelativePath = new Map(
  treatmentCases.map((item) => [item.source.replace(/^public\/gallery\//, ''), item])
);

module.exports = { treatmentCases, treatmentByRelativePath };
