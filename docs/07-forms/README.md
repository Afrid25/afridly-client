# Client 07: forms

**Goal.** A visitor can send a message, subscribe, confirm and leave.
**Read first:** [overview: API forwarder](../overview.md#api-forwarder), [pages: contact and newsletter](../pages.md), [motion](../motion.md), and `afridly-server/docs/api.md`.
**Needs:** server 01 to 04, client 06.

## Build

| File | Job |
|---|---|
| `src/app/api/[...path]/route.js` | The forwarder |
| `src/lib/api.js`, `src/lib/schemas.js` | Send a form, check it first |
| `src/components/forms/` | `SubmitButton`, `ContactForm`, `NewsletterForm` |
| `src/app/contact/page.js` | Contact page |
| `src/app/newsletter/confirm/`, `unsubscribe/` | A button that sends the token |

`border-beam` runs around the newsletter field only while it is focused (`active`), on an ink surface. It has no `"use client"`, so import it inside our own client component.

Motion 8 to 12. If the footer already exists, add `NewsletterForm` to it.

## Steps

**C07.1** Commit: `forward form requests to the server`

**C07.2** Commit: `add contact form with clear errors and safe retries`

**C07.3** Commit: `add newsletter signup`

**C07.4** Commit: `add confirm and unsubscribe pages`

## How to test

Run the real server too.

- Double click or retry: one record.
- Server off: a clear toast, and the typed text is still there.
- Field errors, rate limit and an old token each show the right text.
- Subscribe, confirm and leave with the links from the server terminal.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not show success before the server answers.
- Do not confirm when the page opens. Wait for the click.
