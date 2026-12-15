## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Sanity CMS

Blog content can come from Sanity. Studio lives in `studio/`. Root scripts: `npm run studio`, `npm run migrate:blog`, `npm run studio:deploy`. Setup steps: `scripts/sanity-deploy-webhook.md`. Without `PUBLIC_SANITY_PROJECT_ID`, the site falls back to `src/data/blog/posts/`.

## Industry series pages (mm-page)

Black industry layouts (`MediaMarketingPage`, `FashionRetailPage`, and future series pages) share this top pattern — keep new series pages consistent:

1. **Hero** — `mm-hero` / `mm-hero-inner`; title ~60px, wide inner (`min(1200px)`), no `hx-display` / no 12ch cap.
2. **Section 2 (What Is)** — light `fr-why` split: eyebrow + `svc-section-title` + `svc-lead` left; image/video right.
3. **Section 3 (Solutions)** — `fr-sol-head`: Solutions eyebrow + 60px left title + `fr-sol-lead`, then zigzag list.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
