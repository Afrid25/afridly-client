# Client 12: privacy, error pages, SEO

**Goal.** The site is honest about data and easy to find.
**Read first:** [pages: privacy to SEO](../pages.md), and `afridly-server/docs/data-model.md`.
**Needs:** 11, O6.

## Build

`/privacy`, `not-found.js`, `error.js`, `sitemap.js`, `robots.js`, `opengraph-image.js`, title and description per page.

## Steps

**C12.1** Commit: `add privacy page`

**C12.2** Commit: `add not found and error pages`

**C12.3** Commit: `add page titles, sitemap and share image`

## How to test

- The privacy page matches what the server really stores.
- Each page has its own title, description and share image.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not put the newsletter pages in the sitemap.
