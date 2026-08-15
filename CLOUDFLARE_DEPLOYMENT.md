# Zeecom Solution — Cloudflare Deployment

This package contains the complete website source code and a verified build.

## Requirements

- Node.js 22.13 or newer
- A Cloudflare account
- Wrangler authentication (`npx wrangler login`)

## Build and deploy

```bash
npm ci
npm run build
npx wrangler deploy --config dist/server/wrangler.json
```

After deployment, open the Worker in Cloudflare and add these custom domains:

- `zeecomsolution.com`
- `www.zeecomsolution.com`

## Local development

```bash
npm ci
npm run dev
```

The main website files are:

- `app/page.tsx` — page content and structure
- `app/globals.css` — visual design and responsive styling
- `app/layout.tsx` — title and SEO metadata

Do not upload `node_modules`; Cloudflare installs dependencies during the build.
