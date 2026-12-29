# Client overview

## Goal

A visitor understands within a few seconds what Afridly builds, sees honest proof, and can contact us.

| Visitor | Wants | Main action |
|---|---|---|
| Possible client (school, small business) | Can they build what I need? | Send a message |
| Person interested in the product | When is it ready? | Subscribe |
| Recruiter | Is the work real and well made? | Open Work, then code or live links |

One main action on the whole site: **Contact us**. Subscribe is second.

## Version 1 pages

| Route | Purpose |
|---|---|
| `/` | What we build, product, services, work, contact |
| `/products` | All products with status |
| `/products/[slug]` | One product |
| `/services` | What we can deliver now |
| `/work` | Projects with honest labels |
| `/about` | Company and founder |
| `/contact` | Contact form |
| `/privacy` | What data we keep |
| `/newsletter/confirm` | Confirm a subscription |
| `/newsletter/unsubscribe` | Leave the list |
| 404 | Helpful way back |

Also: `sitemap.xml`, `robots.txt`, one share image, favicon.

## Not in version 1

Login, roles, admin panel, member area, join-us applications, payment, AI features, blog, videos page, second language, dark mode, analytics.

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 App Router, JavaScript |
| Styling | Tailwind CSS v4 with BoardUI tokens |
| Components | BoardUI free components, copied into the project |
| Icons | `@remixicon/react` (BoardUI uses it) |
| Animation | CSS first; `motion` only through BoardUI Toast |
| Validation | `zod` |

Checked on 2026-12-29 in a throwaway project: Next.js 16.5.3, React 19.3.1, Tailwind 4.3.3. BoardUI components copied from its public repository built under `src/` in a JavaScript project, with the earlier navy theme applied. The ink and lime theme has not been built yet. The BoardUI install command itself was not run there.

## Folder structure

```text
afridly-client/
├── docs/
├── public/
└── src/
    ├── app/
    │   ├── layout.js               # font, header, footer, Toaster
    │   ├── page.js
    │   ├── products/page.js
    │   ├── products/[slug]/page.js
    │   ├── services/  work/  about/  contact/  privacy/
    │   ├── newsletter/confirm/  newsletter/unsubscribe/
    │   ├── api/[...path]/route.js  # forwards forms to the server
    │   ├── not-found.js  error.js
    │   └── sitemap.js  robots.js  opengraph-image.js
    ├── components/
    │   ├── base/  foundations/     # BoardUI. Edit only when needed
    │   ├── layout/                 # Header, MobileMenu, Footer, Container
    │   ├── sections/               # Hero, ProductPreview, HowWeWork ...
    │   └── forms/                  # ContactForm, NewsletterForm, SubmitButton
    ├── content/                    # All text the owner edits
    │   ├── site.js  products.js  services.js  work.js
    ├── lib/                        # api.js, schemas.js
    └── styles/                     # BoardUI files + afridly.css
```

## Rules

- Our components use `.jsx`; pages, routes, content and helpers use `.js`.
- Pages are server components. Add `"use client"` only to the small part that needs it.
- Text for products, services and work lives in `src/content`, never inside components.
- To change a product, edit one file in `src/content`. No admin panel is needed.
- Browser code calls only `/api/...` on our own site. It never knows the server address.

## API forwarder

`src/app/api/[...path]/route.js` is the only link to the server. It must:

1. Accept only POST and only these paths: `contact`, `newsletter/subscribe`, `newsletter/confirm`, `newsletter/unsubscribe`. Anything else is 404.
2. Reject a request whose `Origin` is not `NEXT_PUBLIC_SITE_URL` with 403.
3. Reject a body over 20 KB with 413.
4. Send the body to `${API_URL}/api/<path>` with `x-internal-key` and `x-client-ip`.
5. Take the visitor IP from the first value of `x-forwarded-for`. Confirm on the real Vercel deployment that a visitor cannot fake it.
6. Pass back the status, JSON body and `retry-after`.
7. Time out after 10 seconds. If the server cannot be reached, return 502 with `SERVICE_UNAVAILABLE`.

A version of this was run locally: good request 201, wrong path 404, missing origin 403, server off 502.

Why not a plain Next.js rewrite: a rewrite cannot add the secret key, so anyone could call the Railway address directly and skip our limits.

## Environment variables

| Name | Example | Secret |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | No |
| `API_URL` | `http://localhost:4000` | No, server side only |
| `INTERNAL_API_KEY` | long random text, same as server | **Yes** |

Never put `NEXT_PUBLIC_` in front of the key. Vercel preview links have a different address, so forms answer 403 there unless that preview has its own `NEXT_PUBLIC_SITE_URL`.

## Quality targets

- Works from 320 px wide.
- Lighthouse mobile on the live site: Performance 90+, Accessibility 95+, SEO 95+.
- LCP under 2.5 s, CLS under 0.1.
- Everything works by keyboard, and with reduced motion on.
