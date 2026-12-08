# Mountain Innovation website

The brochure site for **Mountain Innovation** (build on solid ground), served at
[mountainin.com](https://mountainin.com). Mountain Innovation is a division of
Carefree Investments LLC.

Static [Astro](https://astro.build) site, deployed to GitHub Pages from
`mountainino/mountainino.github.io`.

## View the site locally

You need Node 22.22 or newer (`.nvmrc`); the floor is the engine requirement of the
pinned Astro 7.4.1. Check yours with `node -v`.

From the folder that contains `package.json`:

```bash
npm ci            # install dependencies (first time, and after they change)
npm run dev       # start the local dev server
```

Open <http://localhost:4321/>. The page updates as you edit. Press `Ctrl+C` to stop.

To see the site exactly as it will be deployed, build it and serve the result:

```bash
npm run build     # static build into dist/
npm run preview   # serve dist/ at http://localhost:4321/
```

If a command returns to the prompt and leaves the server running in the background,
stop it with `npx astro preview stop` or `npx astro dev stop`. If port 4321 is busy,
use the address the command prints.

## Other commands

```bash
npm run check     # astro check (types + templates)
npm run brand     # regenerate favicon, touch icon, OG image and the on-dark logo
```

## Where things live

| What | Where |
|------|-------|
| All names, phone numbers, services, founder credentials, legal-entity wording | `src/data/site.ts` |
| Pages (`/`, `/hardware/`, `/software/`, `/about/`, `/contact/`, 404) | `src/pages/` |
| Layout, header, footer, shared components | `src/layouts/`, `src/components/` |
| Design tokens (black / white / `#FFCC00` only) | `src/styles/global.css` |
| Source logo and generated on-dark variant | `src/assets/` |
| Favicon, OG image, `CNAME`, `robots.txt` | `public/` |

Pages read every name, number and service from `src/data/site.ts`, so copy changes
happen there. The `legal` group holds the parent-company wording; when Mountain
Innovation becomes its own company, that group is the only thing to change.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with
`withastro/action` and publishes with `actions/deploy-pages`.

One-time setup in GitHub and DNS:

1. Repository **Settings → Pages → Source: GitHub Actions**.
2. Custom domain `mountainin.com` (the build ships `public/CNAME`), then
   **Enforce HTTPS** once the certificate is issued.
3. DNS: apex `A`/`AAAA` records to GitHub Pages, and `www` as a CNAME to
   `mountainino.github.io`.
