'use strict';

/* Contact page + legal/policy pages.
   This website is a patient-education resource, not a clinic. The
   contact form therefore collects only what is needed to reply to a general
   question, and the legal pages are written for a website publisher rather
   than for a treating clinic. */

const { site } = require('./content');
const { organizationSchema, WHATSAPP, whatsappLink, WHATSAPP_MESSAGE, locations } = require('./locations');
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const mailIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/></svg>';
const whatsappIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.4 11.7a8.4 8.4 0 0 1-12.4 7.4L3.6 20.4l1.3-4.3a8.4 8.4 0 1 1 15.5-4.4Z"/><path d="M9 8.4h2l.8 2-1 .8a6 6 0 0 0 2.9 2.9l.8-1 2 .8v2a1 1 0 0 1-1 1 7.6 7.6 0 0 1-6.6-6.5 1 1 0 0 1 1-1Z"/></svg>';
const whatsappUrl = whatsappLink(WHATSAPP.number, WHATSAPP_MESSAGE);

function legalPage(o) {
  return {
    url: o.url, slug: o.slug, h1: o.h1,
    seoTitle: o.seoTitle, seoDescription: o.seoDescription,
    bannerEyebrow: 'Policy', bannerLead: o.lead,
    breadcrumb: [{ label: o.label }],
    noindex: true,
    schema: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: o.h1, url: site.url + o.url }],
    blocks: [
      { type: 'prose', html: o.html }
    ]
  };
}

