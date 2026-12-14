# EuphoriaXR Sanity Studio

Content studio for EXR Blogs (Phase 1).

## Setup

1. Copy `.env.example` → `.env` and set `SANITY_STUDIO_PROJECT_ID` / `SANITY_STUDIO_DATASET`.
2. From repo root: `npm run studio:install`
3. `npm run studio`

## Deploy

```sh
npx sanity login
npx sanity deploy
```

See [`../scripts/sanity-deploy-webhook.md`](../scripts/sanity-deploy-webhook.md) for webhooks.
