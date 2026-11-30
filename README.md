# Rifat Hossain — Portfolio

A single-page Next.js portfolio using the existing Axion-inspired orange, white and fluted-glass design, populated with content from [Rifat’s previous Webflow portfolio](https://rhr-portfolio.webflow.io/).

## Local development

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run dev -- --port 3001` if another app is using port 3000.

## Validation

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright runs the production build on port 3137. It verifies both desktop and mobile: section coverage, local images, all nine project/template dialogs, case-study content and external links, keyboard tabs, service accordions, mobile navigation and reduced motion. Screenshots are written to `test-results/`.

## Content

- `data/portfolio.json`: imported identity, bio, projects, full case studies, services, process, career, education, tools, resume and contact links.
- `data/assets.json`: source URL → local asset mapping, including cropped project previews.
- `app/page.tsx`: single-page sections and interactions. No Webflow scripts, styles, tracking or dependencies are loaded.
- `app/globals.css`: current design, responsive layouts and shader fallback.
- `components/hero-shader.tsx`: browser-only shader; a CSS fallback remains available when WebGPU is unavailable or reduced motion is enabled. Shader telemetry is disabled.
- `public/images/portfolio/`: locally stored source assets and project previews.

Contact buttons open the original WhatsApp destination. Email, LinkedIn, resume, live sites and Webflow marketplace listings retain the original destinations. There is no contact form, email backend or analytics.

See `MIGRATION.md` for section mapping and treatment of hidden source content.

## Refresh source content

These scripts are development utilities; they are not used by the running site.

```sh
curl -L --fail https://rhr-portfolio.webflow.io/ -o /tmp/rhr-portfolio.html
node scripts/import-webflow.mjs /tmp/rhr-portfolio.html
node scripts/download-portfolio-assets.mjs
```

The importer parses HTML in a detached document without executing source scripts. Review the imported content and rerun validation after a refresh.

## Production

```sh
npm run build
npm run start
```

The only portfolio page is `/`. Project details open in accessible dialogs on the same page.
