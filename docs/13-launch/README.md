# Client 13: launch

**Goal.** The site is live, and every form works on the real address.
**Read first:** [overview: quality targets](../overview.md#quality-targets).
**Needs:** all steps, O1, O2, O5.

## Build

1. Deploy the server first, then the client. Each one deploys from its own GitHub repository.
2. Set production env values. `INTERNAL_API_KEY` must be the same on both.
3. Run the index script once on the production database.
4. Delete `src/app/ui-preview`.

## Steps

**C13.1** Commit: `remove the preview page before launch`

**C13.2** Fix what the launch check shows. One commit per fix, named after the fix.

## How to test

- Lighthouse on mobile meets the targets.
- It works on a real Android phone on mobile data.
- One real message, one full subscribe and unsubscribe.
- The Railway address without the key answers 401.
- A fake `x-forwarded-for` does not change the IP the server sees.
- Search the site for "OPRIX", "lorem" and placeholder text: nothing found.

Also: lint and build pass; it works at 320, 768 and 1280 px, by keyboard, and with reduced motion.

## Do not

- Do not launch with an open point from the list above.
