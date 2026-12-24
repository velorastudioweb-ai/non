'use strict';

/*
 * Contact endpoint regression tests. All network delivery is mocked; this file
 * never calls Resend, KV, Blob or a clinic mailbox.
 */
const assert = require('assert');
const fs = require('fs');
const { EventEmitter } = require('events');
const path = require('path');
const { appointmentTopics, countryCodes, preferredTimes } = require('./locations');
const handler = require('../api/contact');

const contactHtml = fs.readFileSync(path.join(__dirname, '..', 'dist', 'contact', 'index.html'), 'utf8');
const endpoint = '/api/contact';
const today = new Date().toISOString().slice(0, 10);
const originalFetch = global.fetch;

function validInput(overrides = {}) {
  return Object.assign({
    name: 'Synthetic QA User',
    email: 'qa@example.org',
    country_code: '+91',
    phone: '9876543210',
    preferred_country: 'India',
    preferred_branch: 'la-crown',
    topic: appointmentTopics[0],
    preferred_date: today,
    preferred_time: preferredTimes[3],
    message: 'Synthetic test message; no real enquiry is sent.',
    consent: true,
    company_website: ''
  }, overrides);
}

function response() {
  return {
    statusCode: 200,
    headers: {},
    body: '',
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    end(value) { this.body = value || ''; }
  };
}

