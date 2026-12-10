# Paramount Foams Pvt Ltd, website

The source code for [foamparamount.com](https://foamparamount.com), the website of Paramount Foams
Pvt Ltd and its insulation brand, Insulogy.

**At a glance**

- Built with Next.js 16, React 19, TypeScript and Tailwind CSS.
- **Fully static.** `npm run build` turns the whole site into plain HTML, CSS, JavaScript and
  image files in a folder called `out/`. There is no server code, no database and no admin panel.
- **Hosted on DreamHost** shared hosting, which serves the files in `out/` as they are.
- **Deployed by hand.** Pushing to GitHub does not change the live site. Someone builds `out/` and
  uploads it with Cyberduck, as described in [Deploying to the live site](#deploying-to-the-live-site).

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

- **No unverified claims.** ISO, UL 94 and BIS certification, production capacity, client counts and
  client logos stay off the site until there is evidence for them (see
  `src/components/home/TrustStrip.tsx`).

### Search (SEO)

- **A search term only helps if it is visible on the page.** To rank for a term, put it in a page
  title, heading or body text. `docs/seo-keywords.txt` lists the target terms and which are still
  missing. The `keywords` arrays in `src/data/` and `BRAND_KEYWORDS` in `src/lib/site.ts` are a
  record only and have no effect on the site.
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
- Merging into `main` does not change the live site. Check with the site owner before anything is
  deployed.
- No `.env` file or secrets are needed to run or build the site.

---

## Running it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/vinayakgupta710/paramount-foams-pvt-ltd.git
```

```bash
cd paramount-foams-pvt-ltd
```

```bash
npm install
```

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Pages reload as you edit.

| Command | What it does |
|---|---|
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run build` | Builds the finished site into `out/` (this is what gets deployed) |
| `npm run serve` | Serves the built `out/` folder at http://localhost:3000, to check a build |
| `npm run lint` | Checks the code for common mistakes |
| `npm run optimize:images` | Makes WebP copies of the images (runs automatically before every build) |

---

## How the site is built

### Pages

Every page is generated from a file in `src/app/`. Folder names in square brackets are filled in
from the data files, so one file produces a page for every product, industry or guide.

| URL | Page | Code | Content comes from |
|---|---|---|---|
| `/` | Home | `src/app/page.tsx` | `src/components/home/` |
| `/products/` | Full catalogue and spec comparison | `src/app/products/page.tsx` | `src/data/products.ts`, `src/data/specMatrix.ts` |
| `/products/<category>/` | One product category | `src/app/products/[category]/page.tsx` | `src/data/categories.ts` |
| `/products/<category>/<product>/` | Product page | `src/app/products/[category]/[slug]/page.tsx` | `src/data/products.ts` |
| `/products/<category>/<product>/datasheet/` | Printable datasheet (kept out of search results) | `src/app/products/[category]/[slug]/datasheet/page.tsx` | `src/data/products.ts` |
| `/industries/` and `/industries/<industry>/` | Industries hub and industry pages | `src/app/industries/` | `src/data/applications.ts` |
| `/guides/` and `/guides/<guide>/` | Plain-language buying guides | `src/app/guides/` | `src/data/guides.ts` |
| `/tools/insulation-calculator/` | Insulation thickness calculator | `src/app/tools/insulation-calculator/page.tsx` | `src/components/tools/InsulationCalculator.tsx` |
| `/quality/` | Quality and testing | `src/app/quality/page.tsx` | `src/data/quality.ts` |
| `/about/` | About the company | `src/app/about/page.tsx` | Written in the page file |
| `/contact/` | Contact and quote forms | `src/app/contact/page.tsx` | `src/lib/contact.ts` |
| `/downloads/` | Catalogue PDFs and datasheets | `src/app/downloads/page.tsx` | PDFs in `public/` |
| `/catalogue/` | Full-screen viewer for the folding mat brochure | `src/app/catalogue/page.tsx` | `public/FoldingMatBrochure.pdf` |
| `/sitemap.xml`, `/robots.txt` | Generated for search engines | `src/app/sitemap.ts`, `src/app/robots.ts` | Built from the data files |

Every page shares `src/app/layout.tsx`, which adds the navigation bar, footer, WhatsApp and call
buttons, sample kit drawer and analytics.

### Folders

```text
paramount-foams-pvt-ltd/
├── public/                  Files served exactly as they are
│   ├── foams/               Photos of the insulation products
│   ├── solutions/           Photos of the mats, pool cover, shock pad and foam tubes
│   ├── applications/        Photos for the industry pages
│   ├── paramount-factory/   Factory photos for the About page
│   ├── *.pdf                Catalogue and brochure downloads
│   └── .htaccess            Server settings: redirects, caching and the 404 page
├── scripts/
│   └── optimize-images.mjs  Makes WebP copies of every image before each build
├── src/
│   ├── app/                 One folder per page (see the table above)
│   ├── components/          Building blocks, grouped by where they are used
│   ├── data/                The site's content: products, industries, guides and more
│   ├── lib/                 Site-wide settings: contact details, SEO, analytics, image loading
│   └── types/               The shape of each kind of content in src/data/
├── docs/
│   └── seo-keywords.txt     Search terms the site is targeting
├── image-config.mjs         Image sizes, shared by the optimizer and the site
└── next.config.ts           Build settings
```

The image folders `public/solutions/` and `public/applications/` keep their old names on purpose.
The pages moved to `/products/` and `/industries/`, but the images did not, so their URLs never
broke.

### How the main pieces work

- **Content lives in data files.** Products, categories, industries and guides are lists in
  `src/data/`. Adding an entry there, with its photos in `public/`, creates the page, its footer
  link and its sitemap entry. Industries and consumer products also join the menu automatically.
  An industrial product only appears in the Products menu once its slug is added to
  `MATERIAL_PRODUCTS` or `FORMAT_PRODUCTS` in `src/data/navigation.ts`.
- **Images are resized before the build.** `scripts/optimize-images.mjs` runs automatically before
  every build. It saves WebP copies of every photo at several sizes into `public/_opt/` (not stored
  in Git) and lists them in `src/lib/imageManifest.json`. The site then loads the smallest copy that
  fits each screen.
- **Forms have no backend.** The contact, quote and sample kit forms check what was typed, then open
  WhatsApp with the message filled in, with a "Send by email" button as a fallback. The WhatsApp
  number and email addresses are set in `src/lib/contact.ts`.
- **Analytics** uses the Google tag in `src/lib/analytics.ts`. Clicks on phone, WhatsApp, email and
  datasheet links, and form hand-offs, are sent to Google Analytics as lead events.
- **Search engine data** (canonical URLs, social share images and company structured data) is set
  in `src/lib/site.ts`. Each page adds its own title and description.
- **Server settings** are in `public/.htaccess`, which is copied into `out/` on every build. It
  sends `www` and `http` visitors to `https://foamparamount.com`, redirects retired URLs, blocks
  folder listings, sets caching and shows the custom 404 page.

---

## Deploying to the live site

Deploying means building a fresh `out/` folder on your computer and swapping it in for the folder
the server is using now. You upload the new folder next to the live one, then switch them by
renaming. The live site keeps running during the upload, and the previous version stays on the
server as a backup you can switch back to.

On the server, the live site is the folder called `foamparamount.com` inside the home folder of the
DreamHost SFTP user. Whatever is in that folder is what visitors see.

### Before you start

- **Node.js 20.9 or newer**, and the project set up as in
  [Running it on your computer](#running-it-on-your-computer).
- **[Cyberduck](https://cyberduck.io)**, a free app for uploading files to a server.
- **The SFTP login for the site:** server address, username and password. Ask the site owner. They
  are in the DreamHost panel.

### Step 1: Get the latest code

In Terminal, in the project folder, make sure you are on `main` and have everything from GitHub:

```bash
git checkout main
```

```bash
git pull
```

Then install any packages that changed:

```bash
npm install
```

### Step 2: Build the `out/` folder

```bash
npm run build
```

This takes a minute or two. It does three things, in order:

1. Makes WebP copies of any new or changed photos.
2. Builds every page as an HTML file.
3. Puts the pages, the copied images, the PDFs and `.htaccess` together in a new `out/` folder in
   the project. Any old `out/` folder is replaced.

The build has worked if it ends with a list of pages and no `Error` lines. The `out/` folder holds
about 1,600 files (roughly 75 MB). `out/` is not stored in Git.

Confirm the server settings file made it in. It starts with a dot, so it is hidden in Finder:

```bash
ls -a out | grep htaccess
```

This must print `.htaccess`. If it prints nothing, stop: the build did not finish properly.

### Step 3: Check the build on your computer

```bash
npm run serve
```

Open [http://localhost:3000](http://localhost:3000) and click through the pages you changed. Press
`Ctrl+C` in Terminal to stop it. Redirects from `.htaccess` do not work here; they only work on the
server.

### Step 4: Remove Mac system files

macOS leaves hidden `.DS_Store` files in folders, and the build copies them into `out/`. They are
not part of the site, so delete them before uploading:

```bash
find out -name .DS_Store -delete
```

### Step 5: Connect to the server

1. Open Cyberduck and click **Open Connection**.
2. Choose **SFTP (SSH File Transfer Protocol)**, then enter the server address, username and
   password. Click **Connect**.
3. In the menu bar, choose **View > Show Hidden Files**. Without this, Cyberduck hides
   `.htaccess` and you cannot check that it uploaded.

You start in the home folder. You should see the `foamparamount.com` folder, which is the live
site, and possibly older backups named `foamparamount.com-old-` followed by a date.

### Step 6: Upload the new `out/` folder

1. Stay in the home folder. **Do not open `foamparamount.com`** and do not upload into it.
2. In Finder, open the project folder and drag the `out` folder into the Cyberduck window. You can
   also use **File > Upload** in Cyberduck and pick the `out` folder.
3. Wait for the transfer to finish. With about 1,600 files this can take several minutes. The live
   site is not affected while it runs.
4. When it is done, the home folder has a new folder called `out` next to `foamparamount.com`.
   Open `out` and check that `.htaccess` and `index.html` are inside, then go back to the home
   folder.

If the upload stopped partway, delete the uploaded `out` folder on the server and upload it again.

### Step 7: Swap the folders

Do these two renames straight after each other. Between them the site is offline for a few
seconds.

1. Rename the live folder `foamparamount.com` to `foamparamount.com-old-` followed by today's date,
   for example `foamparamount.com-old-2026-12-15`. In Cyberduck, select the folder and choose
   **File > Rename**.
2. Rename `out` to `foamparamount.com`.

The new version is now live.

### Step 8: Check the live site

Open [https://foamparamount.com](https://foamparamount.com) and reload the page while holding
Shift, so your browser does not show a saved copy. Click through the pages you changed.

Then run these checks in Terminal to confirm `.htaccess` is working:

```bash
curl -sI https://foamparamount.com/ | head -1
```

Expect `HTTP/2 200`.

```bash
curl -sI https://www.foamparamount.com/ | head -1
```

Expect `HTTP/2 301`, the redirect from `www` to the main address.

```bash
curl -sI https://foamparamount.com/foams/ | head -1
```

Expect `HTTP/2 403`, which means folder listings are blocked.

If the last two show `HTTP/2 200` instead, `.htaccess` did not upload. Turn on **View > Show Hidden
Files** in Cyberduck and upload `out/.htaccess` into the `foamparamount.com` folder.

### If something is wrong: switch back

1. Rename `foamparamount.com` to `foamparamount.com-broken`.
2. Rename the backup you made in step 7 (for example `foamparamount.com-old-2026-12-15`) back to
   `foamparamount.com`.

The previous version is live again. Fix the problem on your computer, then deploy again from step 2.
Delete `foamparamount.com-broken` once you no longer need it.

### Step 9: Tidy up

Keep the backup from this deploy for a week or so in case a problem turns up. After that, delete
it, along with any older `foamparamount.com-old-` folders.

If the deploy added new pages, open Google Search Console and resubmit `sitemap.xml` so Google
finds them sooner.

---

## Common content updates

| What to change | Where |
|---|---|
| Products: names, descriptions, specs, photos, FAQs | `src/data/products.ts` |
| Spec comparison figures on `/products/` (keep in step with the product specs) | `src/data/specMatrix.ts` |
| Product categories | `src/data/categories.ts` |
| Industry pages | `src/data/applications.ts` |
| Guides | `src/data/guides.ts` |
| Products mega-menu | `src/data/navigation.ts` |
| Quality standards and test results | `src/data/quality.ts` |
| Facing and lamination options | `src/data/laminations.ts` |
| Office and factory addresses (also update `LOCATIONS_JSON_LD` in `src/lib/site.ts`) | `src/data/locations.ts` |
| Phone, WhatsApp number and email addresses | `src/lib/contact.ts` |
| Social media links | `src/lib/site.ts` (`SOCIAL_PROFILES`) |
| Home page headline | `src/components/home/HeroSection.tsx` |
| Redirects for renamed or removed pages | `public/.htaccess` |

After any change, run `npm run build` to make sure it still builds, then deploy as described above.

---

## Older versions

The site ran on a Node.js server before it became a static site. That version is saved as the Git
tag `nodejs-version`, so you can look at it with `git checkout nodejs-version`.
