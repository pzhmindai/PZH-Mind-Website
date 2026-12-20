# Asset and runtime dependencies

This inventory was checked against the Base44 source on 2026-12-20.

## External image hosts currently referenced by source

- `base44.app/api/apps/6ac7867843f4886b14440692/files/mp/public/...` — PZH wordmark and hero artwork in `src/lib/brand.js`.
- `media.base44.com/images/public/6ac7867843f4886b14440692/...` — background artwork, golden logo, and founder portrait in `src/lib/brand.js`.
- `static.wixstatic.com/media/...` — generic fallback image in `src/components/ui/image.jsx`.

These assets have not yet been copied into this repository. A successful Vite build does not verify that the remote images remain reachable. Keep the existing URLs unchanged until local copies are acquired, checked, and approved for replacement.

## Runtime dependencies

- The app imports the Base44 SDK and uses Base44 authentication, data entities, and backend functions.
- This repository is a source mirror with a verified build. It is not a standalone deployment.
- No production host, preview host, DNS record, or automatic Base44-to-GitHub sync has been configured by this work.

## Next verification tasks

1. Obtain copies of each referenced asset through an authorized export/download route.
2. Check image dimensions, file types, and licensing/ownership.
3. Add approved assets under a dedicated path (for example `public/assets/`) and update references only in a reviewed change.
4. Decide whether to retain Base44 as the backend or plan a separate backend migration.
5. Configure a preview deployment and test auth, forms, data, and backend functions before any production change.
