'use strict';
// Validation-only regression checks. No network or Blob writes.
const assert = require('node:assert/strict');
const { validateSite } = require('../api/_qh/actions');
const check = (redirects) => validateSite({ redirects }).redirects;
const good = [{ from: '/old/', to: '/new/#section', permanent: true }, { from: '/other/', to: '/new/', permanent: false }];
assert.deepEqual(check(good), good);
assert.deepEqual(validateSite({}).redirects, []);
for (const to of ['//evil.example/', 'https://evil.example/', 'javascript:alert(1)', 'data:text/html,test', '/%2f%2fevil', '/a/../b', '/self']) {
  assert.throws(() => check([{ from: '/self/', to }]), { status: 422 });
}
assert.throws(() => check([{ from: '/a/', to: '/b/' }, { from: '/b', to: '/a' }]), { status: 422 });
assert.throws(() => check([{ from: '/a/', to: '/x/' }, { from: '/a', to: '/y/' }]), { status: 422 });
// Static redirect /about-us/ -> /meet-doctors/ must not form a cross-system loop.
assert.throws(() => check([{ from: '/meet-doctors/', to: '/about-us/' }]), { status: 422 });
console.log('PASS redirect validation: safe records retained; unsafe records, duplicates and cycles rejected.');
