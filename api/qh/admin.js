'use strict';
/* POST /api/qh/admin — authenticated CMS JSON-RPC. (Filesystem routes match
 * trailing-slash URLs under trailingSlash:true; catch-all splats do not.) */
const A = require('../_qh/actions');

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

function badRequest(message) {
  const e = new Error(message);
  e.status = 400;
  return e;
}

function readBody(req) {
  // Vercel's Node runtime exposes a pre-parsed body when Content-Type is JSON.
  if (req.body != null) {
    // Already parsed object — use it directly.
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
    // Buffer or string — coerce to UTF-8 text and parse.
    const text = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body);
    if (!text) return {};
    try { return JSON.parse(text); } catch { throw badRequest('invalid json'); }
  }
  // No pre-parsed body — read the raw stream only if it has not been consumed.
  return new Promise((resolve, reject) => {
    if (req.readableEnded || req.destroyed || req.readable === false) return resolve({});
    let size = 0; const chunks = [];
    let settled = false;
    const finish = () => {
      if (settled) return; settled = true;
      const text = Buffer.concat(chunks).toString('utf8');
      if (!text) return resolve({});
      try { resolve(JSON.parse(text)); } catch { reject(badRequest('invalid json')); }
    };
    req.on('data', (c) => {
      size += c.length;
      if (size > 12 * 1024 * 1024) { settled = true; const e = new Error('too large'); e.status = 413; reject(e); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', finish);
    req.on('error', (err) => { if (!settled) { settled = true; reject(err); } });
  });
}

async function handler(req, res) {
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { error: 'Use POST.' }); }
  try {
    let body;
    try { body = await readBody(req); }
    catch (error) {
      // Vercel's lazy body parser can throw before exposing req.body.
      if (error && error.message === 'Invalid JSON') throw badRequest('invalid json');
      throw error;
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw badRequest('Expected a JSON object.');
    const action = String(body.action || '');
    const origin = req.headers.origin;
    if (origin && action !== 'login') {
      try { if (new URL(origin).host !== (req.headers.host || '')) return json(res, 403, { error: 'Cross-origin request blocked.' }); } catch (e) {}
    }
    const result = await A.run(action, body, { req, res });
    return json(res, 200, result || { ok: true });
  } catch (error) {
    const status = Number(error && error.status) || 500;
    if (status >= 500) console.error('[qh-admin] request failed', { status, stage: 'admin' });
    return json(res, status, { error: status >= 500 ? 'Server error. Please try again later.' : error.message });
  }
}

module.exports = handler;
module.exports.handler = handler;
