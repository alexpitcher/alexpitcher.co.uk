# alexpitcher.co.uk

Alex Pitcher's personal engineering portfolio: professional experience, selected projects, independent infrastructure research and engineering notes.

## Run locally

Node.js 22 LTS recommended.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To build and check the site:

```sh
npm run build
npm start
npm test
```

The test command builds and starts a local production server itself; it does not require a server already running.

## Make changes

- `src/portfolio/content.ts` — project descriptions, status, evidence, notes and lab layers. Add a unique slug for a new project or note; static routes are derived from this file.
- `src/pages/[[...slug]].tsx` — homepage, navigation and page layouts.
- `src/portfolio/visuals.tsx` — conceptual project graphics.
- `src/css/portfolio.css` — responsive design system and diagrams.
- `next.config.js` — redirects for old URLs.

The old starter-template CMS content and placeholder pages are retired; they remain available through Git history. No CMS, model API, third-party font fetch or live infrastructure connection is required. Update maturity claims against each project's actual evidence. Never publish internal topology, credentials, customer information or live infrastructure control endpoints. Replace conceptual graphics with actual sanitised photographs or screenshots when available.

## Deploy

The existing Netlify site builds with `npm run build`. Push a branch and review the deploy preview before merging to main. The Takeback subdomain is deployed separately; no domain or DNS changes are needed here.
