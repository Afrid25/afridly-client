# Client steps

One folder per step. Steps 01 to 05 are in `afridly-server/docs/build-plan.md`. The owner does 06, 08 and 09 to 11 before the server is finished; 07 needs server steps 01 to 04. What is done is in `/PROGRESS.md`.

| Step | Folder | Result |
|---|---|---|
| C06 | [setup and theme](06-setup-and-theme/README.md) | BoardUI in our colors |
| C07 | [forms](07-forms/README.md) | Contact and newsletter work |
| C08 | [header, menu, footer](08-header-footer/README.md) | Navigation |
| C09 | [home hero](09-home-hero/README.md) | First impression |
| C10 | [products, services](10-products-services/README.md) | Main content |
| C11 | [work, about](11-work-about/README.md) | Proof |
| C12 | [privacy, errors, SEO](12-privacy-seo/README.md) | Ready to be found |
| C13 | [launch](13-launch/README.md) | Live |

Facts used by many steps: [overview](overview.md), [design system](design-system.md), [pages](pages.md), [motion](motion.md).

## Prompt for Claude Code

Open the `Afridly.com` folder. New session per folder. The working method is in `AGENTS.md`, so the prompt can be short.

```text
Read AGENTS.md, PROGRESS.md and DECISIONS.md, then do folder C06 (afridly-client/docs/06-setup-and-theme).
```
