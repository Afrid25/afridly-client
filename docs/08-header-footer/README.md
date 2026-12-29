# Client 08: header, menu, footer

**Goal.** Every page can be reached from every page.
**Read first:** [pages: shared](../pages.md#shared), [motion](../motion.md) 7 and 13.
**Needs:** 06, 07 (newsletter form in the footer).

## Build

`src/components/layout/`: `Header`, `MobileMenu`, `Footer`, `Container`, and a "Skip to content" link.

## Steps

**08.1** Commit: `Add header, mobile menu and footer`

## How to test

- The menu works by mouse, touch and keyboard.
- Escape closes it, and focus goes back to the button.
- The page behind the open menu does not scroll.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not link to a page that does not exist yet.