function request(body, overrides = {}) {
  return Object.assign({
    method: 'POST',
    headers: { host: 'localhost:8099', 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
    body
  }, overrides);
}

async function call(body, reqOverrides = {}, env = {}) {
  const original = {};
  const keys = ['BLOB_READ_WRITE_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN', 'RESEND_API_KEY', 'CONTACT_TO_EMAIL', 'CONTACT_FROM_EMAIL', 'DISABLE_RATE_LIMIT'];
  keys.forEach((key) => { original[key] = process.env[key]; delete process.env[key]; });
  Object.assign(process.env, env);
  const res = response();
  await handler(request(body, reqOverrides), res);
  keys.forEach((key) => {
    if (original[key] === undefined) delete process.env[key];
    else process.env[key] = original[key];
  });
  return { status: res.statusCode, headers: res.headers, body: JSON.parse(res.body || '{}') };
}

async function callStream(raw, headers = {}) {
  const req = new EventEmitter();
  Object.assign(req, {
    method: 'POST',
    headers: Object.assign({ host: 'localhost:8099', 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.99' }, headers),
    destroy() {}
  });
  const res = response();
  const promise = handler(req, res);
  req.emit('data', Buffer.from(raw));
  req.emit('end');
  await promise;
  return { status: res.statusCode, headers: res.headers, body: JSON.parse(res.body || '{}') };
}

async function main() {
  const validate = handler._validate;
  assert.equal(appointmentTopics.length, 21, 'Expected 21 shared appointment topics');
  assert(countryCodes.some(([code]) => code === '+91'), 'Shared country codes should include India');
  const topicSelect = (contactHtml.match(/<select id="cf-topic"[\s\S]*?<\/select>/) || [''])[0];
  const renderedTopics = [...topicSelect.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)]
    .map((match) => match[1])
    .filter((value) => value !== '');
  assert(/<form[^>]+method="post"[^>]+action="\/api\/contact"/.test(contactHtml), 'Contact form must use a POST action');
  assert(contactHtml.includes('JavaScript is unavailable') && contactHtml.includes('secure POST'), 'No-script fallback must explain secure POST behavior');
  assert(!/<form[^>]+action="[^"]*\?/.test(contactHtml), 'Contact form action must not contain a query string');
  assert.deepEqual(renderedTopics, appointmentTopics, 'Rendered topics must match the shared definition');

  for (const topic of appointmentTopics) {
    assert.deepEqual(validate(validInput({ topic })).errors, {}, 'Topic should validate: ' + topic);
  }
  assert(validate(validInput({ topic: 'Fabricated topic' })).errors.topic);
  assert(validate(validInput({ topic: '' })).errors.topic);
  assert(validate(validInput({ email: 'not-an-email' })).errors.email);
  assert(validate(validInput({ consent: false })).errors.consent);
  assert.deepEqual(validate(validInput({ country_code: '+852', phone: '44608658', preferred_country: 'Hong Kong', preferred_branch: 'hong-kong' })).errors, {});
  assert.deepEqual(validate(validInput({ country_code: '+971', phone: '501289115', preferred_country: 'United Arab Emirates', preferred_branch: 'dubai' })).errors, {});
  assert(validate(validInput({ country_code: '+9999', phone: '1234567' })).errors.country_code);
  assert(validate(validInput({ preferred_country: 'India', preferred_branch: 'dubai' })).errors.preferred_branch);
  assert(validate(validInput({ preferred_date: '2000-01-01' })).errors.preferred_date);
  assert(validate(validInput({ preferred_time: 'Invalid window' })).errors.preferred_time);
  assert(validate(validInput({ name: '  ' })).errors.name);
  assert(validate(validInput({ message: 'x'.repeat(4000) })).errors.message === undefined);
  assert(validate(validInput({ message: 'x'.repeat(4001) })).errors.message);

  let fetchCalls = [];
  global.fetch = async (url, options) => {
    fetchCalls.push({ url, options });
    return { ok: true, json: async () => ({ id: 'mock-email-id' }) };
  };
  let result = await call(validInput(), {}, { RESEND_API_KEY: 'mock-resend-key' });
  assert.equal(result.status, 200);
  assert.equal(result.body.storage, 'email_only');
  assert.equal(fetchCalls.length, 1);
  assert.equal(fetchCalls[0].url, 'https://api.resend.com/emails');
  assert(!JSON.stringify(result.body).includes('Synthetic QA User'));

  fetchCalls = [];
  result = await call(validInput(), {}, { KV_REST_API_URL: 'https://mock-kv.invalid', KV_REST_API_TOKEN: 'mock-kv-token' });
  assert.equal(result.status, 200);
  assert.equal(result.body.storage, 'stored');
  assert.equal(result.body.delivery, 'pending-email-configuration');
  assert.equal(fetchCalls.length, 1);
  assert.equal(fetchCalls[0].url, 'https://mock-kv.invalid');

  fetchCalls = [];
  global.fetch = async (url) => ({
    ok: String(url) === 'https://mock-kv.invalid',
    json: async () => ({})
  });
  result = await call(validInput(), {}, {
    KV_REST_API_URL: 'https://mock-kv.invalid',
    KV_REST_API_TOKEN: 'mock-kv-token',
    RESEND_API_KEY: 'mock-resend-key'
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.storage, 'stored');
  assert.equal(result.body.delivery, 'delivery-failed');
  assert(!JSON.stringify(result.body).includes('Synthetic QA User'));

  global.fetch = async () => ({ ok: false, json: async () => ({}) });
  result = await call(validInput(), {}, { RESEND_API_KEY: 'mock-resend-key' });
  assert.equal(result.status, 502);
  assert.equal(result.body.code, 'delivery_failed');
  assert(!result.body.message.includes('received'));

  global.fetch = async () => ({ ok: false, json: async () => ({}) });
  result = await call(validInput(), {}, { KV_REST_API_URL: 'https://mock-kv.invalid', KV_REST_API_TOKEN: 'mock-kv-token' });
  assert.equal(result.status, 502);
  assert.equal(result.body.code, 'storage_failed');

  result = await call(validInput(), { method: 'GET' });
  assert.equal(result.status, 405);
  assert.equal(result.headers.allow, 'POST');
  result = await call(validInput(), { headers: { host: 'localhost:8099', origin: 'https://evil.example', 'x-forwarded-for': '127.0.0.88' } });
  assert.equal(result.status, 403);
  result = await call('{', { headers: { host: 'localhost:8099', 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.87' } });
  assert.equal(result.status, 400);
  result = await callStream('x'.repeat(16 * 1024 + 1), { 'x-forwarded-for': '127.0.0.86' });
  assert.equal(result.status, 413);
  result = await call('name=Synthetic%20QA%20User&email=qa%40example.org&country_code=%2B91&phone=9876543210&preferred_country=India&preferred_branch=la-crown&topic=' + encodeURIComponent(appointmentTopics[0]) + '&consent=on', { headers: { host: 'localhost:8099', 'content-type': 'application/x-www-form-urlencoded', 'x-forwarded-for': '127.0.0.85' } });
  assert.equal(result.status, 503);
  assert.equal(result.body.code, 'delivery_unconfigured');

  global.fetch = originalFetch;
  console.log(JSON.stringify({
    renderedTopics: renderedTopics.length,
    topicsValidated: appointmentTopics.length,
    validationCases: 12,
    deliveryCases: 5,
    requestSafetyCases: 6,
    result: 'PASS'
  }, null, 2));
}

main().catch((error) => {
  global.fetch = originalFetch;
  console.error(error.stack || error);
  process.exitCode = 1;
});
