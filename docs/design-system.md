# Design system

## Character

Calm, precise, premium. Light page, near-black ink, large clear type, one bright lime. If an effect does not help the visitor understand or act, leave it out.

Ideas taken from the references (never their code, images or text):

| Reference | What we take |
|---|---|
| [Racdox](https://racdox.com) | Main layout reference: wide header that becomes a floating bar on scroll, centered headline, small label above each section title, service cards with a small UI picture on top, one large rounded panel for the call to action |
| [Glancer](https://motionsites.ai/design/react-vision) | Light and bold weight mixed in one headline, small outline tags, much empty space |
| [Glass CRM](https://smartduke.studio/templates/glass-crm) | The hero panel: glass sidebar, greeting, one large number card, thin progress bars, rounded cards with small gaps |
| BoardUI | All real components |
| beUI | `tilt-card` source file (MIT), changed to our tokens. Its scroll reveal is only an idea, see `motion.md` |
| Libraries.dev | `border-beam` (MIT) around the newsletter field while it is focused, on an ink surface only. Added in C07 |
| Kobra | Ideas only: menu icon that turns into a close icon, toasts that stack |

Racdox belongs to someone the owner knows. Take the layout ideas, never its text, pictures, orange glow or claims. Two things we do differently: no blurred text, and no empty screen while scrolling, because content there waits for the scroll animation.

Do not copy Kobra code: its pricing page says free components are for personal use, while its terms allow commercial use.

## Colors

Ink and lime on a light, slightly green-grey page (decision D16). Written as overrides of BoardUI tokens in `src/styles/afridly.css`, imported after `globals.css`. Light only: `<html>` never has the class `dark`.

```css
:root {
  --afridly-ink: #0B0F0E;
  --afridly-lime: #D4FF3D;
  --afridly-line: #D5DCD0;
  --afridly-glass: rgb(255 255 255 / 0.72);
  --afridly-glass-border: rgb(255 255 255 / 0.90);
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);

  --color-background-full: #E9EDE6;
  --color-background-primary-default: #FFFFFF;
  --color-background-secondary-default: #F4F6F2;
  --color-text-primary: #0B0F0E;
  --color-text-secondary: #4A544C;
  --color-text-tertiary: #5D675F;

  /* BoardUI's accent (checkbox, focus ring, link button) becomes ink, not lime */
  --color-accent-50: #F4F6F2;
  --color-accent-100: #E9EDE6;
  --color-accent-200: #D5DCD0;
  --color-accent-300: #A9B3A6;
  --color-accent-400: #39423E;
  --color-accent-500: #0B0F0E;
  --color-accent-600: #0B0F0E;
  --color-accent-700: #0B0F0E;
  --color-accent-800: #0B0F0E;
  --color-accent-900: #0B0F0E;
  --color-accent-950: #0B0F0E;

  --gradient-button-primary-default: linear-gradient(#D4FF3D, #D4FF3D);
  --gradient-button-primary-hover: linear-gradient(#C4F02B, #C4F02B);
  --gradient-button-primary-active: linear-gradient(#B3DE1F, #B3DE1F);
}
```

**Primary button text must be ink.** BoardUI's primary button uses `text-text-white`, which is unreadable on lime (1.2). In our copy of `button.tsx`, change the primary variant to `text-text-primary`, and check `ButtonLink` too. Do not override `--color-text-white`: the red button needs it.

Contrast, calculated (4.5 is the minimum for normal text):

| Pair | Ratio |
|---|---|
| Primary text on page | 16.3 |
| Secondary text on page / on card | 6.7 / 7.9 |
| Tertiary text on page / on card | 5.0 / 5.9 |
| Ink on lime button: normal, hover, pressed | 16.7, 14.6, 12.3 |
| Lime on ink | 16.7 |
| White on lime | 1.2, **fails** |
| Lime on page | 1.0, **fails** |

Rules:

- About 60% page and white, 30% ink, 10% lime.
- Lime is a fill with ink on top, or a mark on ink. On a light background it is never text, a thin line, an icon or the only border of something.
- One lime button per screen area. Other buttons are white with a border, or ink.
- Focused field: 2 px ink border with a 4 px lime ring outside it. Other focus rings are ink.
- Links use primary text with an underline.
- A success message needs an icon and words, because its green is close to the brand color. Red means error, nothing else.
- Use tokens in components (`bg-background-primary-default`), never raw hex or `gray-500`.

## Logo

Mark 1B, "Fold and cut" (decision D17). Files are in `public/brand/`. The word is already outlines, so no font is needed.

| Place | File |
|---|---|
| Header, any light background | `logo-on-light.svg` |
| Any ink background | `logo-on-dark.svg`, or `mark-on-dark.svg` for the mark alone |
| One color | `mark-ink.svg`, `mark-white.svg` |
| Browser tab | `favicon.svg`, `favicon.ico` |
| Phone and social profile | `apple-touch-icon.png`, `app-icon.svg`, `icon-512.png` |

- On a light background the mark always sits in its ink tile, so the lime stays visible. One exception: the large decorative mark in the hero, see "Hero backdrop".
- Below 32 px use the favicon version. It has no cut, because the cut turns into a speck.
- Do not recolor, tilt, stretch or outline it (the hero mark swaps white for ink, nothing else does). Keep free space of at least a quarter of its height around it.
- Header size: 40 px high.

## Hero backdrop

The large logo mark stands behind the hero glass panel, in ink and lime. It is decoration, so hide it from screen readers. This is the only place where the mark stands on the light page without its ink tile:

- Shapes from `mark-on-dark.svg`. White becomes ink, its grey facet becomes `#39423E`, the lime and its dark facet `#96C41E` stay. The pale highlight `#F0FFB0` is left out, because it fades into the page.
- It is centered behind the panel and cut at the panel's top edge. Nothing shows above the panel, because ink without lime looks like a plain black block. Its feet show below the panel.
- It never touches the text or the buttons, and never makes the panel harder to read. Check this at 320, 768, 1024, 1280 and 1440 px after any change to its size or place.

No color glow and no decorative gradients anywhere. Buttons stay one solid color.

## Glass

Use on: header, hero panel, mobile menu. Nowhere else.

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
| Section title on home | `text-display-4-semibold` (32 px) | `text-display-2-semibold` (48 px) |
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
- Corners: header `rounded-2xl` on mobile and `rounded-3xl` from `md`, cards `rounded-3xl`, inputs and buttons as BoardUI ships them, tags `rounded-full`.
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
