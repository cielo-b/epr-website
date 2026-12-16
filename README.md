# EPR public website

The public website of the Presbyterian Church in Rwanda (Eglise Presbytérienne au Rwanda), meant to replace the WordPress site at epr.rw.

It holds no content of its own. Everything shown (pages, news, departments, presbyteries, partners, photo albums, contact details) is written in the **Website** section of the EPR system (`epr-frontend`), stored by `epr-backend`, and read from its public endpoints (`/api/public/site/…`). Figures such as the number of parishes and members are counted live from the church register; only totals leave the system, never names.

## Languages

Every page exists in Kinyarwanda (`/rw`), English (`/en`) and French (`/fr`). Visitors arriving at `/` go to the language their browser asks for, else Kinyarwanda. A text not yet written in a language shows the English (or any written) version with a short notice.

## Running it

```bash
cp .env.example .env.local   # addresses of the API, this site and the admin
npm ci --ignore-scripts
npm run dev                  # http://localhost:4002
```

The API must list this site's address in `CORS_ORIGINS` so the contact and newsletter forms can post to it.

## Content

- Edit everything in the EPR system: **Administration → Website** (system administrator, Synod leadership, or anyone given the WEBSITE permission, e.g. a Synod worker acting as communications officer).
- Changes appear on the site within a minute.
- Starter outline for an empty site: `npm run seed:website` in `epr-backend`.
- Moving the old site's posts and pages: export them from the old WordPress admin (Tools → Export → All content), then in `epr-backend` run `npm run import:wordpress -- export.xml`. They come in as drafts to check and publish; add `--publish` to publish them directly.

## Deploying

`npm run build` produces `.next/standalone`, a self-contained Node server:

```bash
npm ci --ignore-scripts && npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
cd .next/standalone && PORT=4002 node server.js
```

Set `EPR_API_URL` (API address seen from the server), `NEXT_PUBLIC_EPR_API_URL` (seen from browsers), `NEXT_PUBLIC_SITE_URL` (this site's public address, for links and the sitemap) and `NEXT_PUBLIC_ADMIN_URL` (the staff sign-in link in the footer) at build time.
