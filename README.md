# Paramount Foams Pvt Ltd — Website

Next.js 16 website for Paramount Foams Pvt Ltd.

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel (preview / customer review)

### First-time setup

**Step 1 — Push the code to GitHub**

If the project is not already on GitHub, create a repository and push:

```bash
git init                          # skip if already a git repo
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/paramount-foams.git
git push -u origin master
```

**Step 2 — Create a Vercel account**

Go to [vercel.com](https://vercel.com) and sign up (free). Sign in with GitHub so Vercel can access your repositories.

**Step 3 — Import the project**

1. In the Vercel dashboard click **Add New → Project**
2. Find and select the `paramount-foams` repository
3. Leave all build settings as-is — Vercel detects Next.js automatically
4. Click **Deploy**

Vercel will build the site and give you a public URL like:
```
https://paramount-foams-xyz.vercel.app
```

Share this link with the customer for feedback. Every new deployment will update the same URL.

---

## Pushing updates (after feedback)

Every `git push` to the `master` branch automatically triggers a new deployment on Vercel. No manual steps needed.

```bash
# Make your changes, then:
git add .
git commit -m "describe what changed"
git push
```

Vercel builds and publishes within ~1 minute. The same preview URL updates automatically.

---

## Going live on a custom domain (final version)

Once the customer approves the preview site:

**Step 1 — Add the domain in Vercel**

1. Open the project in the Vercel dashboard
2. Go to **Settings → Domains**
3. Enter the domain (e.g. `paramountfoams.com`) and click **Add**
4. Vercel will show you DNS records to configure

**Step 2 — Update DNS at your domain registrar**

Log in to wherever the domain was purchased (GoDaddy, Namecheap, etc.) and add the records Vercel shows:

| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

DNS changes can take up to 24 hours to propagate, but usually go live within an hour.

**Step 3 — SSL is automatic**

Vercel provisions a free SSL certificate automatically once the DNS resolves. No extra steps needed.

---

## Making content updates after go-live

The workflow is the same as during development — edit, commit, push:

```bash
git add .
git commit -m "update product descriptions"
git push
```

The live site updates within ~1 minute. Zero downtime.

### Key files for common updates

| What to update | File |
|---|---|
| Products (names, specs, descriptions) | `src/data/products.ts` |
| Product categories | `src/data/categories.ts` |
| Applications | `src/data/applications.ts` |
| Office / factory addresses & map links | `src/components/contact/LocationsMap.tsx` |
| Phone, email, WhatsApp number | `src/components/layout/Footer.tsx` and `src/components/contact/ContactInfo.tsx` |
| Social media links | `src/components/layout/Footer.tsx` |
| Homepage hero text | `src/components/home/HeroSection.tsx` |
