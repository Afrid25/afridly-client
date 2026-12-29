# Client 10: products, services, rest of home

**Goal.** Products and services come from one place and show their true status.
**Read first:** [pages](../pages.md), [motion](../motion.md) 4 to 6.
**Needs:** 09. O7 is answered: business websites, and custom web applications.

The product page gets the newsletter form in C07. Until then it has a "Contact us" button.

## Build

`src/content/products.js` and `services.js`, `StatusTag`, `ProductCard` (with the beUI tilt), `SectionHeading`, `Reveal`, `/products`, `/products/[slug]`, `/services`, and the remaining home sections.

## Steps

**C10.1** Commit: `add product list and details with status`

**C10.2** Commit: `add services page`

**C10.3** Commit: `show product, services and how we work on home`

**C10.4** Commit: `add contact band to home`

## How to test

- Change a status in `content/products.js`: every place that shows it changes.
- An unknown slug gives 404.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not write a price, date or screenshot that is not real.
