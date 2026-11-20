'use strict';
/* Regression checks for CMS redirect validation (no network, no Blob writes). */
const A = require('../api/_qh/actions');

let pass = 0, fail = 0;
const ok = (name, cond, extra) => { if (cond) { pass++; console.log('PASS | ' + name); } else { fail++; console.log('FAIL | ' + name + (extra ? ' | ' + extra : '')); } };

const site = A.validateSite({
  redirects: [
    { from: '/old/', to: '/new/', permanent: true },
    { from: '/a/', to: '/b/' },
    { from: '/b/', to: '/c/' },
    { from: '/c/', to: '/a/' }, // cycle
    { from: '/self/', to: '/self/' }, // self
    { from: '/dup/', to: '/x/' },
    { from: '/dup/', to: '/y/' }, // duplicate source
    { from: '/ext/', to: 'https://example.com/x' },
    { from: '/bad/', to: 'javascript:alert(1)' },
    { from: 'not-a-path', to: '/x/' },
    { from: '/dotdot/', to: '/a/../b/' },
    { from: '/ok/', to: '/dest/', permanent: false }
  ]
});

const byFrom = new Map((site.redirects || []).map((r) => [r.from, r.to]));
ok('valid redirect preserved', byFrom.get('/old/') === '/new/');
ok('cycle entries removed', !byFrom.has('/a/') && !byFrom.has('/b/') && !byFrom.has('/c/'));
ok('self-redirect removed', !byFrom.has('/self/'));
ok('duplicate source dropped', byFrom.get('/dup/') === '/x/');
ok('external https allowed', byFrom.get('/ext/') === 'https://example.com/x');
ok('javascript destination dropped', !byFrom.has('/bad/'));
ok('non-path source dropped', !byFrom.has('not-a-path'));
ok('dotdot destination dropped', !byFrom.has('/dotdot/'));
ok('permanent flag preserved', (site.redirects.find((r) => r.from === '/ok/').permanent === false));

// Backward compatibility: no redirects field yields empty array, not crash.
const empty = A.validateSite({});
ok('missing redirects -> []', Array.isArray(empty.redirects) && empty.redirects.length === 0);

console.log('\nRESULT: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 2 : 0);
