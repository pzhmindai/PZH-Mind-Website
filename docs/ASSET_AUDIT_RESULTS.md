# PZH Mind asset audit

Audit date: 2026-12-20

## Verified findings

The Base44 media-library listing for app `6ac7867843f4886b14440692` returned nine entries:
- Three image assets (one uploaded portrait and two generated brand/background images).
- Six CSV exports for app entities. These are data exports, not website media, and must stay out of the public website repository.

The three image URLs under `media.base44.com` returned HTTP 200 on 2026-12-20:
- `d88b22c80_file_000000006e7c6243b1fde1c68f0d5aab.png` — founder portrait; actual file is PNG, 1024×1536.
- `998c711bd_generated_image.png` — hero/page background; actual file bytes are JPEG, 1024×1024, despite the `.png` suffix and image/png response header.
- `b3f63f82f_generated_image.png` — golden logo; actual file bytes are JPEG, 1024×1024, despite the `.png` suffix and image/png response header.

The following representative external assets also returned HTTP 200 on 2026-12-20:
- Primary PZH wordmark served from the Base44 app-files endpoint (`base44.app/api/apps/.../files/mp/public/...`).
- About-page hero artwork served from the same Base44 app-files endpoint.
- Generic fallback image served from `static.wixstatic.com`.

## Important boundaries

- No image files have been copied into this repository yet.
- No image URLs or source code references have been changed.
- The six CSV exports were not copied; they may contain application data and are not static assets.
- A follow-up scan extracted all 31 unique image URLs referenced by `brand.js`, `logos.js`, and the shared image fallback component. All 31 returned HTTP 200 after following redirects on 2026-12-20, with image content types. This confirms reachability for the references in those three files; it does not yet verify every downloaded file's signature, dimensions, or licensing.
- A successful HTTP response proves current reachability, not ownership/licensing or long-term availability.

## Next safe steps

1. Enumerate every image URL referenced by the source, preserving the original labels and intended usage.
2. Check status, content type, actual file signature, dimensions, and file size for each candidate.
3. Confirm that each candidate is approved for repository storage; exclude personal exports and unrelated media.
4. Copy approved assets to `public/assets/` in a reviewed change and update references only after local copies are verified.
5. Keep Base44 SDK, authentication, entities, and backend functions as explicit runtime dependencies until a separate migration is designed and tested.

Production deployment and changes to `pzhmind.ir` remain out of scope.
