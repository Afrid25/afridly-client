# Client 06: setup and theme

**Goal.** BoardUI components show in our navy theme.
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
2. BoardUI files are `.tsx`. Leave them. If the command insists on TypeScript, stop and tell the owner.
3. Remove `src/app/globals.css`. Import `@/styles/globals.css`, then `@/styles/afridly.css`.
4. Load Inter. Set `lang="en"` and `class="dark"` on `<html>`.
5. Keep the `AGENTS.md` that Next.js made here. Add `.env.example`.

## Steps

**06.1** Commit: `Set up the website with BoardUI and our navy theme`

## How to test

- A temporary page shows buttons, fields, an error field and a toast in navy colors.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not install shadcn/ui, beUI or another component library.
