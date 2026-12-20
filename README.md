# PZH Mind Website

Independent source repository for the PZH Mind website, exported from the active Base44 application.

## Current source baseline

- Source platform: Base44 app `6ac7867843f4886b14440692`
- Exported application code: `src/`, `base44/`, and root build/configuration files
- Runtime currently remains on Base44. This repository is a source-control mirror and is **not yet connected to production hosting**.
- The Base44 GitHub integration is unavailable on the current Base44 plan. A push to this repository does **not** automatically update Base44 or `pzhmind.ir`.

## Local development

1. Install Node.js and npm.
2. Run `npm install`.
3. Authenticate with Base44 CLI using `base44 login`.
4. Link this checkout to the Base44 app using `base44 link`.
5. Use `base44 dev` for local frontend + backend development.

Do not use `base44 dev --remote` for experiments: that mode can write to live production data.

## Controlled release policy

1. Create a feature branch.
2. Make changes and run `npm run build` (and `npm run lint` where practical).
3. Review the diff and test a preview/staging deployment.
4. Obtain explicit approval before publishing to the live Base44 app or changing DNS/production hosting.

No production deployment is performed by this repository at this time.

## Repository hygiene

- Do not commit `.env*`, access tokens, private keys, user exports, resumes, customer records, or personal archives.
- `brand_tmp/`, exported CSV files, ZIP archives, and personal resume material are intentionally excluded from this repository.
- Keep project-specific code and history here; use `PZH_MASTER_HUB` for cross-project governance and status records.
