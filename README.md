# Tree House Maputo website

A bilingual (English and Portuguese) restaurant website built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons. Every page is static. There is no database or backend: reservations and event enquiries open in WhatsApp.

- To change dishes, prices, hours or photos, read [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md).

## Run it

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first load compiles the page and can take up to a minute.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run build:static` | Static version in `out`, for GitHub Pages |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Check types |
| `npm run lint` | Check code quality |

## Environment variables

Copy `.env.example` to `.env.local`, or set this in your hosting dashboard.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | In production | Public address without a trailing slash, for example `https://www.example.com`. Used in canonical links, the sitemap, robots.txt and social previews. It is read at build time, so rebuild after changing it. |

On Vercel, the project's production domain is used if the variable is missing. Google Maps, WhatsApp and the Instagram embeds need no keys.

## Deploy

**GitHub Pages (current):** every push to `main` runs `.github/workflows/deploy.yml`, which builds the static version and publishes it. In the repository, **Settings > Pages > Source** must be set to **GitHub Actions**. The address is filled in automatically, including for a custom domain, so no variable is needed. After changing the domain, run the workflow again from the Actions tab.

**Vercel:** push the folder to a Git repository, import it at vercel.com, add `NEXT_PUBLIC_SITE_URL`, and deploy. The defaults are correct.

**Any Node.js server:** run `npm ci`, `npm run build`, then `npm run start -- -p 3000` behind a reverse proxy with HTTPS. Set the variable before building.

**Any static host:** run `npm run build:static` with `NEXT_PUBLIC_SITE_URL` set, plus `BASE_PATH` (such as `/treehouse`) if the site lives in a subfolder. Upload the `out` folder.

After launch, submit `https://your-domain/sitemap.xml` in Google Search Console.

## Structure

```
src/
  app/
    [lang]/             Pages: home, about, menu, gallery, events, reservations, contact
    global-not-found.tsx
    globals.css         Colours, type scale and shared styles
    robots.ts  sitemap.ts  icon.svg
  components/           Navbar, Hero, MenuSection, Gallery, ReservationForm, ...
  data/                 restaurant.ts, menu.ts, images.ts, gallery.ts, instagram.ts
  i18n/                 config.ts (languages), en.ts, pt.ts (all wording)
  lib/                  whatsapp.ts, seo.ts, utils.ts, fonts.ts, page.ts
public/images/          Photographs
docs/                   Guides for the restaurant
```

English has no prefix (`/menu`). Portuguese uses `/pt` (`/pt/menu`). The mapping is in `next.config.ts`. A new page folder must also be added to `PAGES` there and to `pagePaths` in `src/lib/seo.ts`.

## Add a language

1. Add its code to `locales` and `localeMeta` in `src/i18n/config.ts`.
2. Copy `src/i18n/en.ts` to a new file, translate it, and register it in `src/i18n/index.ts`.
3. Run `npm run typecheck`. It lists every dish, photo and text still missing that language.
