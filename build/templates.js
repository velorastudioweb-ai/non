'use strict';
const { icons, figure, flourish, divider } = require('./icons');
const { IMAGES, keyFor, picture, pictureFor, pendingFrame, srcFor, bannerFor, esc } = require('./images');
const visualPlan = require('./visual-plan');
const assets = require('./assets');
const { imageInfo, responsiveMarkup } = require('./responsive-images');
const { appointmentTopics, preferredTimes, preferredCountries, branches, telHref } = require('./locations');
/* ---------- tiny helpers ---------- */
const raw = (s) => s; // trusted authored HTML fragments
/* The home hero uses two authored visual lines so its entrance can be animated
   without splitting words in the browser or changing its accessible heading. */
function heroTitle(title) {
  const source = String(title || '').trim();
  const emphasis = source.match(/^(.*?)(<em\b[\s\S]*?<\/em>)\s*$/i);
  if (emphasis) {
    return `<span class="hero__title-line"><span class="hero__title-text">${raw(emphasis[1].trim())}</span></span><span class="hero__title-line"><span class="hero__title-text">${raw(emphasis[2])}</span></span>`;
  }
  return `<span class="hero__title-line"><span class="hero__title-text">${raw(source)}</span></span>`;
}
/* Photograph for a content item — or a designed "not published" frame when the
   content must never be faked (consented cases, not-yet-recorded videos). */
