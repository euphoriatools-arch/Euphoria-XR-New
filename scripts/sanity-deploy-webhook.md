# Sanity Studio deploy + rebuild webhook

## 1. Create the Sanity project

1. Sign up / log in at [sanity.io/manage](https://www.sanity.io/manage).
2. Create a project named **EuphoriaXR**.
3. Copy the project ID into root `.env` and `studio/.env`:

```env
PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
PUBLIC_SANITY_DATASET=production
SANITY_STUDIO_PROJECT_ID=xxxxxxxx
SANITY_STUDIO_DATASET=production
```

4. Create an **Editor** API token → set `SANITY_API_WRITE_TOKEN` in root `.env` (for migration only).

## 2. Run Studio locally

```sh
npm run studio:install
npm run studio
```

Studio opens at `http://localhost:3333`.

## 3. Import existing blog posts

```sh
npm run migrate:blog
```

Keeps the same slugs so URLs stay `/[slug]/`.

## 4. Deploy Studio (hosted by Sanity)

```sh
cd studio
npx sanity login
npx sanity deploy
```

Use hostname `euphoriaxr` (configured in `studio/sanity.cli.ts`) → Studio URL like `https://euphoriaxr.sanity.studio`.

## 5. Rebuild the static site on publish

Astro is static, so publish must trigger a host rebuild.

### Vercel

1. Project → Settings → Git → **Deploy Hooks** → create hook for `main`.
2. Copy the hook URL into Sanity:

   - [manage.sanity.io](https://www.sanity.io/manage) → Project → API → **Webhooks**
   - URL: your Vercel deploy hook
   - Trigger on: `create` / `update` / `delete` for dataset `production`
   - Filter (GROQ): `_type == "post"`
   - HTTP method: `POST`

### Netlify

1. Site settings → Build & deploy → Build hooks → Add hook.
2. Point the Sanity webhook at that URL the same way.

### Optional env

```env
SANITY_REBUILD_WEBHOOK_URL=https://api.vercel.com/v1/integrations/deploy/...
```

`npm run sanity:ping-rebuild` POSTs that URL once (manual test).

## 6. Production site env

On the host that builds the Astro site, set:

```env
PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2025-01-01
```

After that, `loadPosts()` reads from Sanity. If Sanity is empty or unset, the site falls back to local JSON/HTML under `src/data/blog/posts/`.
