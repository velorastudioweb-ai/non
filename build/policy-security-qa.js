'use strict';

/*
 * Repository-only privacy, security and indexing checks. All request payloads
 * and identities are synthetic; no external delivery or real enquiry occurs.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { allPages, redirects, site } = require('./structure');
const contact = require('../api/contact');
const admin = require('../api/qh/admin');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const policies = ['/privacy-policy/', '/cookie-policy/', '/terms-of-use/', '/medical-disclaimer/'];
const readRoute = (route) => fs.readFileSync(path.join(dist, route.replace(/^\//, ''), 'index.html'), 'utf8');
const synthetic = {
  name: 'Synthetic Privacy QA',
  email: 'privacy-qa@example.org',
  country_code: '+91',
  phone: '9876543210',
  preferred_country: 'India',
  preferred_branch: 'la-crown',
  topic: 'General questions about breast enlargement',
  preferred_date: '',
  preferred_time: '',
  message: 'Synthetic message; do not deliver.',
  consent: true
};

function mockResponse() {
  const headers = {};
  return {
    headers,
    setHeader(name, value) { headers[name.toLowerCase()] = String(value); },
    end(body) { this.body = JSON.parse(body); },
    statusCode: 200
  };
}
function mockRequest(body, headers = {}) {
  return {
    method: 'POST',
    headers: { host: 'localhost:8099', 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.41', ...headers },
    body
  };
}

for (const route of policies) {
  const html = readRoute(route);
  assert(/<meta name="robots" content="noindex, nofollow">/.test(html), `Policy must remain noindex: ${route}`);
  assert(html.includes(`<link rel="canonical" href="${site.url}${route}">`), `Policy canonical missing: ${route}`);
  assert(html.includes('Privacy policy') && html.includes('Cookie policy') &&
    html.includes('Terms of use') && html.includes('Medical disclaimer'), `Policy footer links missing: ${route}`);
}
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap contains duplicate URLs');
assert(!sitemapUrls.some((url) => /\/(?:admin|api|assets)(?:\/|$)/.test(new URL(url).pathname)), 'Private or asset path entered sitemap');
for (const route of policies) assert(!sitemap.includes(site.url + route), `Noindex policy entered sitemap: ${route}`);
assert(sitemap.includes(site.url + '/surgical-breast-enlargement/'));
assert(!sitemap.includes(site.url + '/surgical-breast-enhancement/'));
assert(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes('Disallow: /admin'));
assert(fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes('Disallow: /api/'));
const contactPage = readRoute('/contact/');
assert(/<input id="cf-consent"[^>]*type="checkbox"[^>]*required(?![^>]*checked)/.test(contactPage),
  'Consent checkbox must be required and not preselected');

const publicPages = allPages.filter((page) => !page.noindex);
for (const page of publicPages) {
  const html = readRoute(page.url);
  assert(html.includes('href="/privacy-policy/"'), `Privacy footer link missing: ${page.url}`);
  assert(html.includes('href="/cookie-policy/"'), `Cookie footer link missing: ${page.url}`);
  assert(html.includes('href="/terms-of-use/"'), `Terms footer link missing: ${page.url}`);
  assert(html.includes('href="/medical-disclaimer/"'), `Disclaimer footer link missing: ${page.url}`);
}

const redirectTargets = new Map(redirects.map((item) => [item.from, item.to]));
for (const [from, to] of redirectTargets) {
  const seen = new Set([from]);
  let current = to.split(/[?#]/, 1)[0] || '/';
  while (redirectTargets.has(current)) {
    assert(!seen.has(current), `Redirect loop detected from ${from}`);
    seen.add(current);
    current = redirectTargets.get(current);
  }
  assert(allPages.some((page) => page.url === current), `Redirect does not land on a page: ${from}`);
}
assert.equal(redirectTargets.get('/surgical-breast-enhancement/'), '/surgical-breast-enlargement/');

(async () => {
  let res = mockResponse();
  await admin(mockRequest({ action: 'enquiries.list' }), res);
  assert.equal(res.statusCode, 401, 'Unauthenticated admin read must be rejected');
  res = mockResponse();
  await admin(mockRequest({ action: 'enquiries.delete', key: 'enquiries/synthetic.json' }), res);
  assert.equal(res.statusCode, 401, 'Unauthenticated admin mutation must be rejected');

  const originalFetch = global.fetch;
  const originalKvUrl = process.env.KV_REST_API_URL;
  const originalKvToken = process.env.KV_REST_API_TOKEN;
  process.env.KV_REST_API_URL = 'https://synthetic-kv.invalid';
  process.env.KV_REST_API_TOKEN = 'synthetic-token';
  global.fetch = async () => ({ ok: false });
  res = mockResponse();
  await contact(mockRequest(synthetic, {
    'x-forwarded-for': '127.0.0.42'
  }), res);
  assert.equal(res.statusCode, 502, 'Failed storage must not report success');
  global.fetch = originalFetch;
  if (originalKvUrl === undefined) delete process.env.KV_REST_API_URL;
  else process.env.KV_REST_API_URL = originalKvUrl;
  if (originalKvToken === undefined) delete process.env.KV_REST_API_TOKEN;
  else process.env.KV_REST_API_TOKEN = originalKvToken;

  const oldResend = process.env.RESEND_API_KEY;
  process.env.KV_REST_API_URL = 'https://synthetic-kv.invalid';
  process.env.KV_REST_API_TOKEN = 'synthetic-token';
  process.env.RESEND_API_KEY = 'synthetic-resend-token';
  let fetchCount = 0;
  global.fetch = async () => {
    fetchCount += 1;
    return fetchCount === 1 ? { ok: true } : { ok: false };
  };
  res = mockResponse();
  await contact(mockRequest(synthetic, { 'x-forwarded-for': '127.0.0.43' }), res);
  assert.equal(res.statusCode, 200, 'Stored enquiry should remain acknowledged when email fails');
  assert.equal(res.body.storage, 'stored');
  assert.equal(res.body.delivery, 'delivery-failed');
  global.fetch = originalFetch;
  if (oldResend === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = oldResend;
  if (originalKvUrl === undefined) delete process.env.KV_REST_API_URL;
  else process.env.KV_REST_API_URL = originalKvUrl;
  if (originalKvToken === undefined) delete process.env.KV_REST_API_TOKEN;
  else process.env.KV_REST_API_TOKEN = originalKvToken;

  const privacy = readRoute('/privacy-policy/');
  assert(privacy.includes('authorised Quantum Health administrators'));
  assert(privacy.includes('does not set a clinic-approved deletion period'));
  assert(privacy.includes('detailed medical information'));
  console.log(JSON.stringify({
    policyRoutes: policies.length,
    publicFooterPages: publicPages.length,
    redirects: redirects.length,
    unauthorizedAdminCases: 2,
    result: 'PASS'
  }, null, 2));
})().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
