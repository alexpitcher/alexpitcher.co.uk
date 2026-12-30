# Working on alexpitcher.co.uk

Read [README.md](README.md) for where things live.

## Add a page

- **A project:** add an entry to `src/site/projects.ts`. Its page, links and sitemap entry follow. Add its longer topics to `src/site/deep.ts`, and any code to `src/site/projectcode.ts`, copied word for word, with “…” where lines are left out.
- **A blog post:** add an entry to `posts` in `src/site/content.ts`. Its sections can hold paragraphs, code, tables and screenshots, the same as `src/site/deep.ts`. Its page, links, feed and sitemap entry follow.
- **Anything else:**
  1. Read `src/site/example.tsx`. It has every reusable block on the site, and each block's text says when to use it. Run `npm run dev` and open `/example/` to see them.
  2. Write the page in `src/site/pages.tsx`, copying the blocks you need. Start with `Field`, then one `<main id="main">`.
  3. Add its address to `routes` in `src/pages/[[...slug]].tsx`, and to `src/pages/sitemap.xml.ts`.
  4. If it belongs in the menu, add it to `NAV` in `src/site/shell.tsx`.

Before you push, look at the page on a wide screen and a phone, in light and dark, then run `npm test`. It checks every page that gets built, so a new page needs no change to the script. Pushing to `main` publishes the site.

## Rules

- Reuse a block before making one. If you do make one that other pages could use, add it to `src/site/example.tsx`.
- Use the colour variables at the top of `src/css/site.css`. Header colours need a dark version in `DARK`, in `src/site/projects.ts`.
- Real screenshots only, with their source in `docs/screenshots.md`. No drawn icons or illustrations.
- Don't guess or invent facts, figures, dates or qualifications. If something can't be confirmed, leave it out or ask Alex.
- Never publish private infrastructure details, credentials, or employer or customer information.
- Write plainly. No marketing language.
- Networking and infrastructure come before Minecraft wherever projects are listed.
