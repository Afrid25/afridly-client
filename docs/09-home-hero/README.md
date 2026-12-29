# Client 09: home hero

**Goal.** A visitor understands in seconds what Afridly builds.
**Read first:** [pages: home](../pages.md#home-), [design system](../design-system.md) (Glass, Hero backdrop), [motion](../motion.md) 1 to 3.
**Needs:** 08.

## Build

`src/components/sections/Hero.jsx`: centered text, and below it the dashboard panel made in code, with the visible label "Concept preview". The panel follows the Glass CRM idea: sidebar, greeting, attendance as one large number, thin progress bars, a short class list.

## Steps

**C09.1** Text, buttons, light sweep. Commit: `add home hero with headline and main actions`

**C09.2** Commit: `add concept preview panel to the hero`

**C09.3** Commit: `add calm entrance motion to the hero`

## How to test

- The headline shows with JavaScript off.
- Nothing jumps while the page loads.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not hide the headline at the start of the animation.
- Do not show invented numbers as real results.
