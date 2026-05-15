# Pancharatan — Dairy & Confectionery

Website for **Pancharatan** bakery, Sultan Bazaar, Hyderabad.

## Vercel deploy

1. Import this repo on [Vercel](https://vercel.com).
2. Set **Root Directory** to `web`.
3. Build: `npm run build` · Output: `dist`.
4. After deploy, update `web/public/robots.txt` and `web/public/sitemap.xml` with your live domain.

## Local dev

```bash
cd web
npm install
npm run copy-assets
npm run dev
```

Store photos live in `Images&Menu/`; run `npm run copy-assets` to sync into `web/public/images/`.
