'use strict';

/*
 * Lightweight, read-only media discovery for the public reference website.
 * Uses Node built-ins only. It records publicly accessible professional media
 * URLs for owner approval; it does not download or republish assets and never
 * bypasses access restrictions. Run with: node build/collect-vikas-media.js
 */
const fs = require('fs');
const path = require('path');

const ORIGIN = 'https://www.drvikassingh.co.in';
const PAGES = [
  '/',
  '/about-us/',
  '/our-gallery/',
  '/gallery/',
  '/blog/',
  '/media/',
  '/professional-profile/'
];
const OUT = path.join(__dirname, '..', 'content', 'vikas-media-manifest.json');
const UA = 'QuantumHealthEditorialAudit/1.0 (public media inventory; contact site owner)';

const EXCLUDE = /logo|icon|emoji|gravatar|avatar|sprite|placeholder|before[-_]?after|patient|intimate|surgery[-_]?footage|body[-_]?comparison|watermark/i;
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)(?:\?|$)/i;
const VIDEO_EXT = /\.(mp4|webm|ogv|mov|m4v)(?:\?|$)/i;
const DOC_EXT = /\.(pdf|doc|docx)(?:\?|$)/i;

function absolute(raw, pageUrl) {
  try { return new URL(raw.replace(/&amp;/g, '&'), pageUrl).href; }
  catch (_) { return null; }
}
function uniquePush(list, value) { if (value && !list.includes(value)) list.push(value); }

function extract(html, pageUrl) {
  const found = [];
  const patterns = [
    /<img\b[^>]*>/gi,
    /<source\b[^>]*>/gi,
    /<video\b[^>]*>/gi,
    /<iframe\b[^>]*>/gi,
    /<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi,
    /url\(["']?([^"')]+)["']?\)/gi,
    /<meta\b[^>]*property=["']og:image["'][^>]*>/gi
  ];
  const attrs = ['src', 'data-src', 'data-lazy-src', 'data-original', 'srcset', 'data-srcset', 'poster', 'href', 'content'];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(html))) {
      const tag = match[0];
      if (match[1]) uniquePush(found, absolute(match[1], pageUrl));
      for (const attr of attrs) {
        const re = new RegExp('\\s' + attr + '=("[^"]*"|\\\'[^\\\']*\\\'|[^\\s>]+)', 'i');
        const a = re.exec(tag);
        if (!a) continue;
        const value = a[1].replace(/^["']|["']$/g, '');
        for (const candidate of value.split(/,\s*/)) {
          const url = absolute(candidate.trim().split(/\s+\d+w/)[0], pageUrl);
          uniquePush(found, url);
        }
      }
    }
  }
  // Catch player URLs that appear in script data or non-standard attributes.
  const decoded = html.replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/\\u0026/g, '&');
  const videoMatch = decoded.match(/https?:\/\/[^\s"'<>]+(?:youtube\.com\/watch|youtube\.com\/embed|youtu\.be\/|vimeo\.com\/|\.mp4|\.webm)[^\s"'<>]*/gi) || [];
  for (const raw of videoMatch) uniquePush(found, absolute(raw.replace(/\\$/g, ''), pageUrl));
  return found;
}

function categorize(url) {
  const lower = (() => { try { return new URL(url).pathname.toLowerCase(); } catch (_) { return url.toLowerCase(); } })();
  if (VIDEO_EXT.test(lower) || /youtube|youtu\.be|vimeo|embed\/|\/video/i.test(lower)) return 'Video / interview';
  if (DOC_EXT.test(lower)) return 'Certificate / document';
  if (/doctor|vikas|portrait|profile|about/.test(lower)) return 'Professional portraits';
  if (/award|glory|honour|recognition|times|elle|vogue/.test(lower)) return 'Awards and recognition';
  if (/conference|event|seminar|meet|expo/.test(lower)) return 'Conferences and events';
  if (/education|training|institute|academy|workshop|course/.test(lower)) return 'Medical education';
  if (/team|doctor-|surindher|amod|arivazhagan|subramini|nandita|sekhar|alisha/.test(lower)) return 'Medical team';
  if (/clinic|facility|interior|center|centre|branch/.test(lower)) return 'Clinic facilities';
  if (IMAGE_EXT.test(lower)) return 'Institutional activity / general professional media';
  return 'Other public reference resource';
}

async function check(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(url, { method, headers: { 'user-agent': UA }, signal: controller.signal, redirect: 'follow' });
      clearTimeout(timer);
      return { status: res.status, ok: res.ok, content_type: res.headers.get('content-type') || '' };
    } catch (err) {
      if (method === 'GET') return { status: 0, ok: false, content_type: '', error: String(err.message || err) };
    }
  }
  return { status: 0, ok: false, content_type: '' };
}

