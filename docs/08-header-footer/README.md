# Client 08: header, menu, footer

**Goal.** Every page can be reached from every page.
**Read first:** [pages: shared](../pages.md#shared), [motion](../motion.md) 7 and 13.
**Needs:** 06. It may be done before 07: leave the newsletter form out of the footer, and add it in step 07.

## Build

`src/components/layout/`: `Header`, `MobileMenu`, `Footer`, `Container`, and a "Skip to content" link.

Also make simple pages for `/products`, `/services`, `/work`, `/about`, `/contact` and `/privacy`, with only a title and one true sentence, so no link is broken. Later steps fill them.

The Products menu reads `src/content/products.js`. Create that file here with the first product from `pages.md`. Until step 10 makes the product pages, its link goes to `/products#school-management`.

The menu rows are real links with BoardUI's row styles, because BoardUI's own rows are buttons and cannot open in a new tab.

## Steps

**C08.1** `content/site.js`, `content/products.js` and the simple title pages. Commit: `add page routes and site content files`

**C08.2** `Container`, `Header` with the products menu, skip link. Commit: `add floating header with products menu`

**C08.3** `MobileMenu`. Commit: `add mobile menu`

**C08.4** `Footer`. Commit: `add footer with page and social links`

## States

| State | Show |
|---|---|
| Mobile | Logo and menu button, `rounded-2xl` |
| `md` and up | Logo, links, "Contact us", `rounded-3xl`. If the links do not fit at 768 px, keep the mobile menu until `lg` |
| Scrolled | Narrows to 960 px on desktop, more solid background, soft shadow. Same height |
| Current page | Weight and underline, plus `aria-current="page"` |
| No social links given | Leave that part out. No placeholder icons |

## How to test

- The menu works by mouse, touch and keyboard.
- Escape closes it, and focus goes back to the button.
- The page behind the open menu does not scroll.
- The rounded header does not cover a title when a link jumps to a section (`scroll-padding-top`).
- Text behind the header never makes its links hard to read.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not link to a page that does not exist yet.