const contact = {
  url: '/contact/', slug: 'contact',
  h1: 'Contact Us',
  seoTitle: 'Contact Us & Appointment Enquiries | Quantum Health',
  seoDescription: 'Contact Quantum Health about breast enlargement: Hong Kong head office, La Crown and Ritz in Bengaluru, Badr Al Samaa Medical Center in Dubai, click-to-call numbers and an appointment enquiry form.',
  bannerEyebrow: 'Contact & appointments',
  bannerLead: 'Reach the Quantum Health team in Hong Kong, Bengaluru or Dubai, or send an appointment enquiry. This is an enquiry service — no appointment is confirmed until the team replies.',
  bannerImage: '/images/home/maroon-medical-booking-service-scene.png',
  bannerWidth: 1991,
  bannerHeight: 790,
  bannerAlt: 'Maroon booking scene: a woman calling on her phone beside a consultant at a service desk with a laptop, WhatsApp handset and appointment calendar, framed by Hong Kong, Bengaluru and Dubai city views',
  breadcrumb: [{ label: 'Contact' }],
  schema: [
    { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Us', url: site.url + '/contact/' },
    organizationSchema(site.url)
  ],
  blocks: [
    {
      type: 'prose',
      wide: true,
      html:
        '<div class="contact-intro">' +
         '<p class="lead">Choose a location for directions and local telephone numbers, or send one appointment enquiry. The Quantum Health team will route your request to the appropriate contact.</p>' +
          '<div class="contact-intro__actions">' +
            '<a class="btn btn--primary" href="#appointment">Appointment enquiry ' + arrow + '</a>' +
            '<a class="btn btn--outline" href="mailto:' + site.contact.email + '">' + mailIcon + ' Email the team</a>' +
            '<a class="btn btn--outline" href="' + whatsappUrl + '" target="_blank" rel="noopener">' + whatsappIcon + ' WhatsApp enquiries</a>' +
          '</div>' +
          '<p class="contact-intro__note">Official email: <a href="mailto:' + site.contact.email + '">' + site.contact.email + '</a> · WhatsApp: <a href="' + whatsappUrl + '" target="_blank" rel="noopener">' + site.contact.whatsappDisplay + '</a></p>' +
        '</div>'
    },
    {
      type: 'appointment',
      id: 'appointment',
      eyebrow: 'Appointment enquiry',
      heading: 'Tell us how we can help',
      lead: 'Share your preferred country, branch, topic and timing. The team will review your enquiry and contact you to confirm what is available. Please do not book travel until you receive confirmation.',
      endpoint: site.contact.formEndpoint,
      points: [
         'Your enquiry is sent to the Quantum Health appointment team when the delivery service is available.',
        'The team will reply using the phone number or email address you provide.',
         'Preferred dates and times are optional requests, not confirmed appointments.',
        'Please do not include sensitive medical records, symptoms or images in this form.'
      ]
    },
  ]
};

const locationsPage = {
  url: '/locations/', slug: 'locations',
  h1: 'Our Global Locations',
  seoTitle: 'Our Global Locations | Quantum Health',
  seoDescription: 'Quantum Health global contact network: Hong Kong head office in Tuen Mun, Bengaluru branches at La Crown Jayanagar and Ritz, and Badr Al Samaa Medical Center in Bur Dubai, with telephone numbers and map links.',
  bannerEyebrow: 'Global locations',
  bannerImage: '/images/locations/neon-cityscape-with-golden-location-pins.png',
  bannerWidth: 1762,
  bannerHeight: 892,
  bannerAlt: 'Neon cityscape with golden location pins representing the Quantum Health global contact network',
  breadcrumb: [{ label: 'Locations' }],
  schema: [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Our Global Locations', url: site.url + '/locations/' },
    organizationSchema(site.url)
  ],
  blocks: [
    {
      type: 'locations',
      eyebrow: 'Where to reach us',
      heading: 'Our locations',
      lead: 'Hong Kong is the head office. Bengaluru has two branches: La Crown in Jayanagar and Ritz. Dubai consultations are held at Badr Al Samaa Medical Center in Mankhool, Bur Dubai.',
      locations: site.contact.locations
    },
    {
      type: 'notice',
      icon: 'pin',
      title: 'Before travelling',
      text: 'Please confirm your appointment and exact meeting point with the team before travelling. For Dubai, confirm the floor and suite at Badr Al Samaa Medical Center. Map and directions links open Google Maps in a new tab.'
    },
    {
      type: 'icon-grid',
      alt: true,
      eyebrow: 'Contact channels',
      heading: 'How the enquiry network works',
      cols: 3,
      items: [
        { icon: 'phone', title: 'Click to call', text: 'Every published number is a direct telephone link. International call charges depend on your provider.' },
        { icon: 'whatsapp', title: 'WhatsApp', text: 'WhatsApp enquiries are available on the confirmed numbers: +91 91487 17036, +91 76762 10310 and +91 74061 10611 in India, and +852 4460 8658 and +852 4464 4381 in Hong Kong. A WhatsApp icon appears beside every number that supports it.' },
        { icon: 'mail', title: 'Email and form', text: 'Use the appointment enquiry form or email ' + site.contact.email + '. The team will route your enquiry to the right location.' }
      ]
    },
    {
      type: 'cta',
      id: 'locations-enquiry',
      eyebrow: 'Ready to ask a question?',
      heading: 'Send one appointment enquiry',
      text: 'Tell the team your preferred country, branch and timing. You will receive a reply before any appointment is confirmed.',
      button: { label: 'Make an appointment enquiry', href: '/contact/#appointment' }
    }
  ]
};

const legal = [
  legalPage({
    url: '/privacy-policy/', slug: 'privacy-policy', label: 'Privacy policy',
    h1: 'Privacy Policy', seoTitle: 'Privacy Policy | Quantum Health',
    seoDescription: 'How the Quantum Health website handles personal information submitted through its contact form.',
    lead: 'How personal information submitted through this website is handled.',
    html:
      '<h2 class="h3">Who we are</h2><p>This website is published by Quantum Health as an educational resource about breast enlargement and as a route for appointment enquiries. This policy explains how the personal information collected through this website is handled.</p>' +
      '<h2 class="h3">Information we collect</h2><p>If you use the appointment enquiry form, we collect your name, email address, phone country code and number, preferred country and branch, treatment or consultation topic, preferred date and time window, any additional message, and your privacy consent. Please do not submit detailed medical information, symptoms, test results or images; the form is not designed to receive them and the team cannot act on them.</p>' +
       '<h2 class="h3">How we use it</h2><p>Your details are used to review and respond to your appointment enquiry, to check whether a preferred location and time are available, and to route the enquiry to the relevant Quantum Health contact. The contact-form endpoint validates the submission and attempts delivery through the configured service. If email delivery is unavailable or fails after secure storage succeeds, the response identifies that status and authorised Quantum Health administrators can review the stored enquiry. If neither storage nor email delivery succeeds, the site tells you that the enquiry was not sent. Information is not sold or used for advertising or marketing.</p>' +
       '<h2 class="h3">Who can access it</h2><p>Stored enquiries are intended for authorised Quantum Health administrators and the team members responsible for responding to appointment enquiries. The administration area requires an authenticated session; it is not a public enquiry-record directory. Email delivery, when configured, sends the submitted fields to the configured enquiry inbox. The storage and email services may have separate retention and access controls.</p>' +
       '<h2 class="h3">Retention and legal basis</h2><p>Enquiry records may remain in the business inbox and, where storage is configured, in the secure enquiry store for as long as needed to handle the enquiry, meet legal obligations or resolve a dispute. The current implementation does not set a clinic-approved deletion period; Quantum Health should approve and document retention schedules for inboxes, storage and backups. Where a privacy law requires a legal basis, processing is based on your request to receive a reply and the consent you provide by submitting the form. This general notice does not replace jurisdiction-specific legal advice.</p>' +
      '<h2 class="h3">Your choices</h2><p>You may ask for access to, correction of, or deletion of information you submitted by emailing <a href="mailto:' + site.contact.email + '">' + site.contact.email + '</a>. We may need enough information to identify the enquiry, and legal or technical limits can affect what can be deleted.</p>' +
      '<h2 class="h3">Cookies and analytics</h2><p>The published site does not intentionally set analytics, advertising or marketing cookies. Google Maps is not loaded until you choose to show a map; if you open a map or directions link, Google’s own terms and privacy policy apply. If analytics, advertising pixels or other embedded third-party media are added later, this policy and any required consent controls must be updated before they are activated.</p>'
  }),
  legalPage({
    url: '/cookie-policy/', slug: 'cookie-policy', label: 'Cookie policy',
    h1: 'Cookie Policy', seoTitle: 'Cookie Policy | Quantum Health',
    seoDescription: 'How the Quantum Health website uses cookies and similar technologies, and how consent is managed.',
    lead: 'How cookies and similar technologies are used, and how you can manage consent.',
    html:
      '<h2 class="h3">What cookies are</h2><p>Cookies are small files stored by your browser. This website is built to work without analytics, advertising or marketing cookies.</p>' +
      '<h2 class="h3">Current cookie use</h2><p>The published site does not intentionally set non-essential cookies and does not load analytics or advertising tags. For that reason, there is no cookie banner or consent preference to manage at present. Your browser or hosting provider may use strictly necessary technical mechanisms to deliver a secure connection; those are not used to profile visitors.</p>' +
      '<h2 class="h3">Future changes</h2><p>If non-essential analytics, advertising, social-media embeds or similar technologies are added, this policy will be updated and any required consent control will be implemented before those technologies are activated.</p>'
  }),
  legalPage({
    url: '/terms-of-use/', slug: 'terms-of-use', label: 'Terms of use',
    h1: 'Terms of Use', seoTitle: 'Terms of Use | Quantum Health',
    seoDescription: 'The terms governing use of the Quantum Health website and its educational content.',
    lead: 'The terms governing use of this website and its educational content.',
    html:
      '<h2 class="h3">Educational purpose</h2><p>Content on this website is provided for general educational purposes. It is not a substitute for professional medical advice, diagnosis or treatment.</p>' +
      '<h2 class="h3">No personalised advice</h2><p>Nothing on this website constitutes a personal recommendation for any specific individual. Treatment suitability, availability, risks and results vary and must be assessed in consultation with a qualified clinician.</p>' +
      '<h2 class="h3">External sources</h2><p>This website links to third-party sources so that readers can verify information. We do not control those sources and are not responsible for their content, availability, privacy practices or changes after linking.</p>' +
      '<h2 class="h3">Acceptable use</h2><p>You may use this website for personal, non-commercial educational purposes. Do not use it to seek emergency care, submit another person’s private health information, interfere with the site, or rely on it as a substitute for individual medical advice.</p>' +
      '<h2 class="h3">Changes and contact</h2><p>Information, links and these terms may change as evidence, regulation or the site changes. The publisher has not supplied a governing-law or registered-address statement, so this page does not make a jurisdictional claim. For a question about these terms or the website, email <a href="mailto:' + site.contact.email + '">' + site.contact.email + '</a>.</p>'
  }),
  legalPage({
    url: '/medical-disclaimer/', slug: 'medical-disclaimer', label: 'Medical disclaimer',
    h1: 'Medical Disclaimer', seoTitle: 'Medical Disclaimer | Quantum Health',
    seoDescription: 'The medical disclaimer for content published on the Quantum Health website.',
    lead: 'Important limitations on the medical information published on this website.',
    html:
      '<p>Website content is provided for general educational purposes and is not a substitute for professional medical advice. This website is not a clinic and does not provide treatment, consultations or diagnoses.</p>' +
      '<p>Treatment availability, suitability, risks and results vary. Reference to any product, brand, technique or regulatory position does not confirm its approval, availability or suitability in your jurisdiction. Regulatory and evidence positions change over time; always check the original source.</p>' +
      '<p>Always seek the advice of an appropriately qualified medical professional with any questions about a medical condition or treatment. If you notice a new breast lump or any urgent symptom, seek medical care promptly.</p>'
  })
];

module.exports = { contact, locationsPage, legal };
