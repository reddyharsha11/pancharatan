# Pancharatan — Dairy & Confectionery

Website for **Pancharatan** bakery, Sultan Bazaar, Hyderabad.

## Vercel deploy

**Option A (recommended)** — leave **Root Directory** empty (repo root). Root `vercel.json` builds `web/` automatically.

**Option B** — set **Root Directory** to `web` (uses `web/vercel.json`).

| Setting | Value |
|--------|--------|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` (only when Root = `web`) |

If you see `404 NOT_FOUND`, redeploy after pulling latest — SPA rewrites must be active. Test `/` first, then `/menu`.

After deploy, update `web/public/robots.txt`, `web/public/sitemap.xml`, and `canonical` in `web/index.html` with your live URL.

## Local dev

```bash
cd web
npm install
npm run copy-assets
npm run dev
```

Store photos live in `Images&Menu/`; run `npm run copy-assets` to sync into `web/public/images/`.
