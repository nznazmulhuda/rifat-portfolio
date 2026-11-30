# Axion Studio

A responsive, single-page design studio portfolio built with Next.js App Router, TypeScript, Tailwind CSS 3.4, Lucide and Shaders. Based on the supplied Axion Studio creative brief, with additional services, process, journal, FAQ and contact sections.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Playwright starts the production build on port 3137 and checks desktop and mobile layouts, dialogs, accordions, navigation, reduced motion and the email brief flow. Run the build before tests.

## Content and configuration

- `app/page.tsx`: section content, project data, journal articles, FAQs and contact address.
- `app/globals.css`: responsive layout, hover animations and static shader fallback.
- `components/hero-shader.tsx`: the supplied shader stack. Loaded only in the browser; reduced-motion users see a static background. Unsupported GPUs retain the CSS fallback.
- `public/images`: locally stored studio imagery from the supplied brief.
- Project videos are streamed from the supplied CloudFront URLs. Text-based project art remains available if playback fails or motion is reduced.

The contact form validates a brief and opens the visitor's email client using `mailto:`. It does not send or store submissions. Replace `hello@axion.studio` with the real recipient before publishing, or connect an email service.

Project claims, partner badge and availability text originate from the supplied creative brief. Treat them as sample content and verify or replace them before using this site for a real business. Case studies are identified as concept showcases. Journal articles are original sample editorial content. No analytics or tracking is configured; shader telemetry is disabled.

## Production

```sh
npm run build
npm run start
```

This repository contains a single page at `/`. All navigation stays on that page; project and journal details open in accessible native dialogs.
