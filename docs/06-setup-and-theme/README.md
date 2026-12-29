# Client 06: setup and theme

**Goal.** BoardUI components show in our ink and lime theme.
**Read first:** [overview](../overview.md), [design system](../design-system.md).
**Needs:** the existing JavaScript Next.js project.

## Build

In `afridly-client`:

```bash
npx boardui@latest init
npx boardui@latest add button input textarea checkbox toast dropdown drawer
npm install zod
```

1. Everything BoardUI wrote must be under `src/`, so `@/` works. Move it if not.
2. BoardUI files are `.tsx`. Leave them. If the command fails or insists on TypeScript, copy the same files from the public repository `github.com/BoardUI/boardui` (MIT) into the same places under `src/`, and keep its license text. Do not convert the project. Known links between files: drawer needs modal and spinner; toast needs notification and the `motion` package.
3. Remove `src/app/globals.css`. Import `@/styles/globals.css`, then `@/styles/afridly.css`.
4. Load Inter. Set `lang="en"` on `<html>`. No `dark` class: the site is light only.
5. Keep the `AGENTS.md` that Next.js made here. BoardUI's `init` adds its own AI rules to it and to `.cursor/`: undo both.
6. `.env.example` is already here. `.gitignore` hides every `.env*` file, so add the line `!.env.example` below `.env*`. Never open or commit `.env.local`.

## Steps

**C06.1** Commit the changed docs first. Commit: `add planning docs for each step`

**C06.2** Remove the starter page and icons, commit `.env.example`, add a plain heading. Commit: `remove starter content and add env example`

**C06.3** BoardUI files and their packages. Commit: `add boardui components`

**C06.4** Ink and lime colors, Inter, and the icons from `public/brand/` in the page metadata. Commit: `set brand colors and font`

**C06.5** Ink text on the lime primary button (see [design system](../design-system.md#colors)), button sizes for touch, `TextLink`, `/ui-preview`. Commit: `adapt the buttons to brand styles and touch size`

## States

Button and link: normal, hover, focus, disabled. Primary, secondary, link button, text link. At least 44 px high on touch, and the same width in every state.

## How to test

- `/ui-preview` shows every button type and state, fields, an error field, a checkbox and a toast in ink and lime. No blue is left, and the primary button text is ink in every state. It answers 404 in production, and step 13 deletes it.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not install shadcn/ui or another component library.
