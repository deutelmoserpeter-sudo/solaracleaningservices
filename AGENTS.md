# Daylily Home Cleaning

## Project Overview

Daylily is a single-page marketing website for a residential cleaning company. It is built with TanStack Start, React, TypeScript, and Netlify, with a custom responsive design and a Netlify-powered quote form.

## Architecture

- `src/routes/index.tsx` contains the full landing page, navigation, service content, FAQ interaction, mobile menu, and quote form submission logic.
- `src/routes/__root.tsx` defines the HTML shell, SEO metadata, global stylesheet, and font resources.
- `src/styles.css` contains the complete visual system, responsive layouts, motion, and component styling.
- `public/images/` contains local photography used by the page.
- `public/__forms.html` is the hidden static form Netlify requires to register the React-rendered quote form at build time.
- `src/router.tsx` initializes TanStack Router.
- `src/routes/request-a-quote.tsx` is the personal quote form (`quote-request`). `netlify/functions/submission-created.mts` emails each request to the business; update its field list when form fields change.

## Coding Conventions

- Use TypeScript and functional React components.
- Keep page sections accessible with semantic HTML, labels, alt text, and visible focus states.
- Store shared colors, fonts, and theme values as CSS custom properties in `src/styles.css`.
- Prefer existing CSS classes over introducing a second styling system.
- Use Lucide icons rather than emoji or text symbols for interface actions.
- Keep all layouts responsive at the existing `980px` and `680px` breakpoints.

## Netlify Forms

The quote form posts URL-encoded data to `/__forms.html`. The form name and every field must stay synchronized between `src/routes/index.tsx` and `public/__forms.html`. If a field is added or renamed, update both files.

## Non-Obvious Decisions

- Photography is stored locally to avoid runtime dependence on third-party image URLs.
- The design takes inspiration from warm, editorial cleaning brands without copying the reference company's identity or content.
- The phone number, email address, service area, and company name are polished placeholders and should be replaced with the owner's real business details before launch.

- Page URLs never end in a slash. `src/server.ts` permanently redirects slash URLs, so links, canonicals, structured data, and `public/sitemap.xml` must all use the no-slash form. Mixing the two caused Google indexing problems.
- Unknown service and article slugs throw `notFound()` so they return a real 404.
- City pages live in `src/data/locations.ts`, with matching entries required in `src/data/locationDetails.ts` and `src/data/locationExtras.ts`, and render at `/service-areas/<slug>`. By the owner's request they stay out of the header and footer; the Service Areas page links to them so they can be crawled. Keep each city's content distinct, and add new cities to `public/sitemap.xml`.
- Every service needs an entry in `src/data/serviceGuides.ts`, and every article needs one in `src/data/blogExtras.ts` and `public/sitemap.xml`.

## Commands

- `pnpm dev` starts local development.
- `pnpm build` creates the production build.

