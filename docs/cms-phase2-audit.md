# CMS Phase 2 audit and implementation status

## Architecture found

- Public site: Node-generated static HTML in `dist/`, assembled from `build/structure.js`,
  `build/content.js`, library modules and authored section files.
- Runtime publishing: published overlays from private Vercel Blob, served by
  `/api/qh/content` and applied by `public/assets/js/qh-cms.js`.
- Administration: authenticated SPA at `/admin/`, JSON-RPC actions at
  `/api/qh/admin/`.
- Media: private Vercel Blob binary storage with an approval-gated file proxy.
- Revisions and audit: Blob documents under page/site revision and audit keys.
- Existing route inventory: 169 canonical public routes and 37 redirects.

## Requirement status

### Implemented in this phase

- All 169 generated public routes are present in the admin page selector.
- The same runtime DOM index used by the editor now covers headings, paragraphs,
  list items, captions, blockquotes, table headers/cells, summaries, form labels,
  buttons, links, images and videos.
- Image and video field inspection includes source, poster, alt text and replacement
  fields; video controls remain manual.
- Visual editor now has desktop/tablet/mobile preview sizing.
- Visual editor has client-side undo and redo history.
- Existing draft → authenticated preview → publish → public overlay → revision
  restore workflow remains in place.
- A repeatable `scripts/migrate-pages.js` command snapshots each rendered route into
  a baseline CMS overlay without overwriting existing published or draft records.
- `scripts/content-coverage.js` creates the route-by-route CSV and JSON inventory.
- Page identifiers are validated against a safe slug grammar before Blob document
  access.

### Already implemented before this phase

- Admin login, secure session cookie, scrypt password hashing, optional TOTP,
  login rate limiting and CSRF request header.
- Server-side HTML sanitisation and safe URL validation.
- Page SEO editing, global navigation/footer/contact/location/appearance controls.
- Media upload, metadata editing, public approval, private delivery and audit logs.
- Gallery route, categories, filtering, lazy loading, lightbox and video controls.

### Partially implemented / requires staging verification

- Individual sentence editing: paragraph and rich-text element fields are editable
  individually; sentence spans inside a single rich-text paragraph are not yet
  separate database fields.
- Card-level add/delete controls: cards can be edited as indexed links/text/images,
  but there is not yet a schema-driven card collection editor for every block type.
- Header logo image and typography are not fully exposed as structured global fields.
- Role names exist in the requested design but the current deployment still uses the
  existing single administrator credential model; authenticated role E2E is pending.
- The generated HTML remains the SEO fallback. Normal content publication does not
  require a build, but new route creation and sitemap expansion still use the build
  registry.

### Blocked / not honestly claimable from this environment

- Full 169-page edit/publish/restore browser test requires a safe Blob-backed staging
  account and administrator credentials.
- The supplied local CMS verification stopped at login because no valid password was
  available; this was not bypassed.
- Production storage, cache propagation and Vercel environment configuration were
  not verified and no deployment was made.

## Migration command

After building and configuring a staging Blob token:

```text
node scripts/migrate-pages.js
node scripts/content-coverage.js
```

The migration is idempotent: existing published content and drafts are preserved.
Run it first against a staging Blob prefix, not production.
