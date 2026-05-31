# Paramount Foams Pvt Ltd, Website

Next.js 16 website for Paramount Foams Pvt Ltd.

This is a **fully static site**. `next build` exports plain HTML/CSS/JS to an `out/` folder
(`output: 'export'` in `next.config.ts`), so there is **no Node.js server, no database, and nothing
to patch** at runtime. It can be hosted for free on any static host (Cloudflare Pages, Netlify,
GitHub Pages, S3, etc.).

The previous Node.js/server version is preserved on the branch
`nodejs-approved-version-costly-be` for reference or rollback.

---

## Local development

```bash
npm install
npm run dev      # dev server at http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000).

To build and preview the production static site locally:

```bash
npm run build    # generates the static site into out/
npm run serve    # serves out/ locally (npx serve out)
```

---

## Deploying

Any static host works. Two free options:

### Cloudflare Pages or Netlify (recommended)

Connect the GitHub repo and set:

- **Build command:** `next build`
- **Output directory:** `out`

Every push auto-builds and deploys. There are **no environment variables to set** (the site has no
server-side secrets anymore).

### GitHub Pages

Build locally (or in a GitHub Action) and publish the `out/` folder. If the site is served from a
subpath (e.g. `username.github.io/repo`), set `basePath` in `next.config.ts`. For a root domain this
is not needed.

### DreamHost (or any Apache shared host)

No VPS, Passenger, Node, or database is needed anymore. The site runs on DreamHost's cheapest
**Shared Hosting** plan. Build locally and upload the `out/` folder:

```bash
npm run build
rsync -avz --delete out/ youruser@yourserver.dreamhost.com:~/yourdomain.com/
```

(Replace `yourdomain.com` with the domain folder DreamHost created under your home directory. The
`--delete` flag keeps the server in sync with your latest build.)

Notes:

- `trailingSlash: true` (in `next.config.ts`) makes pages export as `route/index.html`, which Apache
  serves natively, so clean URLs and page refreshes work without any rewrite rules.
- `public/.htaccess` sets the custom 404 page; it is copied into `out/` on build.
- Enable the free Let's Encrypt SSL certificate from the DreamHost panel
  (**Domains > SSL/TLS Certificates**).

---

## Forms (contact & quote)

There is no backend. Submitting the contact or quote form validates the input and then opens a
**WhatsApp** chat (primary) pre-filled with the enquiry, with a **"Send by email"** (`mailto:`)
fallback button. Nothing is sent server-side.

The destination WhatsApp number and email live in one place: **`src/lib/contact.ts`**.

---

## Key files for common content updates

| What to update | File |
|---|---|
| Products (names, specs, descriptions) | `src/data/products.ts` |
| Product categories | `src/data/categories.ts` |
| Applications | `src/data/applications.ts` |
| Office / factory addresses & map links | `src/components/contact/LocationsMap.tsx` |
| Phone, email, WhatsApp number | `src/lib/contact.ts` |
| Social media links | `src/components/layout/Footer.tsx` |
| Homepage hero text | `src/components/home/HeroSection.tsx` |