function media(item, opts, cls) {
  const key = keyFor(item);
  if (!key) return pendingFrame(item, cls);
  return pictureFor(item, opts);
}
function icon(name) { return icons[name] || ''; }
/* ---------- HEAD ---------- */
function head(page, site) {
  const url = site.url + page.url;
  const og = page.og || site.defaultOg;
  const noindex = page.noindex ? '\n<meta name="robots" content="noindex, nofollow">' : '';
  const hero = page.url === '/' ? imageInfo('/images/banners/hero-banner.webp') : null;
  const types = new Set();
  const collect = blocks => blocks.forEach(b => { types.add(b.type); if (b.blocks) collect(b.blocks); });
  collect(page.blocks || []);
  const isBlog = page.url === '/blogs/' || page.url.startsWith('/blogs/');
  const isProfile = page.url === '/meet-doctors/' || page.url.startsWith('/doctors/');
  const componentStyles = ['form', 'gallery', ...(types.has('media-gallery') ? ['media-gallery'] : []), ...(page.url === '/research/' ? ['research'] : []), ...(isBlog ? ['blog'] : []), ...(isProfile ? ['profiles'] : [])]
    .filter(name => name === 'form' ? (types.has('form') || types.has('appointment')) : (['research', 'blog', 'profiles'].includes(name) || types.has(name)))
    .map(name => `<link rel="stylesheet" href="${assets.href(name + '.css')}">`).join('\n');
  const schema = (page.schema || []).map((s) =>
`<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ');
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.className += ' js'; document.documentElement.classList.add('page-ready');</script>
<title>${esc(page.seoTitle)}</title>
<meta name="description" content="${esc(page.seoDescription)}">${noindex}
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#35000D">
<meta property="og:type" content="${esc(page.ogType || 'website')}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.seoTitle)}">
<meta property="og:description" content="${esc(page.seoDescription)}">
<meta property="og:url" content="${url}">
  <meta property="og:image" content="${site.url}/images/banners/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Quantum Health — patient education">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.seoTitle)}">
<meta name="twitter:description" content="${esc(page.seoDescription)}">
<link rel="preload" as="font" type="font/woff2" href="${site.base}assets/fonts/montserrat-v31-normal-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="${site.base}assets/fonts/cormorant-garamond-v21-normal-latin.woff2" crossorigin>
${hero ? `<link rel="preload" as="image" href="${esc(hero.src)}" imagesrcset="${esc(hero.srcset)}" imagesizes="100vw" fetchpriority="high">` : ''}
${componentStyles}
<link rel="stylesheet" href="${assets.href('site.css')}">
  <script src="${assets.href('smooth-scroll.js')}" defer></script>
  <script src="${assets.href('motion.js')}" defer></script>
  ${types.has('media-gallery') ? `<script src="${assets.href('media-gallery.js')}" defer></script>` : ''}

${schema}
</head>`;
}
/* ---------- HEADER ---------- */
function navLink(item, activeUrl, currentUrl) {
  const active = activeUrl === item.href;
  const menuId = 'topics-' + item.href.replace(/[^a-z0-9]+/gi, '-');
  return `<li class="nav__item${item.children ? ' nav__item--has-menu' : ''}">
    <div class="nav__parent">
      <a class="nav__link" href="${item.href}"${active ? ' aria-current="page"' : ''}${item.shortLabel ? ` title="${esc(item.label)}"` : ''}>${esc(item.shortLabel || item.label)}</a>
      ${item.children ? `<button class="nav__dropdown-toggle" type="button" aria-expanded="false" aria-controls="${menuId}" aria-label="Browse ${esc(item.label)} topics"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>` : ''}
    </div>
    ${item.children ? `<div class="nav__menu" id="${menuId}"><p class="nav__menu-title">${esc(item.label)}</p><a class="nav__overview" href="${item.href}">Section overview</a><ul>${item.children.map((child) => `<li><a href="${child.href}"${currentUrl === child.href ? ' aria-current="page"' : ''}>${esc(child.label)}</a></li>`).join('')}</ul></div>` : ''}
  </li>`;
}
function header(page, site) {
  const links = site.nav.map((i) => navLink(i, page.sectionUrl || page.url, page.url)).join('\n        ');
  const mobileLinks = Array.from(new Map(site.nav.concat(site.navSecondary || []).map((i) => [i.href, i])).values()).map((i) => {
const active = (page.sectionUrl || page.url) === i.href;
return `<li class="mobile-nav__item"><a class="mobile-nav__link" href="${i.href}"${active ? ' aria-current="page"' : ''}>${esc(i.label)}</a>${i.children ? `<details class="mobile-nav__topics"${active ? ' open' : ''}><summary>Explore topics</summary><ul>${i.children.map((child) => `<li><a class="mobile-nav__topic-link" href="${child.href}"${page.url === child.href ? ' aria-current="page"' : ''}>${esc(child.label)}</a></li>`).join('')}</ul></details>` : ''}</li>`;
  }).join('\n        ');
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
<a class="brand" href="${site.base}">
<span class="brand__ico" aria-hidden="true"><img class="brand__logo" src="/images/home/quantum-health-logo-mark.webp" width="320" height="320" alt="" loading="eager" decoding="async"></span>
<span class="brand__text">
<span class="brand__name">${esc(site.name)}</span>
<span class="brand__tag">Patient education</span>
</span>
</a>
<nav class="nav" aria-label="Primary"><ul class="nav__list">
${links}
</ul></nav>
<div class="header-cta">
<a class="btn--header" href="${site.base}contact/#appointment">Request consultation <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
</div>
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">
<span class="nav-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>
<span>Menu</span>
</button>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav">
  <nav aria-label="Mobile">
<div class="mobile-nav__quick" aria-label="Quick contact">
<a href="${telHref(site.contact.phoneTel || site.contact.phone)}">${icon('phone')}<span>Call</span></a>
<a href="https://wa.me/${esc(site.contact.whatsapp)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
<a href="${site.base}locations/">${icon('pin')}<span>Locations</span></a>
</div>
<ul class="mobile-nav__list">
${mobileLinks}
</ul>
<div class="mobile-nav__cta">
<a class="btn btn--primary btn--block" href="${site.base}contact/#appointment">Appointment enquiry</a>
</div>
<p class="mobile-nav__meta">${esc(site.tagline)}</p>
  </nav>
</div>
<nav class="mobile-quickbar" aria-label="Quick contact">
<a href="${telHref(site.contact.phoneTel || site.contact.phone)}">${icon('phone')}<span>Call</span></a>
<a href="https://wa.me/${esc(site.contact.whatsapp)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
<a href="${site.base}locations/">${icon('pin')}<span>Locations</span></a>
<a href="${site.base}contact/#appointment">${icon('calendar')}<span>Enquire</span></a>
</nav>`;
}
/* ---------- FOOTER ---------- */
function footer(page, site) {
  const col = (title, items) => `<div class="footer-col"><h3>${esc(title)}</h3><ul>
${items.map((i) => `<li><a href="${i.href}"${/^https?:/.test(i.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(i.label)}</a></li>`).join('\n      ')}
</ul></div>`;
  const locationItems = (site.contact.locations || []).map((location) => `<li class="footer-location">
<a href="${site.base}locations/#${location.id}">${esc(location.shortName)}</a>
<span>${esc(location.role)}</span>
</li>`).join('\n      ');
  return `<footer class="site-footer">
  <div class="container">
<div class="footer-top">
<div class="footer-brand">
<a class="brand" href="${site.base}">
<span class="brand__ico" aria-hidden="true"><img class="brand__logo" src="/images/home/quantum-health-logo-mark.webp" width="320" height="320" alt="" loading="lazy" decoding="async"></span>
<span class="brand__text"><span class="brand__name">${esc(site.name)}</span><span class="brand__tag">Patient education</span></span>
</a>
<p>${esc(site.footerBlurb)}</p>
</div>
${col('Explore', site.footerExplore)}
${col('Patient resources', site.footerPatient)}
${col('Contact', site.footerContact)}
<div class="footer-col footer-col--locations">
<h3>Global locations</h3>
<ul class="footer-locations">
${locationItems}
</ul>
<a class="footer-locations__all" href="${site.base}locations/">All locations &amp; directions ${icon('arrow')}</a>
</div>
</div>
${site.medicalDisclaimerShort ? `<div class="footer-disclaimer">
${esc(site.medicalDisclaimerShort)}
</div>` : ''}
<div class="footer-bottom">
<p>&copy; <span data-year>2026</span> ${esc(site.name)}. All rights reserved.</p>
<div class="footer-legal">
${site.footerLegal.map((i) => `<a href="${i.href}">${esc(i.label)}</a>`).join('\n        ')}
</div>
</div>
  </div>
</footer>`;
}
/* ---------- PAGE BANNER ---------- */
function pageBanner(page, site) {
  const bannerKey = bannerFor(page);
  const bannerAlt = page.bannerAlt
    || (bannerKey && IMAGES[bannerKey] && IMAGES[bannerKey].alt)
    || `Educational illustration for ${page.h1}`;
  const bannerImage = page.bannerImage
    ? responsiveMarkup(`<img class="page-banner__image" src="${esc(page.bannerImage)}" alt="${esc(bannerAlt)}" width="${page.bannerWidth || 1536}" height="${page.bannerHeight || 1024}" loading="eager" fetchpriority="high">`, '100vw')
    : picture(bannerKey, {
        className: 'page-banner__image',
        sizes: '100vw',
        variant: 'banner',
        alt: bannerAlt,
        eager: true
      });
  const crumbs = [`<a href="${site.base}">Home</a>`]
.concat((page.breadcrumb || []).map((b) => b.href ? `<a href="${b.href}">${esc(b.label)}</a>` : esc(b.label)))
.join('<span aria-hidden="true">/</span>');
  return `<section class="page-banner petals">
  ${bannerImage ? `<div class="page-banner__art page-banner__art--motion">${bannerImage}</div>` : ''}
  <span class="page-banner__figure" aria-hidden="true">${figure}</span>
  <div class="container page-banner__inner">
${page.bannerEyebrow ? `<p class="eyebrow eyebrow--light">${esc(page.bannerEyebrow)}</p>` : ''}
<h1 class="page-banner__title">${esc(page.h1)}</h1>
${page.bannerLead ? `<p>${esc(page.bannerLead)}</p>` : ''}
<nav class="breadcrumbs" aria-label="Breadcrumb">${crumbs}</nav>
  </div>
</section>`;
}
/* ---------- BLOCK RENDERERS ---------- */
function renderProse(b) {
  const prose = `<div class="prose${b.wide ? ' prose--wide' : ''} reveal">${raw(b.html)}</div>`;
  return b.bleed ? prose : `<div class="container">${prose}</div>`;
}
function renderSplit(b) {
  const mediaHtml = b.slot
? media({ slot: b.slot, slotNote: b.slotNote, alt: b.imgAlt }, { sizes: '(max-width: 900px) 100vw, 46vw', variant: 'card' })
: responsiveMarkup(b.media || '', '(max-width: 767px) calc(100vw - 40px), (max-width: 1300px) 46vw, 580px');
  return `<div class="container">
  <div class="split ${b.reverse ? 'split--reverse' : ''}">
<div class="split__copy reveal reveal--left">
${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.body ? `<div class="prose" style="margin-top:var(--sp-3)">${raw(b.body)}</div>` : ''}
${b.link ? `<p style="margin-top:var(--sp-4)"><a class="link-arrow" href="${b.link.href}">${esc(b.link.label)} ${icon('arrow')}</a></p>` : ''}
</div>
<div class="split__media reveal reveal--image reveal--right" data-delay="1">
<div class="media-frame ${b.mediaRatio || 'ratio-4-3'}">${mediaHtml}</div>
${b.script ? `<p class="script">${esc(b.script)}</p><span class="ornament ornament--split" aria-hidden="true">${flourish}</span>` : ''}
</div>
  </div>
</div>`;
}
function renderCards(b) {
  const cols = b.cols || 3;
  const cardRatio = b.ratio || 'ratio-16-11';
  const sizes = '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, (max-width: 1300px) ' + Math.round(100 / cols) + 'vw, ' +
    Math.floor(1240 / cols) + 'px';
  const cards = b.items.map((it, i) => `<article class="card${it.href ? ' card--interactive' : ''} reveal reveal--card" data-delay="${(i % cols) + 1}">
${visualPlan.showCardImages(b) ? `<div class="card__media ${esc(it.ratio || cardRatio)}">${it.media ? responsiveMarkup(it.media, sizes) : media(it, { sizes, alt: it.imgAlt }, it.ratio || cardRatio)}</div>` : ''}
<div class="card__body">
${it.kicker ? `<p class="card__kicker">${esc(it.kicker)}</p>` : ''}
<h3 class="card__title">${esc(it.title)}</h3>
<p class="card__text">${esc(it.text)}</p>
</div>
${it.href ? `<div class="card__footer"><a class="link-arrow" href="${it.href}">Learn more<span class="sr-only"> about ${esc(it.title)}</span> ${icon('arrow')}</a></div>` : ''}
  </article>`).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow ${b.center ? 'eyebrow--center' : ''}">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="grid grid-${cols}" style="margin-top:var(--sp-5)">
${cards}
  </div>
</div>`;
}
function renderIconGrid(b) {
  const cols = b.cols || 4;
  const items = b.items.map((it, i) => `<div class="icon-card reveal reveal--card" data-delay="${(i % cols) + 1}">
<div class="icon-card__icon">${icon(it.icon)}</div>
<h3>${esc(it.title)}</h3>
<p>${esc(it.text)}</p>
  </div>`).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center !== false ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow ${b.center !== false ? 'eyebrow--center' : ''}">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="grid grid-${cols}" style="margin-top:var(--sp-5)">${items}</div>
</div>`;
}
function renderSteps(b) {
  const items = b.items.map((it, i) => `<div class="step reveal" data-delay="${(i % 3) + 1}">
<span class="step__num">${String(i + 1).padStart(2, '0')}</span>
<div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>
  </div>`).join('\n    ');
  return `<div class="container">
  <div class="split" style="align-items:start">
<div class="reveal reveal--left">
${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead" style="margin-top:var(--sp-3)">${esc(b.lead)}</p>` : ''}
<hr class="rule">
${b.slot || b.media ? `<div class="media-frame ratio-4-3">${b.media ? responsiveMarkup(b.media, '(max-width: 767px) calc(100vw - 40px), (max-width: 1300px) 46vw, 580px') : media(b, { sizes: '(max-width: 767px) calc(100vw - 40px), 46vw', alt: b.imgAlt }, 'ratio-4-3')}</div>` : ''}
</div>
<div class="steps reveal reveal--right" data-delay="1">${items}</div>
  </div>
</div>`;
}
function renderNotice(b) {
  return `<div class="container"><div class="notice ${b.blush ? 'notice--blush' : ''} reveal reveal--notice">
<span class="notice__icon" aria-hidden="true">${icon(b.icon || 'info')}</span>
<div><h3>${esc(b.title)}</h3><p>${raw(b.text)}</p></div>
  </div></div>`;
}
function renderTable(b) {
  const head = `<tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr>`;
  const rows = b.rows.map((r) => `<tr>${r.map((c) => `<td>${raw(c)}</td>`).join('')}</tr>`).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center !== false ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow ${b.center !== false ? 'eyebrow--center' : ''}">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="table-wrap reveal reveal--up" data-delay="1" style="margin-top:var(--sp-5)">
<table class="compare"><caption class="hp-field">${esc(b.heading)}</caption>
<thead>${head}</thead>
<tbody>${rows}</tbody>
</table>
  </div>
  ${b.note ? `<p class="lead" style="margin-top:var(--sp-3);font-size:var(--fs-sm)">${raw(b.note)}</p>` : ''}
</div>`;
}
function renderFaq(b) {
  const fid = b.id || 'faq';
  const items = b.items.map((it, i) => `<div class="faq__item reveal">
<h3 style="margin:0">
<button class="faq__q" type="button" id="faq-q-${fid}-${i}" aria-expanded="false" aria-controls="faq-a-${fid}-${i}">
<span>${esc(it.q)}</span><span class="faq__sign" aria-hidden="true"></span>
</button>
</h3>
<div class="faq__a" id="faq-a-${fid}-${i}" role="region" aria-labelledby="faq-q-${fid}-${i}">
<div class="faq__a-inner">${raw(it.a)}</div>
</div>
  </div>`).join('\n    ');
  return `<div class="container container-narrow">
  <div class="section-head section-head--center reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow eyebrow--center">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
  </div>
  <div class="faq" style="margin-top:var(--sp-5)">${items}</div>
</div>`;
}
function renderGallery(b) {
  const items = b.items.map((it, i) => {
    const key = keyFor(it);
    const ratio = it.ratio || 'ratio-4-5';
    if (!key) {
       return `<figure class="gallery-item gallery-item--pending reveal reveal--card" data-delay="${(i % 4) + 1}">
${pendingFrame(it, ratio)}
<figcaption class="gallery-item__cap">${esc(it.caption)}</figcaption>
  </figure>`;
    }
     return `<button class="gallery-item reveal reveal--card" data-delay="${(i % 4) + 1}" type="button" data-lightbox
 data-full="${it.full || srcFor(key)}" data-caption="${esc(it.caption)}" aria-label="${esc('Open image: ' + it.caption)}">
${picture(key, { sizes: '(max-width: 640px) 100vw, (max-width: 1300px) 25vw, 300px', alt: it.imgAlt })}
<span class="gallery-item__cap">${esc(it.caption)}</span>
  </button>`;
  }).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center !== false ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow ${b.center !== false ? 'eyebrow--center' : ''}">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="gallery-grid" style="margin-top:var(--sp-5)">${items}</div>
</div>`;
}
/* Full-width educational figure. Used for wide explanatory infographics that
   would be unreadable in a two-column split, so they get their own section. */
function renderFigure(b) {
  const sizes = '(max-width: 767px) calc(100vw - 40px), (max-width: 1240px) 92vw, 1100px';
  const img = b.art
    ? picture(b.art, { variant: 'card', sizes, alt: b.imgAlt })
    : b.src
      ? `<img src="${esc(b.src)}" alt="${esc(b.alt || '')}" width="${b.width || 1536}" height="${b.height || 1024}" loading="lazy" decoding="async">`
      : '';
  return `<div class="container">
  <div class="section-head section-head--center reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow eyebrow--center">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <figure class="figure-feature reveal reveal--image" data-delay="1" style="margin-top:var(--sp-5)">
<div class="figure-feature__media">${responsiveMarkup(img, sizes)}</div>
${(b.caption || b.note || b.src) ? `<figcaption>${b.caption ? `<span class="figure-feature__caption">${esc(b.caption)}</span>` : ''}${b.note ? `<span class="figure-feature__note">${esc(b.note)}</span>` : ''}${b.src ? `<a class="figure-feature__link" href="${esc(b.src)}" target="_blank" rel="noopener">View full-size image</a>` : ''}</figcaption>` : ''}
  </figure>
</div>`;
}
function renderStaticMediaGalleryItems(items) {
  return (Array.isArray(items) ? items : []).map((it, i) => `<article class="media-gallery__card${i === 0 ? ' is-featured' : ''}">
${it.kind === 'video'
  ? `<div class="media-gallery__video"><span class="media-gallery__play" aria-hidden="true">▶</span><video controls preload="metadata" src="${esc(it.src)}" aria-label="${esc('Play video: ' + (it.title || 'gallery video'))}" title="${esc(it.title || 'Gallery video')}" aria-describedby="media-caption-${i}"></video><p class="media-gallery__video-error" role="alert" hidden>Video could not be loaded. <button type="button" data-video-retry>Retry</button></p></div>`
  : `<button type="button" data-gallery-open="${i}" aria-label="${esc('Open ' + (it.title || 'gallery image'))}"><img loading="lazy" decoding="async" src="${esc(it.src)}" data-full="${esc(it.src)}" alt="${esc(it.alt || it.title || '')}"></button>`}
<div class="media-gallery__caption" id="media-caption-${i}"><strong>${esc(it.title || 'Quantum Health clinic')}</strong>${it.caption && it.caption !== it.title ? `<span>${esc(it.caption)}</span>` : ''}</div>
</article>`).join('');
}
function renderCta(b) {
  return `<div class="container">
  <span class="ornament ornament--cta" aria-hidden="true">${divider}</span>
  <div class="cta-band__inner reveal reveal--up">
<div>
${b.eyebrow ? `<p class="eyebrow eyebrow--light">${esc(b.eyebrow)}</p>` : ''}
<h2>${raw(b.heading)}</h2>
${b.text ? `<p>${esc(b.text)}</p>` : ''}
</div>
<div><a class="btn btn--primary" href="${b.button.href}">${esc(b.button.label)} ${icon('arrow')}</a></div>
  </div>
</div>`;
}
function renderForm(b, site) {
  const interests = (b.interests || []).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('\n          ');
  const contacts = (b.contactMethods || ['Phone', 'Email']).map((m, i) => `<label><input type="radio" name="contact_method" value="${esc(m)}"${i === 0 ? ' checked' : ''}> ${esc(m)}</label>`).join('\n        ');
  const countryCodes = [
    ['+91', 'India (+91)'], ['+852', 'Hong Kong (+852)'], ['+971', 'United Arab Emirates (+971)'],
    ['+1', 'United States / Canada (+1)'], ['+44', 'United Kingdom (+44)'],
    ['+61', 'Australia (+61)'], ['+65', 'Singapore (+65)'], ['+64', 'New Zealand (+64)'],
    ['+27', 'South Africa (+27)'], ['+353', 'Ireland (+353)'], ['+49', 'Germany (+49)'],
    ['+33', 'France (+33)'], ['+31', 'Netherlands (+31)'], ['+39', 'Italy (+39)'],
    ['+34', 'Spain (+34)'], ['+41', 'Switzerland (+41)'], ['+43', 'Austria (+43)'],
    ['+32', 'Belgium (+32)'], ['+45', 'Denmark (+45)'], ['+46', 'Sweden (+46)'],
    ['+47', 'Norway (+47)'], ['+358', 'Finland (+358)'], ['+48', 'Poland (+48)'],
    ['+966', 'Saudi Arabia (+966)'], ['+974', 'Qatar (+974)'], ['+973', 'Bahrain (+973)'],
    ['+968', 'Oman (+968)'], ['+965', 'Kuwait (+965)'], ['+962', 'Jordan (+962)'],
    ['+961', 'Lebanon (+961)'], ['+20', 'Egypt (+20)'], ['+254', 'Kenya (+254)'],
    ['+234', 'Nigeria (+234)'], ['+880', 'Bangladesh (+880)'], ['+92', 'Pakistan (+92)'],
    ['+94', 'Sri Lanka (+94)'], ['+977', 'Nepal (+977)'], ['+960', 'Maldives (+960)'],
    ['+66', 'Thailand (+66)'], ['+62', 'Indonesia (+62)'], ['+60', 'Malaysia (+60)'],
    ['+63', 'Philippines (+63)'], ['+84', 'Vietnam (+84)'], ['+86', 'China (+86)'],
    ['+81', 'Japan (+81)'], ['+82', 'South Korea (+82)'], ['+90', 'Turkey (+90)'],
    ['+7', 'Russia / Kazakhstan (+7)'], ['+380', 'Ukraine (+380)'], ['+972', 'Israel (+972)']
  ].map(([code, label]) => `<option value="${esc(code)}"${code === '+91' ? ' selected' : ''}>${esc(label)}</option>`).join('\n          ');
  const sidebar = b.points ? `<ul class="stack">${b.points.map((p) => `<li style="display:flex;gap:.7rem;align-items:flex-start"><span style="color:var(--accent-ink);flex:none">${icon('check')}</span><span>${esc(p)}</span></li>`).join('')}</ul>` : '';
  return `<div class="container">
  <div class="split" style="align-items:start">
<div class="reveal">
${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead" style="margin-top:var(--sp-3)">${esc(b.lead)}</p>` : ''}
<hr class="rule">
${sidebar}
${b.slot ? `<div class="media-frame ratio-4-3" style="margin-top:var(--sp-4)">${media(b, { sizes: '(max-width: 900px) 100vw, 46vw', alt: b.imgAlt }, 'ratio-4-3')}</div>` : ''}
</div>
<div class="reveal" data-delay="1">
<form class="form" data-consult-form data-endpoint="${esc(b.endpoint || '')}" novalidate>
<div class="form-row">
<div class="field">
<label for="cf-name">Full name <span class="req" aria-hidden="true">*</span></label>
<input id="cf-name" name="name" type="text" autocomplete="name" required aria-describedby="cf-name-err">
<span class="field__error" id="cf-name-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-email">Email address <span class="req" aria-hidden="true">*</span></label>
<input id="cf-email" name="email" type="email" autocomplete="email" required aria-describedby="cf-email-err">
<span class="field__error" id="cf-email-err" role="alert"></span>
</div>
</div>
<div class="form-row">
<div class="field">
<label for="cf-country-code">Country code <span class="req" aria-hidden="true">*</span></label>
<select id="cf-country-code" name="country_code" autocomplete="tel-country-code" required aria-describedby="cf-country-code-err">
${countryCodes}
</select>
<span class="field__error" id="cf-country-code-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-phone">Mobile number <span class="req" aria-hidden="true">*</span></label>
<input id="cf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" required placeholder="Enter number without country code" aria-describedby="cf-phone-hint cf-phone-err">
<span class="field__hint" id="cf-phone-hint">Required for this form. Choose Phone above if you want a call about your enquiry.</span>
<span class="field__error" id="cf-phone-err" role="alert"></span>
</div>
</div>
<div class="form-row">
<div class="field">
<label for="cf-interest">Area of interest <span class="req" aria-hidden="true">*</span></label>
<select id="cf-interest" name="interest" required aria-describedby="cf-interest-err">
<option value="">Please choose…</option>
${interests}
</select>
<span class="field__error" id="cf-interest-err" role="alert"></span>
</div>
</div>
<div class="field">
<label id="cf-contact-label">Preferred contact method</label>
<div class="radio-group" role="radiogroup" aria-labelledby="cf-contact-label">
${contacts}
</div>
</div>
<div class="field">
<label for="cf-message">Anything you would like us to know? <span class="field__hint">(optional — please do not include sensitive medical details)</span></label>
<textarea id="cf-message" name="message"></textarea>
</div>
<div class="hp-field" aria-hidden="true">
<label for="cf-company">Company website</label>
<input id="cf-company" name="company_website" type="text" tabindex="-1" autocomplete="off">
</div>
<div class="checkbox">
<input id="cf-consent" name="consent" type="checkbox" required aria-describedby="cf-consent-err">
<label for="cf-consent">I agree to be contacted about this enquiry using my selected contact method and I have read the <a href="${site.base}privacy-policy/" style="text-decoration:underline">privacy notice</a>. <span class="req" aria-hidden="true">*</span>
<span class="field__error" id="cf-consent-err" role="alert"></span>
</label>
</div>
<div class="form__submit">
<button class="btn btn--primary" type="submit">${esc(b.submitLabel || 'Prepare enquiry')} ${icon('arrow')}</button>
<span class="field__hint">Your information is handled confidentially.</span>
</div>
<div class="form__status" data-status role="status" aria-live="polite"></div>
</form>
</div>
  </div>
</div>`;
}
function renderLocations(b, site) {
  const preview = b.variant === 'preview';
  const action = b.action
    ? `<p class="locations__action"><a class="btn btn--outline" href="${b.action.href}">${esc(b.action.label)} ${icon('arrow')}</a></p>`
    : '';
  const cards = (b.locations || []).map((location, i) => {
    const phones = (preview ? location.phones.slice(0, 1) : location.phones)
      .map((phone) => `<li><a href="${telHref(phone.tel)}">${esc(phone.display)}</a>${phone.whatsappUrl && !preview ? `<a class="location-card__wa" href="${esc(phone.whatsappUrl)}" target="_blank" rel="noopener" aria-label="WhatsApp enquiry on ${esc(phone.display)}" title="WhatsApp: ${esc(phone.display)}">${icon('whatsapp')}<span class="sr-only">WhatsApp</span></a>` : ''}</li>`).join('\n          ');
    const whatsapp = location.whatsappUrl
      ? `<li><a class="location-card__whatsapp" href="${esc(location.whatsappUrl)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp enquiry</a></li>`
      : '';
    const address = location.address
      ? `<address class="location-card__address">${location.addressLines.map((line) => `<span>${esc(line)}</span>`).join('')}</address>`
      : '<p class="location-card__address location-card__address--note">Telephone contact only. No street address or walk-in office has been supplied.</p>';
    const mapLinks = location.mapUrl && !preview
      ? `<div class="location-card__maps">${location.embedUrl ? `<a class="map-lazy__btn" href="${esc(location.mapUrl)}" target="_blank" rel="noopener" data-map-load="${esc(location.embedUrl)}" data-map-label="${esc('Google map of ' + location.name)}" aria-label="${esc('Show map of ' + location.name)}">${icon('pin')} Show map<span>Google Maps loads only when requested</span></a>` : ''}<a href="${esc(location.mapUrl)}" target="_blank" rel="noopener" aria-label="${esc('Open ' + location.name + ' in Google Maps')}">Open in Google Maps</a><a href="${esc(location.directionsUrl)}" target="_blank" rel="noopener" aria-label="${esc('Get directions to ' + location.name)}">Directions</a></div>`
      : '';
    return `<article class="location-card${location.kind === 'contact' ? ' location-card--contact' : ''} reveal reveal--card" id="${esc(location.id)}" data-delay="${(i % 2) + 1}">
<header class="location-card__head">
<p class="location-card__role">${esc(location.role)}</p>
<h3>${esc(location.name)}</h3>
</header>
${address}
<ul class="location-card__phones">
${phones}
${preview ? '' : whatsapp}
</ul>
${preview ? '' : `<p class="location-card__email"><a href="mailto:${esc((site.contact && site.contact.email) || '')}">${icon('mail')} Email the team</a></p>`}
${mapLinks}
<p class="location-card__note">${esc(location.note)}</p>
${preview ? `<a class="link-arrow location-card__link" href="/locations/#${esc(location.id)}">View location ${icon('arrow')}</a>` : `<div class="location-card__actions"><a class="btn btn--primary" href="/contact/?branch=${esc(location.id)}#appointment" aria-label="Make an appointment enquiry for ${esc(location.name)}">Appointment enquiry</a></div>`}
    </article>`;
  }).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow ${b.center ? 'eyebrow--center' : ''}">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="location-grid${preview ? ' location-grid--preview' : ''}" style="margin-top:var(--sp-5)">
${cards}
  </div>
  ${action}
</div>`;
}

/*
 * Dubai and Bengaluru consultation panels.
 *
 * The supplied artwork carries its own neon frame, title rule and pill-shaped
 * button, so the overlay is positioned in percentages of that artwork and sized
 * with container queries. That keeps the published address and the enquiry
 * control aligned with the baked-in furniture at every width instead of
 * drifting off it.
 */
function renderCityPanels(b) {
  const panels = (b.panels || []).map((panel, i) => {
    const image = panel.image;
    const phones = (panel.phones || [])
      .map((phone) => `<a href="${telHref(phone.tel)}">${esc(phone.display)}</a>${phone.whatsappUrl ? `<a class="city-panel__wa" href="${esc(phone.whatsappUrl)}" target="_blank" rel="noopener" aria-label="WhatsApp enquiry on ${esc(phone.display)}">${icon('whatsapp')}</a>` : ''}`).join(' ');
    return `<article class="city-panel reveal reveal--card" data-delay="${(i % 2) + 1}">
  <div class="city-panel__frame" style="--city-panel-ratio:${(image.width / image.height).toFixed(4)}">
    <div class="city-panel__media">
      <img class="city-panel__art" src="${esc(image.src)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">
      <a class="city-panel__cta" href="${esc(panel.href)}"><span>${esc(panel.cta)}</span>${icon('arrow')}</a>
    </div>
    <div class="city-panel__head">
      <p class="city-panel__country">${esc(panel.country)}</p>
      <h3 class="city-panel__city">${esc(panel.city)}</h3>
    </div>
    <div class="city-panel__body">
      <p class="city-panel__address">${esc(panel.address)}</p>
      ${phones ? `<p class="city-panel__phones">${phones}</p>` : ''}
    </div>
  </div>
</article>`;
  }).join('\n    ');
  return `<div class="container">
  <div class="section-head ${b.center ? 'section-head--center' : ''} reveal reveal--heading">
${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
  </div>
  <div class="city-panels">
    ${panels}
  </div>
</div>`;
}

function renderAppointment(b, site) {
  const topics = (b.topics || appointmentTopics).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('\n          ');
  const countries = preferredCountries.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('\n          ');
  const times = preferredTimes.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('\n          ');
  const branchOptions = branches.map((o) => `<option value="${esc(o.value)}" data-country="${esc(o.country)}">${esc(o.label)}</option>`).join('\n          ');
  const countryCodes = [
    ['+91', 'India (+91)'], ['+852', 'Hong Kong (+852)'], ['+971', 'United Arab Emirates (+971)'],
    ['+1', 'United States / Canada (+1)'], ['+44', 'United Kingdom (+44)'],
    ['+61', 'Australia (+61)'], ['+65', 'Singapore (+65)'], ['+64', 'New Zealand (+64)'],
    ['+27', 'South Africa (+27)'], ['+353', 'Ireland (+353)'], ['+49', 'Germany (+49)'],
    ['+33', 'France (+33)'], ['+31', 'Netherlands (+31)'], ['+39', 'Italy (+39)'],
    ['+34', 'Spain (+34)'], ['+41', 'Switzerland (+41)'], ['+43', 'Austria (+43)'],
    ['+32', 'Belgium (+32)'], ['+45', 'Denmark (+45)'], ['+46', 'Sweden (+46)'],
    ['+47', 'Norway (+47)'], ['+358', 'Finland (+358)'], ['+48', 'Poland (+48)'],
    ['+966', 'Saudi Arabia (+966)'], ['+974', 'Qatar (+974)'], ['+973', 'Bahrain (+973)'],
    ['+968', 'Oman (+968)'], ['+965', 'Kuwait (+965)'], ['+962', 'Jordan (+962)'],
    ['+961', 'Lebanon (+961)'], ['+20', 'Egypt (+20)'], ['+254', 'Kenya (+254)'],
    ['+234', 'Nigeria (+234)'], ['+880', 'Bangladesh (+880)'], ['+92', 'Pakistan (+92)'],
    ['+94', 'Sri Lanka (+94)'], ['+977', 'Nepal (+977)'], ['+960', 'Maldives (+960)'],
    ['+66', 'Thailand (+66)'], ['+62', 'Indonesia (+62)'], ['+60', 'Malaysia (+60)'],
    ['+63', 'Philippines (+63)'], ['+84', 'Vietnam (+84)'], ['+86', 'China (+86)'],
    ['+81', 'Japan (+81)'], ['+82', 'South Korea (+82)'], ['+90', 'Turkey (+90)'],
    ['+7', 'Russia / Kazakhstan (+7)'], ['+380', 'Ukraine (+380)'], ['+972', 'Israel (+972)']
  ].map(([code, label]) => `<option value="${esc(code)}"${code === '+91' ? ' selected' : ''}>${esc(label)}</option>`).join('\n          ');
  const points = (b.points || []).map((p) => `<li>${icon('check')}<span>${esc(p)}</span></li>`).join('');
  return `<div class="container">
  <div class="appointment">
<div class="appointment__aside reveal reveal--left">
${b.eyebrow ? `<p class="eyebrow">${esc(b.eyebrow)}</p>` : ''}
<h2 class="h2">${raw(b.heading)}</h2>
${b.lead ? `<p class="lead">${esc(b.lead)}</p>` : ''}
<hr class="rule">
<ul class="appointment__points">${points}</ul>
<div class="appointment__note">
<p><strong>This is an enquiry, not a confirmed appointment.</strong> The team will review your preferred location, date and time and contact you to confirm what is available. Please do not book travel until you have confirmation.</p>
<p>For urgent symptoms — including fever, spreading redness, a new lump or chest pain — contact a clinician or emergency service immediately rather than using this form.</p>
</div>
</div>
<div class="appointment__form reveal reveal--right" data-delay="1">
<form class="form form--appointment" data-consult-form data-endpoint="${esc(b.endpoint || site.contact.formEndpoint)}" data-fallback-email="${esc(site.contact.email)}" novalidate>
<div class="form-row">
<div class="field">
<label for="cf-name">Patient name <span class="req" aria-hidden="true">*</span></label>
<input id="cf-name" name="name" type="text" autocomplete="name" required aria-describedby="cf-name-err">
<span class="field__error" id="cf-name-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-email">Email address <span class="req" aria-hidden="true">*</span></label>
<input id="cf-email" name="email" type="email" autocomplete="email" required aria-describedby="cf-email-err">
<span class="field__error" id="cf-email-err" role="alert"></span>
</div>
</div>
<div class="form-row">
<div class="field">
<label for="cf-country-code">Phone country code <span class="req" aria-hidden="true">*</span></label>
<select id="cf-country-code" name="country_code" autocomplete="tel-country-code" required aria-describedby="cf-country-code-err">
${countryCodes}
</select>
<span class="field__error" id="cf-country-code-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-phone">Phone number <span class="req" aria-hidden="true">*</span></label>
<input id="cf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" required placeholder="Number without country code" aria-describedby="cf-phone-hint cf-phone-err">
<span class="field__hint" id="cf-phone-hint">Include the number the team should call or message about this enquiry.</span>
<span class="field__error" id="cf-phone-err" role="alert"></span>
</div>
</div>
<div class="form-row">
<div class="field">
<label for="cf-preferred-country">Preferred country <span class="req" aria-hidden="true">*</span></label>
<select id="cf-preferred-country" name="preferred_country" required aria-describedby="cf-preferred-country-err">
<option value="">Please choose…</option>
${countries}
</select>
<span class="field__error" id="cf-preferred-country-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-preferred-branch">Preferred branch <span class="req" aria-hidden="true">*</span></label>
<select id="cf-preferred-branch" name="preferred_branch" required aria-describedby="cf-preferred-branch-err">
<option value="">Please choose…</option>
${branchOptions}
</select>
<span class="field__error" id="cf-preferred-branch-err" role="alert"></span>
</div>
</div>
<div class="field">
<label for="cf-topic">Treatment or consultation topic <span class="req" aria-hidden="true">*</span></label>
<select id="cf-topic" name="topic" required aria-describedby="cf-topic-err">
<option value="">Please choose…</option>
${topics}
</select>
<span class="field__error" id="cf-topic-err" role="alert"></span>
</div>
<div class="form-row">
<div class="field">
<label for="cf-date">Preferred date <span class="field__hint">(optional request)</span></label>
<input id="cf-date" name="preferred_date" type="date" aria-describedby="cf-date-hint cf-date-err">
<span class="field__hint" id="cf-date-hint">If useful, choose a date from today onwards. The team must confirm availability.</span>
<span class="field__error" id="cf-date-err" role="alert"></span>
</div>
<div class="field">
<label for="cf-time">Preferred time <span class="field__hint">(optional request)</span></label>
<select id="cf-time" name="preferred_time" aria-describedby="cf-time-hint cf-time-err">
<option value="">Please choose…</option>
${times}
</select>
<span class="field__hint" id="cf-time-hint">If useful, choose a preferred time. The team must confirm the location and time.</span>
<span class="field__error" id="cf-time-err" role="alert"></span>
</div>
</div>
<div class="field">
<label for="cf-message">Additional message <span class="field__hint">(optional — please do not include sensitive medical details)</span></label>
<textarea id="cf-message" name="message" rows="4" aria-describedby="cf-message-hint"></textarea>
<span class="field__hint" id="cf-message-hint">Tell us anything that would help the team route your enquiry, such as a preferred language or a question about the information on this website.</span>
</div>
<div class="hp-field" aria-hidden="true">
<label for="cf-company">Company website</label>
<input id="cf-company" name="company_website" type="text" tabindex="-1" autocomplete="off">
</div>
<div class="checkbox">
<input id="cf-consent" name="consent" type="checkbox" required aria-describedby="cf-consent-err">
<label for="cf-consent">I consent to Quantum Health using the details above to respond to this appointment enquiry and I have read the <a href="${site.base}privacy-policy/" style="text-decoration:underline">privacy notice</a>. <span class="req" aria-hidden="true">*</span>
<span class="field__error" id="cf-consent-err" role="alert"></span>
</label>
</div>
<div class="form__submit">
<button class="btn btn--primary" type="submit">${esc(b.submitLabel || 'Send appointment enquiry')} ${icon('arrow')}</button>
<span class="field__hint">Do not include medical records, symptoms or images. No appointment is confirmed until the team replies.</span>
</div>
<div class="form__status" data-status role="status" aria-live="polite"></div>
</form>
</div>
  </div>
</div>`;
}
function renderFeatureStrip(items) {
  const chips = items.map((it) => `<div class="feature-chip">
<span class="feature-chip__icon" aria-hidden="true">${icon(it.icon)}</span>
<span class="feature-chip__label">${esc(it.label)}</span>
  </div>`).join('\n    ');
  return `<div class="feature-strip"><div class="container feature-strip__inner">${chips}</div></div>`;
}
/* ---------- HERO ---------- */
function renderHero(b, site) {
  const actions = (b.actions || []).map((a) => {
    const cls = a.style === 'outline' ? 'btn--outline'
      : a.style === 'ghost' ? 'btn--ghost'
      : 'btn--primary';
    return `<a class="btn ${cls}" href="${a.href}">${esc(a.label)}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>`;
  }).join('\n          ');
  const bgBlock = `<div class="hero__bg" aria-hidden="true" style="position:absolute;inset:0;z-index:0;width:100%;height:100%;overflow:hidden">${responsiveMarkup('<img class="hero__image" src="/images/banners/hero-banner.webp" alt="" width="1599" height="893" loading="eager" fetchpriority="high" decoding="async" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center">', '100vw')}</div>`;
  const strip = b.featureStrip ? renderFeatureStrip(b.featureStrip) : '';
  return `<section class="hero petals" style="position:relative;min-height:80vh;min-height:80dvh;overflow:hidden;isolation:isolate">
  <span class="hero__rose hero__rose--tl" aria-hidden="true"></span>
  <span class="hero__rose hero__rose--bl" aria-hidden="true"></span>
  <span class="hero__rose hero__rose--tr" aria-hidden="true"></span>
  ${bgBlock}
  <div class="hero__inner">
    <div class="hero__body">
      <div class="hero__copy">
        ${b.eyebrow ? `<p class="eyebrow hero__eyebrow">${esc(b.eyebrow)}</p>` : ''}
         <h1 class="hero__title">${heroTitle(b.title)}</h1>
        ${b.uppercase ? `<p class="hero__uppercase-stmt">${esc(b.uppercase)}</p>` : ''}
        ${b.lead ? `<p class="hero__lead">${esc(b.lead)}</p>` : ''}
        <div class="hero__actions">
          ${actions}
        </div>
        ${b.note ? `<p class="hero__note">${icon('info')}<span>${esc(b.note)}</span></p>` : ''}
      </div>
    </div>
  </div>
  <div class="hero__curve" aria-hidden="true">
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
      <path d="M0 110 C 320 0, 720 0, 1440 110 L 1440 110 L 0 110 Z" fill="var(--dark)"/>
      <path d="M0 110 C 320 0, 720 0, 1440 110" fill="none" stroke="rgba(214,184,117,.6)" stroke-width="1"/>
    </svg>
  </div>
  ${strip}
  <a class="hero__scroll-cue" href="#treatments">Explore</a>
</section>`;
}
/* ---------- SECTION WRAPPER ---------- */
function renderBlock(b, page, site) {
  const sid = b.id ? ` id="${b.id}"` : '';
  switch (b.type) {
case 'group': return `<section${sid} class="source-group"><details${b.open ? ' open' : ''}><summary>${esc(b.heading)}</summary>${b.blocks.map((child) => renderBlock(child, page, site)).join('\n')}</details></section>`;
case 'hero': return renderHero(b, site);
case 'prose': return `<section${sid} class="section${b.tight ? ' section--tight' : ''}">${renderProse(b)}</section>`;
case 'split': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderSplit(b)}</section>`;
case 'cards': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderCards(b)}</section>`;
case 'icon-grid': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderIconGrid(b)}</section>`;
case 'steps': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}${b.wine ? ' section--wine' : ''}">${renderSteps(b)}</section>`;
case 'notice': return `<section${sid} class="section section--tight">${renderNotice(b)}</section>`;
case 'table': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderTable(b)}</section>`;
case 'faq': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderFaq(b)}</section>`;
case 'gallery': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderGallery(b)}</section>`;
case 'media-gallery': return `<section${sid} class="section section--media-gallery"><div class="container"><div class="media-gallery" data-media-gallery><div class="media-gallery__intro"><h2>${esc(b.heading || 'Clinic spaces and media')}</h2><p>${esc(b.lead || 'View public images and videos of clinic spaces.')}</p></div><div class="media-gallery__tools"><div class="media-gallery__tabs" role="tablist" aria-label="Filter media by type"><button type="button" class="is-active" data-media-filter="all" role="tab" aria-selected="true" tabindex="0">All media</button></div><label class="media-gallery__search">Search gallery<input type="search" data-media-search placeholder="Search gallery" aria-label="Search gallery"></label></div><div class="media-gallery__categories" data-media-categories role="tablist" aria-label="Filter gallery by category"></div><div class="media-gallery__counts" data-media-counts>10 images · 6 videos · 16 total</div><div class="media-gallery__status" data-media-status role="status" aria-live="polite">Showing 16 public media items.</div><div class="media-gallery__grid" data-media-grid>${renderStaticMediaGalleryItems(b.items)}</div><button type="button" class="btn btn--outline media-gallery__load" data-media-load hidden>Load more</button><script type="application/json" data-media-initial>${JSON.stringify(b.items).replace(/</g, '\\u003c')}</script></div></div></section>`;
case 'figure': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderFigure(b)}</section>`;
case 'form': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderForm(b, site)}</section>`;
case 'locations': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderLocations(b, site)}</section>`;
case 'city-panels': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderCityPanels(b)}</section>`;
case 'appointment': return `<section${sid} class="section${b.alt ? ' section--alt' : ''}">${renderAppointment(b, site)}</section>`;
case 'cta': return `<section${sid} class="section section--tight cta-band petals">${renderCta(b)}</section>`;
default: return '';
  }
}
/* ---------- FULL LAYOUT ---------- */
function layout(page, site) {
  const isHome = page.url === '/';
  const rawBody = page.blocks.map((b) => renderBlock(b, page, site) + (visualPlan.inlineFor(page, b) ?
    `<section class="section section--tight" data-image-addition><div class="container"><figure class="educational-visual">${picture(visualPlan.routes[page.url].key, { sizes: '(max-width: 900px) 100vw, 800px' })}<figcaption data-image-caption>${esc(visualPlan.routes[page.url].caption)}</figcaption></figure></div></section>` : '')).join('\n').replace('src="/assets/js/research.js"', `src="${assets.href('research.js')}"`);
  // Apply the root-image pipeline once more after all blocks have rendered.
  // This catches trusted prose fragments, article cards and doctor portraits
  // that do not pass through a component-specific renderer.
  const body = responsiveMarkup(rawBody);
  const banner = (page.h1 && !isHome && page.showBanner !== false) ? pageBanner(page, site) : '';
  return `${head(page, site)}
<body class="page-${(page.slug || 'home')}">
${header(page, site)}
<main id="main" tabindex="-1">
${banner}
${body}
</main>
${footer(page, site)}
<script src="${assets.href('main.js')}" defer></script>
<script src="${assets.href('qh-cms.js')}" defer></script>
</body>
</html>`;
}
module.exports = { layout, head, header, footer, icon, media, renderFeatureStrip, esc, raw };
