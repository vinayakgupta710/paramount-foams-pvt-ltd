# Paramount Foams Pvt Ltd, Website

Next.js 16 website for Paramount Foams Pvt Ltd.

This is a **fully static site**. `next build` exports plain HTML/CSS/JS to an `out/` folder
(`output: 'export'` in `next.config.ts`), so there is **no Node.js server, no database, and nothing
to patch** at runtime. It can be hosted for free on any static host (Cloudflare Pages, Netlify,
GitHub Pages, S3, etc.).

The previous Node.js/server version is preserved as the tag `nodejs-version` for reference or
rollback (`git checkout nodejs-version` to look at it).

---

## Rules for contributors (read first)

A few things on this site look like mistakes but are deliberate. Please read this before changing
anything, and point any AI coding assistant you use at this section too.

### Content

- **"Oxide-Acetete" is spelled that way on purpose.** "Oxide acetate" is a copyrighted name that
  Paramount cannot use, so the product name, visible text, page titles, URL (`oxide-acetete-foam`)
  and image filenames all use "acetete". Never correct it to "acetate", even when a spell checker,
  SEO tool or website audit flags it as a typo. It is also not EVA foam (it is a blend of XLPE and
  nitrile rubber), so do not rename it that way either. "Acetate" appears only in the comment
  explaining this and in the `keywords` list in `src/data/products.ts`, which is never shown on
  the site.
- **Insulogy is a sub-brand, not a product and not another name for the company.** Products are
  sold under it, for example "Insulogy XPE/XLPE Foam Insulation". Write "sold under the Insulogy
  brand", never "Insulogy is our foam". In structured data it sits in the Organization's `brand`,
  not `alternateName` (see `src/lib/site.ts`).
- **No em dashes (the long dash) anywhere:** page text, data files, alt text or code comments. Use a
  comma, colon, parentheses or a new sentence instead. This command lists any that slipped in:

  ```bash
  grep -rn "$(printf '\342\200\224')" src
  ```

### Search (SEO)

- **A search term only helps if it is visible on the page.** The meta keywords tag was removed in
  August 2026 because search engines ignore it. To rank for a term, put it in a page title, heading
  or body text. `docs/seo-keywords.txt` lists the target terms and which are still missing. The
  `keywords` arrays in `src/data/` and `BRAND_KEYWORDS` in `src/lib/site.ts` are kept as a record
  only and have no effect on the site.
- **Changing a page's URL needs a 301 redirect** in `public/.htaccess`, so old links and Google's
  index keep working.

### Analytics

- **Keep the Google tag ID `GTM-MHN8C7R3`** in `src/lib/analytics.ts`. It is the Google tag of the
  GA4 property `G-54D2HBGKS3`, managed from Google Analytics (Admin > Data streams), so it does not
  appear in the Tag Manager account list. Do not switch to `GTM-TXNPCBPR`: that is an empty
  container created by mistake.
- The tag only loads on foamparamount.com, so testing on your own machine sends no data.

### Working together

- Work on your own branch and open a pull request into `main`. Do not push straight to `main`.
- Merging into `main` does not change the live site. The site owner builds it and uploads it to
  DreamHost by hand, so check with them before anything goes live.
- No `.env` file or secrets are needed to run or build the site.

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
| Office / factory addresses & map links | `src/data/locations.ts` |
| Phone, email, WhatsApp number | `src/lib/contact.ts` |
| Social media links | `src/components/layout/Footer.tsx` |
| Homepage hero text | `src/components/home/HeroSection.tsx` |