(async () => {
  const byUrl = new Map();
  const pageResults = [];
  for (const route of PAGES) {
    const pageUrl = new URL(route, ORIGIN).href;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(pageUrl, { headers: { 'user-agent': UA }, signal: controller.signal, redirect: 'follow' });
      const html = await res.text();
      clearTimeout(timer);
      pageResults.push({ page: pageUrl, status: res.status, ok: res.ok, media_candidates: 0 });
      if (!res.ok) continue;
      for (const url of extract(html, pageUrl)) {
        let parsed;
        try { parsed = new URL(url); } catch (_) { continue; }
        if (!/^https?:$/.test(parsed.protocol)) continue;
        if (parsed.hostname.replace(/^www\./, '') !== 'drvikassingh.co.in') continue;
        if (!IMAGE_EXT.test(parsed.pathname) && !VIDEO_EXT.test(parsed.pathname) && !DOC_EXT.test(parsed.pathname) && !/youtube|vimeo|embed/i.test(url)) continue;
        if (EXCLUDE.test(url)) continue;
        const clean = parsed.href.replace(/#.*$/, '');
        const entry = byUrl.get(clean) || {
          url: clean,
          category: categorize(clean),
          source_pages: [],
          permission: 'Unconfirmed — owner approval required',
          publication_status: 'Draft',
          reuse_allowed: false
        };
        if (!entry.source_pages.includes(pageUrl)) entry.source_pages.push(pageUrl);
        byUrl.set(clean, entry);
        const pr = pageResults[pageResults.length - 1];
        pr.media_candidates += 1;
      }
    } catch (err) {
      pageResults.push({ page: pageUrl, status: 0, ok: false, error: String(err.message || err), media_candidates: 0 });
    }
  }

  const assets = Array.from(byUrl.values()).slice(0, 200);
  for (const asset of assets) {
    const result = await check(asset.url);
    Object.assign(asset, result);
    asset.accessible = result.ok && (!result.content_type || /image|video|pdf|octet-stream/i.test(result.content_type));
  }

  const manifest = {
    generated_at: new Date().toISOString(),
    reference_site: ORIGIN,
    note: 'Internal editorial inventory only. All items are unapproved for republication until the owner confirms reuse rights. No files were downloaded.',
    pages: pageResults,
    portrait_candidate: {
      url: 'https://drvikassingh.co.in/wp-content/uploads/2025/06/Dr-vikas-1.png',
      source_page: new URL('/', ORIGIN).href,
      status: 'Unconfirmed — owner approval required',
      reused_locally: false,
      note: 'Authentic professional portrait identified on the reference homepage. Retained as a source URL only; no local copy was created.'
    },
    summary: {
      pages_checked: pageResults.length,
      media_urls: assets.length,
      accessible: assets.filter((a) => a.accessible).length,
      inaccessible: assets.filter((a) => !a.accessible).length,
      by_category: assets.reduce((acc, a) => { acc[a.category] = (acc[a.category] || 0) + 1; return acc; }, {})
    },
    assets
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Media inventory written to ${path.relative(process.cwd(), OUT)}: ${manifest.summary.media_urls} URLs, ${manifest.summary.accessible} accessible.`);
})();
