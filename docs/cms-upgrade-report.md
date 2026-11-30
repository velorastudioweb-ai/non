# CMS upgrade implementation report

## Scope delivered

This upgrade extends the existing Vercel Blob-backed CMS rather than replacing the
static editorial build or changing existing URLs. The canonical public route
`/gallery/` is now a dynamic, approval-gated image and video gallery. The existing
`/admin/` CMS can upload image/video assets, edit metadata, approve assets for public
use, and manage gallery publication.

## Content coverage

| Measure | Count |
| --- | ---: |
| Canonical public pages | 169 |
| Generated page sections | 685 |
| Existing doctor profiles | 10 |
| Existing redirect stubs | 37 |
| Approximate authored editable values in the source registry | 10,847 |

The count is generated from `build/structure.js`; it is an inventory of authored
values, not a claim that every HTML character is a separate CMS field. The existing
visual editor overlays individual section fields and preserves the original
source content as the fallback.

## Files added

- `api/qh/gallery.js` — public published/approved gallery feed.
- `public/assets/css/media-gallery.css` — responsive gallery styles.
- `public/assets/js/media-gallery.js` — filters, categories, lazy loading and load-more.
- `.env.example` — deployment variable names without secrets.
- This report.

## Files modified

- `api/_qh/actions.js` — media type/metadata/public-approval validation and upload support.
- `api/qh/file/[...name].js` — private media is not streamable unless approved.
- `build/assets.js` — bundles gallery assets.
- `build/gen.js`, `build/templates.js`, `build/structure.js` — route, navigation and rendering.
- `build/serve.js` — local gallery API routing.
- `build/restructure-qa.js` — route and navigation assertions.
- `public/admin/admin.js` — media approval, video upload and gallery approval controls.
- `vercel.json` — gallery function configuration.

## Storage and security model

The project already uses private Vercel Blob storage. Large binaries are not put in
Git or database records. New uploads default to private. The public API only returns
items marked both `published` and `publicApproved`; the file proxy applies the same
approval check. Draft content is served only to a valid CMS session through the
existing authenticated endpoint. Existing CSRF header checks, session cookies,
rate-limited login, password hashing, optional TOTP, sanitisation and audit logging
remain in place.

## Setup

1. Configure `BLOB_READ_WRITE_TOKEN` in the deployment environment.
2. Run `node scripts/setup-admin.js` on the deployment host to create or rotate the
   administrator; never commit credentials.
3. Build with `npm run build` or the configured Vercel build command.
4. Sign in at `/admin/`, upload media, edit alt text/captions, and explicitly mark
   only reviewed assets as **Approved for public use**.
5. Add approved assets to the gallery and use **Save & publish**.

## Verification executed

- `node --check` passed for the changed JavaScript files.
- `npm run build` passed: 170 generated HTML files including `/gallery/`.
- `npm run qa` passed: 0 errors, 0 warnings; image, links, route migration and
  canonical structure checks passed.

## Not verified in this environment

- Production Blob connectivity and real upload/playback, because deployment
  credentials are not available in the repository.
- Authenticated browser E2E, password reset, TOTP, and publish propagation against
  a deployed environment, because no administrator credentials were available.
- Supabase migrations are intentionally not added: the existing project uses private
  Vercel Blob documents and the requested upgrade is implemented on that compatible
  storage architecture.

## Remaining production actions

- Configure and verify deployment environment variables.
- Run authenticated browser checks with a non-production test account.
- Review each clinical/sensitive asset and record publication approval before marking
  it public.
- Deploy only after owner approval; no production deployment was performed here.
