'use strict';

/*
 * Repository-only public route and link regression check.
 *
 * This intentionally does not fetch external URLs or submit forms. It checks
 * the generated static output and the canonical registry, so it is safe to run
 * in CI and with synthetic/mock delivery only.
 *
 * Usage:
 *   node build/baseline-route-qa.js
 *   node build/baseline-route-qa.js --write
 */
const fs = require('fs');
const path = require('path');
const { allPages, redirects, site } = require('./structure');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUTPUT = path.join(ROOT, 'docs', 'quantum-health-baseline', 'routes.json');
const POLICY_ROUTES = ['/privacy-policy/', '/cookie-policy/', '/terms-of-use/', '/medical-disclaimer/'];
const normalizeRoute = (value) => {
  const clean = String(value || '').split(/[?#]/, 1)[0] || '/';
  if (!clean.startsWith('/')) return null;
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : clean + '/';
};
const fileForRoute = (route) => path.join(DIST, route.replace(/^\/|\/$/g, ''), 'index.html');
const decode = (value) => {
  try { return decodeURIComponent(value); } catch (_) { return value; }
};
const pageRoutes = new Set(allPages.map((page) => normalizeRoute(page.url)));
const redirectRoutes = new Set(redirects.map((entry) => normalizeRoute(entry.from)));
const failures = [];
const warnings = [];
const results = [];

function failure(route, type, target, detail) {
  failures.push({ source: route, target: target || null, type, detail });
}

function diskAssetExists(route, target) {
  const decoded = decode(target);
  const direct = path.join(DIST, decoded.replace(/^\//, ''));
  return fs.existsSync(direct) || fs.existsSync(path.join(DIST, decoded.replace(/^\//, ''), 'index.html'));
}

function resolveInternal(source, href, ids) {
  const raw = String(href || '');
  if (!raw || raw.startsWith('#') || /^(?:mailto:|tel:|sms:|javascript:)/i.test(raw)) {
    if (raw.startsWith('#')) {
      const id = decode(raw.slice(1));
      if (id && !ids.has(id)) failure(source, 'missing-fragment', raw, 'Fragment does not match an id on the source page');
    }
    return;
  }
  if (/^https?:\/\//i.test(raw)) {
    warnings.push({ source, target: raw, type: 'external-unconfirmed', detail: 'External target was not fetched' });
    return;
  }
  if (!raw.startsWith('/')) {
    warnings.push({ source, target: raw, type: 'relative-or-unclassified-link', detail: 'Not checked as an internal absolute route' });
    return;
  }
  const hashIndex = raw.indexOf('#');
  const queryIndex = raw.indexOf('?');
  const cut = [hashIndex, queryIndex].filter((n) => n >= 0).sort((a, b) => a - b)[0];
  const rawPath = cut === undefined ? raw : raw.slice(0, cut);
  const target = normalizeRoute(rawPath);
  const fragment = hashIndex >= 0 ? decode(raw.slice(hashIndex + 1).split('?')[0]) : '';
  if (target && pageRoutes.has(target)) {
    if (fragment) {
      const targetHtml = fs.readFileSync(fileForRoute(target), 'utf8');
      if (!new RegExp(`\\sid="${fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(targetHtml)) {
        failure(source, 'missing-target-fragment', raw, 'Target route exists but its fragment id was not found');
      }
    }
    return;
  }
  if (redirectRoutes.has(target)) {
    warnings.push({ source, target: raw, type: 'link-to-redirect', detail: 'Internal link points to a legacy route' });
    return;
  }
  if (!diskAssetExists(source, rawPath)) {
    failure(source, 'missing-internal-target', raw, 'Absolute internal target does not resolve in generated output');
  }
}

function inspectPage(route, html) {
  const ids = new Set();
  const duplicateIds = [];
  for (const match of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(match[1])) duplicateIds.push(match[1]);
    ids.add(match[1]);
  }
  duplicateIds.forEach((id) => failure(route, 'duplicate-id', '#' + id, 'ID occurs more than once on the page'));

  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || [])[1] || null;
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
  const description = (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || '';
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (!canonical) failure(route, 'missing-canonical', null, 'Public page has no canonical link');
  if (!title.trim()) failure(route, 'empty-title', null, 'Public page has an empty title');
  if (!description.trim()) failure(route, 'empty-description', null, 'Public page has an empty meta description');
  if (h1Count === 0) failure(route, 'missing-h1', null, 'Public page has no main heading');
  for (const match of html.matchAll(/\shref="([^"]+)"/g)) resolveInternal(route, match[1], ids);
  for (const match of html.matchAll(/\s(?:src|poster)="([^"]+)"/g)) {
    const target = match[1];
    if (target.startsWith('/') && !/^\/(?:api\/|https?:)/.test(target)) {
      const clean = target.split(/[?#]/, 1)[0];
      if (!diskAssetExists(route, clean)) failure(route, 'missing-asset', target, 'Referenced local asset does not exist');
    }
  }
  return { route, canonical, title: title.trim(), description: description.trim(), h1Count, idCount: ids.size };
}

const expectedRoutes = allPages.map((page) => normalizeRoute(page.url));
const canonicalTargets = new Map();
for (const route of expectedRoutes) {
  const file = fileForRoute(route);
  if (!fs.existsSync(file)) {
    failure(route, 'missing-generated-page', route, 'Registry route has no generated index.html');
    continue;
  }
  const result = inspectPage(route, fs.readFileSync(file, 'utf8'));
  results.push(result);
  if (result.canonical) {
    let parsed;
    try { parsed = new URL(result.canonical); } catch (_) {}
    if (!parsed || parsed.origin !== site.url) {
      failure(route, 'canonical-host-mismatch', result.canonical, 'Canonical host does not match the configured site URL');
    }
    const target = parsed ? normalizeRoute(parsed.pathname) : result.canonical;
    if (canonicalTargets.has(result.canonical)) {
      failure(route, 'duplicate-canonical-target', result.canonical, `Already used by ${canonicalTargets.get(result.canonical)}`);
    } else canonicalTargets.set(result.canonical, route);
    if (target !== route) failure(route, 'canonical-route-mismatch', result.canonical, `Expected canonical path ${route}`);
  }
}

for (const policy of POLICY_ROUTES) {
  if (!pageRoutes.has(policy)) failure(policy, 'missing-policy-route', policy, 'Required policy route is absent from the current registry');
}
const surgicalLegacy = redirects.find((entry) => entry.from === '/surgical-breast-enhancement/');
if (!surgicalLegacy || surgicalLegacy.to !== '/surgical-breast-enlargement/' || !pageRoutes.has(surgicalLegacy.to)) {
  failure('/surgical-breast-enhancement/', 'legacy-redirect-regression', '/surgical-breast-enlargement/', 'Required surgical overview redirect is missing or irrelevant');
}

const sitemap = fs.existsSync(path.join(DIST, 'sitemap.xml')) ? fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8') : '';
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
  try { return normalizeRoute(new URL(match[1]).pathname); } catch (_) { return null; }
}).filter(Boolean);
const sitemapSet = new Set(sitemapRoutes);
const currentOnly = expectedRoutes.filter((route) => !sitemapSet.has(route));
const report = {
  generatedAt: new Date().toISOString(),
  sourceRevision: require('child_process').execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim(),
  configuredCanonicalHost: site.url,
  auditInputs: {
    siteAudit: 'Quantum_Health_Site_Audit.md',
    linkInventory: 'Quantum_Health_Link_Inventory.csv',
    status: 'not-found-in-repository',
    note: 'The requested audit inputs were not available; no historical URL comparison was fabricated.'
  },
  counts: {
    registryRoutes: expectedRoutes.length,
    sitemapRoutes: sitemapRoutes.length,
    redirectRoutes: redirects.length,
    policyRoutes: POLICY_ROUTES.length,
    generatedResults: results.length
  },
  routeSets: {
    currentRoutes: expectedRoutes,
    sitemapRoutes,
    policyRoutes: POLICY_ROUTES,
    currentRoutesNotInSitemap: currentOnly,
    auditedRoutesAddedAfterAudit: null,
    auditedRoutesMissingNow: null
  },
  redirects: redirects.map((entry) => ({ source: entry.from, target: entry.to })),
  results,
  failures,
  warnings: warnings.slice(0, 200),
  externalChecks: { status: 'not-run', reason: 'External links were not fetched to avoid access challenges and side effects.' }
};
if (process.argv.includes('--write')) {
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify(report, null, 2) + '\n');
}
console.log(JSON.stringify({ counts: report.counts, failures: failures.length, warnings: warnings.length, output: process.argv.includes('--write') ? OUTPUT : null }, null, 2));
if (failures.length) process.exitCode = 1;
