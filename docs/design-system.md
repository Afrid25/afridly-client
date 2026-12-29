# Design system

## Character

Calm, precise, premium. Dark navy, large clear type, one blue. If an effect does not help the visitor understand or act, leave it out.

Ideas taken from the references (never their code, images or text):

| Reference | What we take |
|---|---|
| Glancer | Big headline, much empty space, pill navigation, one accent |
| Glass CRM | Glass panel look in the hero |
| BoardUI | All real components |
| beUI, Kobra, Libraries.dev | Motion ideas only. Not installed |

Do not copy Kobra code: its pricing page says free components are for personal use, while its terms allow commercial use.

## Colors

Written as overrides of BoardUI tokens in `src/styles/afridly.css`, imported after `globals.css`. `<html>` always has the class `dark`.

```css
.dark {
  --color-background-full: #0A1020;
  --color-background-secondary-default: #0E1628;
  --color-background-primary-default: #121A2E;
  --color-text-primary: #F1F5F9;
  --color-text-secondary: #A3B1C6;
  --color-text-tertiary: #8291A8;
  --gradient-button-primary-default: linear-gradient(#2563EB, #2563EB);
  --gradient-button-primary-hover: linear-gradient(#1D4ED8, #1D4ED8);
  --gradient-button-primary-active: linear-gradient(#1E40AF, #1E40AF);
  --afridly-cyan: #22D3EE;
  --afridly-glass: rgb(18 26 46 / 0.72);
  --afridly-glass-border: rgb(255 255 255 / 0.10);
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Contrast, calculated (4.5 is the minimum for normal text):

| Pair | Ratio |
|---|---|
| Primary text on page | 17.3 |
| Secondary text on card | 8.0 |
| Tertiary text on card | 5.4 |
| White on primary button | 5.2 |
| Cyan on page | 10.5 |
| `#2563EB` as text on page | 3.7, **fails** |

Why the overrides matter: BoardUI's own dark tertiary text would be only 2.4 on our navy, and its default button gradient starts with a blue where white text is about 3.8.

Rules:

- About 60% background, 30% surfaces, 10% blue and cyan.
- Blue `#2563EB` is for filled buttons, never for text. Links use primary text with an underline.
- Cyan is a small highlight: a line, a dot, one chart line. Never a large area.
- Green means success, red means error, nothing else.
- Use tokens in components (`bg-background-primary-default`), never raw hex or `gray-500`.

## Gradient

One place only: a soft blue to cyan glow behind the hero panel, low opacity. Buttons stay one solid color.

## Glass

Use on: header after scrolling, hero panel, mobile menu. Nowhere else.

```css
background: var(--afridly-glass);
border: 1px solid var(--afridly-glass-border);
backdrop-filter: blur(14px);
```

- Never behind forms, long text or tables.
- At most two blurred areas visible at once.
- Without `backdrop-filter` support, use the solid card color.
- Never animate the blur. Never tilt a blurred element.

## Type

Inter through `next/font/google`, variable `--font-inter`. Use BoardUI type utilities, never `text-sm font-medium`.

| Use | Mobile | Desktop (`lg`) |
|---|---|---|
| Hero headline | `text-display-4-semibold` (32 px) | `text-large-title-semibold` (64 px) |
| Page title | `text-display-4-semibold` (32 px) | `text-display-2-semibold` (48 px) |
| Section title | `text-title-1-semibold` (24 px) | `text-display-4-semibold` (32 px) |
| Card title | `text-title-3-semibold` (18 px) | same |
| Reading text | `text-headline-regular` (16 px) | same |
| Small labels, buttons, form hints | `text-body-*` (14 px) | same |

BoardUI's "body" is 14 px, made for dashboards. It is too small for website reading text, so use 16 px there. Text blocks are at most 65 characters wide.

The hero headline has hand-set lines from `sm` up. Below `sm` the text wraps by itself, because the longest line does not fit in 320 px.

## Layout

- Container: max 1200 px, side padding 20 px mobile, 32 px tablet and up.
- Section spacing: 72 px mobile, 120 px desktop.
- Grid gap: 16 px mobile, 24 px desktop.
- Breakpoints: Tailwind defaults. Build mobile first.
- Corners: cards `rounded-3xl`, inputs as BoardUI ships them, tags and header pill `rounded-full`.
- Touch targets at least 44 px high on mobile. BoardUI's medium button is 36 px, so make mobile CTAs taller.

## Components

| Need | Use |
|---|---|
| Button, link button | BoardUI `Button`, `ButtonLink` |
| Text field, message | BoardUI `Input`, `Textarea` |
| Consent | BoardUI `Checkbox` |
| Products menu | BoardUI `Dropdown` |
| Mobile menu | BoardUI `Drawer` |
| Toast | BoardUI `Toaster`, once in the layout |
| Status tag | Own `StatusTag`: text plus dot, never color alone |

## Images

- Real screenshots of real projects. No stock photos of people or invented teams.
- `next/image` with width, height and useful alt text.
- The hero panel is built in code, so no large image is loaded.

## Voice

Simple English, short sentences, concrete nouns. Avoid: revolutionary, cutting-edge, seamless, next-generation, world-class. "We" is fine, but never claim a team that does not exist.
