'use strict';
// Pure validation checks: no Blob connection or production writes.
const assert = require('node:assert/strict');
const { validateSite } = require('../api/_qh/actions');
const redirect = (from, to) => ({ from, to });
const valid = [redirect('/old/', '/new/#details'), redirect('/new/', '/final/')];
assert.deepEqual(validateSite({ redirects: valid }).redirects.map(({ from, to }) => ({ from, to })), valid);
for (const redirects of [
  [redirect('/a/', '//example.com/')],
  [redirect('/a/', 'https://example.com/')],
  [redirect('/a/', '/a')],
  [redirect('/a/', '/b/'), redirect('/b', '/a')],
  [redirect('/a/', '/one/'), redirect('/a', '/two/')],
  [redirect('/a/', '/%2f%2fexample.com')]
]) {
  assert.throws(() => validateSite({ redirects }), (error) => error.status === 422);
}
assert.deepEqual(validateSite({}).redirects, []);
console.log('Redirect safety validation: 8 checks passed; no storage writes.');
