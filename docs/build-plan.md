# Client steps

One folder per step. Steps 01 to 05 are in `afridly-server/docs/build-plan.md` and come first. Tick a step only when its tests pass and the owner agrees.

| Done | Step | Folder | Result |
|---|---|---|---|
| [ ] | 06 | [setup and theme](06-setup-and-theme/README.md) | BoardUI in our colors |
| [ ] | 07 | [forms](07-forms/README.md) | Contact and newsletter work |
| [ ] | 08 | [header, menu, footer](08-header-footer/README.md) | Navigation |
| [ ] | 09 | [home hero](09-home-hero/README.md) | First impression |
| [ ] | 10 | [products, services](10-products-services/README.md) | Main content |
| [ ] | 11 | [work, about](11-work-about/README.md) | Proof |
| [ ] | 12 | [privacy, errors, SEO](12-privacy-seo/README.md) | Ready to be found |
| [ ] | 13 | [launch](13-launch/README.md) | Live |

Facts used by many steps: [overview](overview.md), [design system](design-system.md), [pages](pages.md), [motion](motion.md).

## Prompt for Claude Code

Open the `Afridly.com` folder. New session per step. Change the folder name each time.

```text
Read AGENTS.md and DECISIONS.md, then afridly-client/docs/06-setup-and-theme/README.md
and only the docs its "Read first" line names.
Do only this step. First list the files you will create or change and wait for my OK.
After building, run lint and build, show the results, explain the logic in simple Bangla,
tick the step in build-plan.md, and stop.
```
