# alexpitcher.co.uk

Alex Pitcher's website: work, every personal project, screenshots, home infrastructure and a blog.

## Run locally

Node.js 22 LTS recommended.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To build and check the site:

```sh
npm test
```

That builds the site, starts it on a local port, and checks every page, image, internal link and old address.

## Make changes

Adding a page? Run the site and open `/example/`. It shows every reusable block, and its code is in `src/site/example.tsx`. [AGENTS.md](AGENTS.md) has the steps.

- `src/site/projects.ts`: every project, in the order the sidebar shows them. Add an entry and its page, sidebar link and search all follow.
- `src/site/deep.ts`: the longer part of each project page, in topics. The code it shows is in `src/site/projectcode.ts`, word for word from each project.
- `src/site/content.ts`: blog posts, the "Lately" list, infrastructure, and the RailwayLink page's text.
- `src/site/media.ts`: screenshots and captions. Sources are in [docs/screenshots.md](docs/screenshots.md).
- `src/site/lab.ts`: the words on the Infrastructure page, laid out by `src/site/labpage.tsx`.
- `src/site/home.tsx` and `src/site/pages.tsx`: page layouts.
- `src/site/shell.tsx`: the project sidebar, header and footer. Hiding the sidebar is remembered in the browser under `project-index`.
- `src/site/coverflow.tsx`: the Cover Flow at the top of the homepage. Add a project by adding a sleeve. `src/site/flip.ts` turns the front sleeve over into the project's page.
- `src/css/site.css`: all styles. The site follows the device's light or dark setting. Colours that change are the variables at the top of the file, and each page header's dark version is in `DARK` in `src/site/pages.tsx`. The homepage swaps some daytime pictures for night ones too (`night` in `src/site/home.tsx`).
- `src/pages/sitemap.xml.ts` and `src/pages/feed.xml.ts`: the sitemap and the blog's RSS feed. Both fill themselves from the files above.
- `next.config.js`: redirects from old addresses.

No CMS, model API, third-party font request or live infrastructure connection is needed. The fonts, Gabarito and Instrument Sans, are in `src/fonts` under the SIL Open Font License.

Keep claims about a project in line with its own evidence. Never publish internal topology, credentials, customer information or live control endpoints. Use real screenshots only.

## Deploy

Netlify builds `main` with `npm run build` and puts it live. The Takeback subdomain is deployed separately.
