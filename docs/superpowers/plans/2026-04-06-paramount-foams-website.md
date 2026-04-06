# Paramount Foams Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a professional Next.js 14 marketing website for Paramount Foams Pvt Ltd — an Indian XLPE foam manufacturer — with 17 products across 5 categories, cross-linked applications, contact/quote API routes, and i18n-ready architecture.

**Architecture:** Next.js 14 App Router with `[locale]` routing (next-intl), all product/application/quality data in TypeScript data files (owner-editable), contact/quote handled via Next.js API routes with Nodemailer + WhatsApp placeholder. English only at launch; locale routing pre-wired for Hindi, Mandarin, Cantonese.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS 3, Framer Motion, next-intl 3.x, React Hook Form + Zod, Nodemailer, Lucide React, clsx + tailwind-merge

---

## File Map

```
paramount-foams-pvt-ltd/
├── middleware.ts                                    # next-intl locale routing
├── messages/
│   ├── en.json                                     # English strings
│   ├── hi.json                                     # Hindi stub
│   ├── zh-Hans.json                                # Mandarin stub
│   └── zh-Hant.json                                # Cantonese stub
└── src/
    ├── i18n.ts                                     # next-intl server config
    ├── types/index.ts                              # Product, Category, Application types
    ├── data/
    │   ├── products.ts                             # 17 products with full specs
    │   ├── categories.ts                           # 5 category definitions
    │   ├── applications.ts                         # 8 application sectors
    │   ├── rawMaterials.ts                         # 5 raw materials
    │   └── quality.ts                             # 8 standards + 4 process steps
    ├── lib/
    │   ├── utils.ts                                # cn() helper
    │   ├── email.ts                                # Nodemailer (placeholder config)
    │   └── whatsapp.ts                             # WhatsApp notification (placeholder)
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx                          # sticky, mobile hamburger, products dropdown
    │   │   ├── Footer.tsx                          # 4-column footer
    │   │   ├── PageHero.tsx                        # inner page hero (gradient)
    │   │   └── PageWrapper.tsx                     # pt-offset wrapper
    │   ├── ui/
    │   │   ├── Button.tsx
    │   │   ├── Badge.tsx
    │   │   ├── SectionHeading.tsx
    │   │   ├── ScrollReveal.tsx                    # Framer Motion fade-up wrapper
    │   │   └── AnimatedCounter.tsx                 # count-up on viewport enter
    │   ├── home/
    │   │   ├── HeroSection.tsx
    │   │   ├── StatsBar.tsx
    │   │   ├── FeaturedCategories.tsx
    │   │   ├── WhyUsSection.tsx
    │   │   ├── CustomBrandingBanner.tsx
    │   │   └── CTAStrip.tsx
    │   ├── products/
    │   │   ├── ProductCard.tsx
    │   │   ├── CategoryFilter.tsx                  # 'use client' tab filter
    │   │   ├── ProductGrid.tsx
    │   │   ├── ProductsCatalogue.tsx               # 'use client' filter+grid
    │   │   └── SpecTable.tsx
    │   ├── applications/
    │   │   ├── ApplicationCard.tsx
    │   │   └── ApplicationGrid.tsx
    │   ├── quality/
    │   │   ├── CertificationBadge.tsx
    │   │   └── TestingProcess.tsx
    │   └── contact/
    │       ├── ContactForm.tsx                     # 'use client' RHF form
    │       ├── QuoteForm.tsx                       # 'use client' RHF form
    │       └── ContactInfo.tsx
    └── app/
        ├── globals.css
        ├── [locale]/
        │   ├── layout.tsx                          # root html/body + NextIntlClientProvider
        │   ├── page.tsx                            # Home
        │   ├── about/page.tsx
        │   ├── products/
        │   │   ├── page.tsx                        # Catalogue
        │   │   ├── [category]/page.tsx             # Category landing
        │   │   └── [category]/[slug]/page.tsx      # Product detail
        │   ├── applications/
        │   │   ├── page.tsx
        │   │   └── [slug]/page.tsx
        │   ├── raw-materials/page.tsx
        │   ├── quality/page.tsx
        │   ├── downloads/page.tsx
        │   ├── contact/page.tsx
        │   └── not-found.tsx
        └── api/
            ├── contact/route.ts
            └── quote/route.ts
```

---

## Task 1: Bootstrap Project + Git Init

**Files:**
- Create: all project scaffolding via create-next-app
- Create: `middleware.ts`
- Create: `src/i18n.ts`
- Modify: `next.config.ts`
- Create: `.env.local`
- Create: `.gitignore` additions

- [ ] **Step 1: Initialise git and bootstrap Next.js**

```bash
cd /Users/vinayakgupta/Downloads/Paramount/paramount-foams-pvt-ltd
git init
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --no-git
```

Expected: Next.js 14 project files created. `src/app/layout.tsx`, `src/app/page.tsx`, `tailwind.config.ts`, `next.config.ts` are all present.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install framer-motion next-intl react-hook-form zod @hookform/resolvers nodemailer lucide-react clsx tailwind-merge
npm install --save-dev @types/nodemailer
```

Expected: `node_modules` updated, no peer dependency errors.

- [ ] **Step 3: Create `middleware.ts` at project root**

```typescript
// middleware.ts
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'hi', 'zh-Hans', 'zh-Hant'],
  defaultLocale: 'en',
  localePrefix: 'as-needed', // English has no URL prefix; /hi/products, /zh-Hans/products etc.
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
```

- [ ] **Step 4: Create `src/i18n.ts`**

```typescript
// src/i18n.ts
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`../messages/${locale}.json`)).default,
}));
```

- [ ] **Step 5: Update `next.config.ts`**

```typescript
// next.config.ts
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default withNextIntl(nextConfig);
```

- [ ] **Step 6: Create message files**

`messages/en.json`:
```json
{
  "nav": {
    "home": "Home",
    "about": "About Us",
    "products": "Products",
    "applications": "Applications",
    "rawMaterials": "Raw Materials",
    "quality": "Quality & Testing",
    "downloads": "Downloads",
    "contact": "Contact",
    "getQuote": "Get a Quote"
  },
  "hero": {
    "headline": "Engineering Excellence in XLPE Foam",
    "subheading": "India's trusted manufacturer of cross-linked polyethylene foam products — engineered for sports, agriculture, insulation, and construction.",
    "ctaProducts": "Explore Products",
    "ctaQuote": "Get a Quote"
  },
  "stats": {
    "years": "Years of Experience",
    "products": "Product Variants",
    "clients": "Satisfied Clients",
    "countries": "Export Countries"
  },
  "footer": {
    "tagline": "Engineering Excellence in XLPE Foam",
    "copyright": "© 2024 Paramount Foams Pvt Ltd. All rights reserved."
  }
}
```

`messages/hi.json`, `messages/zh-Hans.json`, `messages/zh-Hant.json`:
```json
{}
```

- [ ] **Step 7: Create `.env.local`**

```env
SMTP_HOST=placeholder
SMTP_PORT=587
SMTP_USER=placeholder@paramountfoams.com
SMTP_PASS=placeholder
CONTACT_EMAIL=info@paramountfoams.com
WHATSAPP_NUMBER=+91XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- [ ] **Step 8: Restructure app directory for `[locale]` routing**

```bash
# Move the generated layout and page into [locale]
mkdir -p src/app/\[locale\]
mv src/app/layout.tsx src/app/\[locale\]/layout.tsx
mv src/app/page.tsx src/app/\[locale\]/page.tsx
# Remove Next.js boilerplate styles from globals.css (keep only @tailwind directives)
```

- [ ] **Step 9: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts on `localhost:3000` (may show 404 since layout is not yet updated — that is fine).

- [ ] **Step 10: Commit**

```bash
git add .
git commit -m "feat: bootstrap Next.js 14 project with next-intl, tailwind, and dependencies"
```

---

## Task 2: Design System — Tailwind + Fonts + Globals

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Update `tailwind.config.ts` with design tokens**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          DEFAULT: '#1e3a8a',
        },
        accent: {
          DEFAULT: '#f59e0b',
          dark: '#d97706',
          light: '#fcd34d',
        },
        surface: '#f8fafc',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-sora)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%)',
        'gradient-hero': 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #1d4ed8 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 2: Replace `src/app/globals.css`**

```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans text-slate-800 antialiased;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    @apply font-heading;
  }
}

@layer utilities {
  .text-gradient {
    @apply bg-gradient-to-r from-primary-900 via-primary-500 to-primary-400 bg-clip-text text-transparent;
  }

  .bg-hero-pattern {
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts src/app/globals.css
git commit -m "feat: configure design system — navy/amber palette, Sora/Inter fonts"
```

---

## Task 3: TypeScript Types

**Files:**
- Create: `src/types/index.ts`

- [ ] **Step 1: Create `src/types/index.ts`**

```typescript
// src/types/index.ts

export type CategorySlug =
  | 'sports-fitness'
  | 'agricultural'
  | 'kids-education'
  | 'insulation-thermal'
  | 'construction-waterproofing';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  features: string[];
  applicationSlugs: string[];
  cataloguePdf?: string;
  image: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface Application {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  linkedProductSlugs: string[];
  useCases: string[];
}

export interface RawMaterial {
  id: string;
  name: string;
  chemicalName: string;
  role: string;
  description: string;
}

export interface QualityStandard {
  code: string;
  name: string;
  description: string;
  type: 'in-house' | 'third-party';
}

export interface TestingStep {
  step: number;
  title: string;
  description: string;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: define TypeScript types for products, categories, applications, quality"
```

---

## Task 4: Data Files

**Files:**
- Create: `src/data/categories.ts`
- Create: `src/data/products.ts`
- Create: `src/data/applications.ts`
- Create: `src/data/rawMaterials.ts`
- Create: `src/data/quality.ts`

- [ ] **Step 1: Create `src/data/categories.ts`**

```typescript
// src/data/categories.ts
import { Category } from '@/types';

export const categories: Category[] = [
  {
    slug: 'sports-fitness',
    name: 'Sports & Fitness',
    description:
      'High-performance XLPE foam products engineered for professional sports facilities, fitness centres, and athletic training.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    slug: 'agricultural',
    name: 'Agricultural',
    description:
      'Durable, easy-to-clean foam matting solutions designed for livestock comfort and hygiene in agricultural settings.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
  },
  {
    slug: 'kids-education',
    name: 'Kids & Education',
    description:
      'Safe, colourful, and non-toxic foam products for early childhood education, play areas, and developmental activities.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
  },
  {
    slug: 'insulation-thermal',
    name: 'Insulation & Thermal',
    description:
      'Advanced XLPE foam insulation for acoustic performance, thermal regulation, fire resistance, and energy efficiency.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    slug: 'construction-waterproofing',
    name: 'Construction & Waterproofing',
    description:
      'Robust foam solutions for roofing, waterproofing, and floor underlayment in residential and commercial construction.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
```

- [ ] **Step 2: Create `src/data/products.ts`**

```typescript
// src/data/products.ts
import { Product } from '@/types';

export const products: Product[] = [
  // ── Sports & Fitness ─────────────────────────────────────────────────────
  {
    id: 'yoga-mat',
    name: 'Yoga Mat',
    slug: 'yoga-mat',
    category: 'sports-fitness',
    shortDescription: 'High-density XLPE yoga mat with superior grip and cushioning.',
    description:
      'Our premium XLPE yoga mats deliver outstanding performance for practitioners at all levels. Engineered with a closed-cell structure that provides exceptional shock absorption, moisture resistance, and dimensional stability. The surface texture ensures a secure grip whether practising hot yoga or vigorous flow sequences.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '33–40 kg/m³' },
      { label: 'Thickness', value: '4 mm / 6 mm / 8 mm' },
      { label: 'Standard Size', value: '610 × 1830 mm' },
      { label: 'Operating Temp.', value: '-40°C to +70°C' },
      { label: 'Water Absorption', value: '< 0.1% (closed cell)' },
      { label: 'Colour', value: 'Custom (any RAL)' },
    ],
    features: [
      'Closed-cell structure — moisture and sweat resistant',
      'Non-toxic, odourless, skin-safe formulation',
      'Laser-imprint branding available',
      'Anti-skid textured surface',
      'Lightweight and easy to roll',
    ],
    applicationSlugs: ['sports', 'wellness'],
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
  },
  {
    id: 'gym-mat',
    name: 'Gym Mat',
    slug: 'gym-mat',
    category: 'sports-fitness',
    shortDescription: 'Commercial-grade XLPE gym flooring mat for heavy-use fitness facilities.',
    description:
      'Designed for high-traffic commercial gyms and training centres, our XLPE gym mats offer superior impact absorption and long-term durability. Resistant to sweat, cleaning chemicals, and heavy equipment loads.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '45–60 kg/m³' },
      { label: 'Thickness', value: '10 mm / 15 mm / 20 mm' },
      { label: 'Standard Size', value: '1000 × 2000 mm' },
      { label: 'Compressive Strength', value: '≥ 60 kPa (ISO 844)' },
      { label: 'Operating Temp.', value: '-40°C to +70°C' },
    ],
    features: [
      'Heavy-duty construction for commercial use',
      'Chemical-resistant surface',
      'Interlocking edge option available',
      'Custom dimensions on request',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    id: 'wrestling-mat',
    name: 'Wrestling Mat',
    slug: 'wrestling-mat',
    category: 'sports-fitness',
    shortDescription: 'Professional XLPE wrestling mat meeting competition-grade safety standards.',
    description:
      'Our XLPE wrestling mats are engineered to meet international competition requirements. High-density foam provides critical fall protection while the surface material ensures friction control for safe grappling.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '60–80 kg/m³' },
      { label: 'Thickness', value: '40 mm / 50 mm' },
      { label: 'Standard Size', value: '1200 × 2400 mm per panel' },
      { label: 'Shock Absorption', value: '≥ 75% (EN 12503)' },
    ],
    features: [
      'Competition-grade shock absorption',
      'Anti-slip base layer',
      'Panel-join system for seamless competition area',
      'Durable vinyl cover option available',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80',
  },
  {
    id: 'kabaddi-mat',
    name: 'Kabaddi Mat',
    slug: 'kabaddi-mat',
    category: 'sports-fitness',
    shortDescription: 'Regulation XLPE kabaddi court mat — compliant with national federation standards.',
    description:
      'Purpose-built for kabaddi, our XLPE mats provide the ideal combination of surface traction and cushioning required for this high-impact contact sport. Available in regulation court dimensions.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '55–70 kg/m³' },
      { label: 'Thickness', value: '30 mm / 40 mm' },
      { label: 'Court Size', value: '13 × 10 m (regulation) — panels supplied' },
    ],
    features: [
      'Regulation court layout markings available',
      'High-friction surface coating',
      'Rapid-join panel system',
    ],
    applicationSlugs: ['sports'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
  },
  {
    id: 'sports-flooring-mat',
    name: 'Sports Flooring Mat',
    slug: 'sports-flooring-mat',
    category: 'sports-fitness',
    shortDescription: 'Modular XLPE sports flooring for multipurpose indoor courts and arenas.',
    description:
      'Our modular XLPE sports flooring system is designed for multipurpose indoor facilities including basketball courts, badminton courts, and multipurpose sports halls. The interlocking panel design allows quick installation and removal.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '40–55 kg/m³' },
      { label: 'Thickness', value: '8 mm / 10 mm' },
      { label: 'Panel Size', value: '500 × 500 mm (interlocking)' },
    ],
    features: [
      'Interlocking panel system — tool-free installation',
      'Suitable for multipurpose indoor sports',
      'Shock-absorbing sub-layer',
    ],
    applicationSlugs: ['sports', 'construction'],
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
  },
  {
    id: 'yoga-block',
    name: 'Yoga Block',
    slug: 'yoga-block',
    category: 'sports-fitness',
    shortDescription: 'Firm XLPE yoga block for alignment support and balance training.',
    description:
      'Precision-cut XLPE yoga blocks offer consistent density and dimensional accuracy for yoga alignment practice. Lighter than cork, more durable than EVA foam.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '55–65 kg/m³' },
      { label: 'Standard Size', value: '230 × 150 × 75 mm' },
      { label: 'Weight', value: '≈ 180 g' },
    ],
    features: [
      'Lightweight and firm',
      'Moisture-resistant closed-cell surface',
      'Custom colours and laser-imprint branding available',
    ],
    applicationSlugs: ['wellness'],
    image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=800&q=80',
  },
  {
    id: 'yoga-roller',
    name: 'Yoga Roller',
    slug: 'yoga-roller',
    category: 'sports-fitness',
    shortDescription: 'High-density XLPE foam roller for myofascial release and recovery.',
    description:
      'Our XLPE foam rollers are engineered for deep-tissue myofascial release, physiotherapy, and balance training. High-density cross-linked foam maintains shape under repeated body-weight loads.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '80–100 kg/m³' },
      { label: 'Diameter', value: '150 mm' },
      { label: 'Length', value: '300 mm / 450 mm / 600 mm' },
    ],
    features: [
      'High-density for deep-tissue work',
      'Custom surface textures available',
      'Laser-imprint branding',
    ],
    applicationSlugs: ['wellness', 'sports'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
  },

  // ── Agricultural ─────────────────────────────────────────────────────────
  {
    id: 'cow-mat',
    name: 'Cow Mat',
    slug: 'cow-mat',
    category: 'agricultural',
    shortDescription: 'Thick, durable XLPE cow mats for improved livestock comfort and hygiene.',
    description:
      'Our agricultural XLPE cow mats improve cattle welfare by providing cushioning, thermal insulation, and slip resistance on hard concrete barn floors. Closed-cell construction prevents bacterial infiltration and simplifies cleaning.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '60–80 kg/m³' },
      { label: 'Thickness', value: '15 mm / 20 mm / 25 mm' },
      { label: 'Standard Size', value: '1000 × 2000 mm' },
      { label: 'Surface', value: 'Anti-slip ribbed pattern' },
      { label: 'Hygiene', value: 'Closed-cell — no bacterial retention' },
    ],
    features: [
      'Anti-slip ribbed surface pattern',
      'Easy to clean — hose-down or disinfect',
      'Thermal insulation from cold concrete',
      'Long service life — resistant to urine and disinfectants',
    ],
    applicationSlugs: ['agriculture'],
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
  },

  // ── Kids & Education ─────────────────────────────────────────────────────
  {
    id: 'kids-puzzle-mat',
    name: 'Kids Fun & Education Puzzle Mat',
    slug: 'kids-puzzle-mat',
    category: 'kids-education',
    shortDescription: 'Colourful interlocking XLPE puzzle mats for safe play areas and classrooms.',
    description:
      'Our XLPE puzzle mats are designed for early childhood play areas, preschool classrooms, and home play rooms. Non-toxic, odourless foam tiles interlock to create a soft, safe flooring surface with educational prints.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '30–40 kg/m³' },
      { label: 'Thickness', value: '10 mm / 12 mm' },
      { label: 'Tile Size', value: '300 × 300 mm (interlocking)' },
      { label: 'Safety', value: 'Non-toxic, EN 71 compliant formulation' },
    ],
    features: [
      'Non-toxic and odourless — safe for children',
      'Interlocking puzzle-edge tiles — no tools needed',
      'Educational alphabet/number prints available',
      'Easy to clean — wipe or wash',
      'Custom colours and prints on request',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
  },
  {
    id: 'puzzle-block',
    name: 'Puzzle Block',
    slug: 'puzzle-block',
    category: 'kids-education',
    shortDescription: 'Soft XLPE puzzle blocks for tactile learning and creative play.',
    description:
      'Lightweight and safe XLPE puzzle blocks for toddler development activities. Available in geometric shapes, alphabets, and number forms for early learning.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '28–35 kg/m³' },
      { label: 'Safety', value: 'Non-toxic, EN 71 compliant' },
      { label: 'Sizes', value: 'Various — as per design' },
    ],
    features: [
      'Soft and safe for toddlers',
      'Bright, fade-resistant colours',
      'Custom shapes and prints available',
    ],
    applicationSlugs: ['kids-education'],
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80',
  },

  // ── Insulation & Thermal ─────────────────────────────────────────────────
  {
    id: 'acco-isolate-acoustic',
    name: 'Acco Isolate Acoustic Insulation',
    slug: 'acco-isolate-acoustic',
    category: 'insulation-thermal',
    shortDescription: 'High-performance XLPE acoustic insulation for walls, floors, and ceilings.',
    description:
      'Acco Isolate is our flagship acoustic insulation product, designed to significantly reduce impact noise and airborne sound transmission in residential, commercial, and industrial buildings.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '25–33 kg/m³' },
      { label: 'Thickness', value: '3 mm / 5 mm / 8 mm / 10 mm' },
      { label: 'Sound Reduction', value: 'ΔLw ≥ 17 dB (ISO 717-2)' },
      { label: 'Thermal Conductivity', value: 'λ = 0.040 W/m·K at 10°C' },
      { label: 'Operating Temp.', value: '-40°C to +80°C' },
    ],
    features: [
      'High sound attenuation — reduces impact and airborne noise',
      'Closed-cell structure — moisture resistant',
      'Lightweight and easy to install',
      'Compatible with all floor types',
    ],
    applicationSlugs: ['construction', 'insulation'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'thermo-isolate',
    name: 'Thermo Isolate Insulation',
    slug: 'thermo-isolate',
    category: 'insulation-thermal',
    shortDescription: 'XLPE thermal insulation for HVAC, pipes, and building envelopes.',
    description:
      'Thermo Isolate provides superior resistance to heat transfer in HVAC ductwork, pipe insulation, and building envelope applications. High water vapour resistance prevents condensation.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '22–30 kg/m³' },
      { label: 'Thickness', value: '6 mm to 50 mm' },
      { label: 'Thermal Conductivity', value: 'λ = 0.038 W/m·K at 10°C' },
      { label: 'Water Vapour Resistance', value: 'μ > 10,000' },
      { label: 'Operating Temp.', value: '-50°C to +90°C' },
    ],
    features: [
      'Excellent thermal resistance',
      'High water vapour diffusion resistance — prevents condensation',
      'Flexible and easy to cut and install',
      'Available in rolls and sheets',
    ],
    applicationSlugs: ['construction', 'insulation', 'automotive'],
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80',
  },
  {
    id: 'fr-xpe',
    name: 'FR-XPE Fire Retardant Foam',
    slug: 'fr-xpe',
    category: 'insulation-thermal',
    shortDescription: 'Flame-retardant XLPE foam with halogen-free fire resistance.',
    description:
      'FR-XPE is our flame-retardant XLPE foam formulated with halogen-free fire-retardant additives. Designed for applications where fire safety compliance is mandatory, including automotive, rail, and commercial buildings.',
    specs: [
      { label: 'Material', value: 'FR Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '25–35 kg/m³' },
      { label: 'Fire Rating', value: 'UL 94 HBF / FMVSS 302 (verify with test certificate)' },
      { label: 'FR System', value: 'Halogen-free phosphorus-based' },
      { label: 'Thickness', value: '3 mm to 30 mm' },
      { label: 'Operating Temp.', value: '-40°C to +80°C' },
    ],
    features: [
      'Halogen-free flame-retardant system',
      'Self-extinguishing — does not sustain combustion',
      'Suitable for automotive, rail, and building applications',
      'Test certificates available on request',
    ],
    applicationSlugs: ['automotive', 'construction', 'insulation'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  },
  {
    id: 'reflective-insulation',
    name: 'Reflective Insulation',
    slug: 'reflective-insulation',
    category: 'insulation-thermal',
    shortDescription: 'Multi-layer XLPE foam with aluminium foil facing for radiant heat barrier.',
    description:
      'Our Reflective Insulation combines an XLPE foam core with a high-reflectivity aluminium foil facing, creating an effective radiant heat barrier for roofing, walls, and roof terraces.',
    specs: [
      { label: 'Core Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Facing', value: 'Aluminium foil (both sides)' },
      { label: 'Total Thickness', value: '3 mm / 5 mm / 8 mm' },
      { label: 'Reflectivity', value: '≥ 97%' },
      { label: 'Thermal Resistance', value: 'R = 1.2 m²·K/W (5 mm, ASTM C518)' },
    ],
    features: [
      '≥ 97% radiant heat reflection',
      'Lightweight — reduces structural load',
      'Moisture-resistant — suitable for high-humidity roofing applications',
      'Easy to install — cut and staple or tape',
    ],
    applicationSlugs: ['construction', 'insulation'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },

  // ── Construction & Waterproofing ─────────────────────────────────────────
  {
    id: 'waterproofing-foam-sheet',
    name: 'Waterproofing Foam Sheet',
    slug: 'waterproofing-foam-sheet',
    category: 'construction-waterproofing',
    shortDescription: 'Closed-cell XLPE waterproofing membrane for below-grade and roof applications.',
    description:
      'Our XLPE waterproofing foam sheets provide a durable, closed-cell moisture barrier for basements, podium slabs, terraces, and below-grade structures. Closed-cell construction provides negligible water absorption.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '30–40 kg/m³' },
      { label: 'Thickness', value: '3 mm / 5 mm / 8 mm / 10 mm' },
      { label: 'Water Absorption', value: '< 0.05% by volume (ASTM D2842)' },
      { label: 'Sheet Size', value: '1200 × 2400 mm / rolls available' },
    ],
    features: [
      'Closed-cell — negligible water absorption',
      'Resistant to root penetration',
      'Chemical resistant — suitable for sewage and groundwater exposure',
    ],
    applicationSlugs: ['construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
  },
  {
    id: 'roofing-sheet',
    name: 'Roofing Sheet',
    slug: 'roofing-sheet',
    category: 'construction-waterproofing',
    shortDescription: 'XLPE foam roofing sheets for thermal and waterproof roof deck insulation.',
    description:
      'Our XLPE roofing sheets offer a combined waterproofing and thermal insulation solution for flat and low-pitch roofs. UV-stabilised surface suitable for exposed applications.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '28–35 kg/m³' },
      { label: 'Thickness', value: '5 mm / 8 mm / 10 mm / 15 mm' },
      { label: 'UV Resistance', value: 'UV-stabilised formulation' },
      { label: 'Sheet Size', value: '1000 × 2000 mm' },
    ],
    features: [
      'UV-stabilised surface — suitable for exposed roof applications',
      'Combined thermal and waterproofing function',
      'Lightweight — reduces dead load on structure',
    ],
    applicationSlugs: ['construction', 'waterproofing'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: 'floor-underlayment',
    name: 'Floor Underlayment',
    slug: 'floor-underlayment',
    category: 'construction-waterproofing',
    shortDescription: 'XLPE foam underlay for laminate, hardwood, and vinyl floor installations.',
    description:
      'Our XLPE floor underlayment provides acoustic and thermal isolation beneath laminate, engineered hardwood, and luxury vinyl tile (LVT) flooring. Closed-cell construction doubles as a vapour barrier.',
    specs: [
      { label: 'Material', value: 'Cross-linked Polyethylene (XLPE)' },
      { label: 'Density', value: '22–30 kg/m³' },
      { label: 'Thickness', value: '2 mm / 3 mm / 5 mm' },
      { label: 'Compressive Strength', value: '≥ 40 kPa (ISO 844)' },
      { label: 'Sound Reduction', value: 'ΔLw ≥ 14 dB (3 mm)' },
      { label: 'Roll Width', value: '1000 mm / 1200 mm' },
    ],
    features: [
      'Acts as integrated vapour barrier',
      'Improves underfoot comfort',
      'Easy to cut and lay — no adhesive required',
      'Compatible with underfloor heating systems',
    ],
    applicationSlugs: ['construction', 'insulation'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return products.filter((p) => slugs.includes(p.slug));
}
```

- [ ] **Step 3: Create `src/data/applications.ts`**

```typescript
// src/data/applications.ts
import { Application } from '@/types';

export const applications: Application[] = [
  {
    id: 'sports',
    name: 'Sports & Athletics',
    slug: 'sports',
    description:
      'XLPE foam provides the ideal combination of impact absorption, dimensional stability, and surface grip required for professional and recreational sports facilities.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    linkedProductSlugs: ['yoga-mat', 'gym-mat', 'wrestling-mat', 'kabaddi-mat', 'sports-flooring-mat'],
    useCases: [
      'Professional competition surfaces for wrestling and kabaddi',
      'Gymnasium and fitness centre flooring',
      'Multipurpose indoor sports court underlayment',
      'Protective matting for wall and post padding',
    ],
  },
  {
    id: 'wellness',
    name: 'Wellness & Yoga',
    slug: 'wellness',
    description:
      'Premium XLPE foam products engineered for the wellness industry — from yoga studios to physiotherapy clinics.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
    linkedProductSlugs: ['yoga-mat', 'yoga-block', 'yoga-roller'],
    useCases: [
      'Yoga studio equipment',
      'Physiotherapy and rehabilitation aids',
      'Pilates studio flooring and props',
      'Branded wellness product OEM',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Livestock',
    slug: 'agriculture',
    description:
      'Agricultural XLPE foam products improve livestock welfare, productivity, and hygiene in modern farming operations.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    linkedProductSlugs: ['cow-mat'],
    useCases: [
      'Dairy cattle barn flooring',
      'Milking parlour mats',
      'Poultry and pig housing flooring',
      'Veterinary examination table surfaces',
    ],
  },
  {
    id: 'kids-education',
    name: 'Kids & Education',
    slug: 'kids-education',
    description:
      'Safe, colourful XLPE foam products for early childhood education, day-care facilities, and home play areas.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    linkedProductSlugs: ['kids-puzzle-mat', 'puzzle-block'],
    useCases: [
      'Preschool and kindergarten flooring',
      'Home play room surfaces',
      'Day-care centre activity areas',
      'Educational toy manufacturing',
    ],
  },
  {
    id: 'insulation',
    name: 'Building Insulation',
    slug: 'insulation',
    description:
      'High-performance XLPE foam insulation for thermal, acoustic, and vapour control in residential, commercial, and industrial buildings.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    linkedProductSlugs: ['acco-isolate-acoustic', 'thermo-isolate', 'fr-xpe', 'reflective-insulation', 'floor-underlayment'],
    useCases: [
      'Under-slab thermal insulation',
      'HVAC duct and pipe insulation',
      'Acoustic underlay for floors',
      'Roof and wall insulation',
    ],
  },
  {
    id: 'construction',
    name: 'Construction & Waterproofing',
    slug: 'construction',
    description:
      'Durable XLPE foam solutions for waterproofing, roofing, and flooring in residential and commercial construction projects.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    linkedProductSlugs: ['waterproofing-foam-sheet', 'roofing-sheet', 'floor-underlayment', 'acco-isolate-acoustic', 'sports-flooring-mat'],
    useCases: [
      'Flat roof waterproofing',
      'Below-grade basement waterproofing',
      'Laminate and LVT floor underlayment',
      'Expansion joint filler in concrete',
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    slug: 'automotive',
    description:
      'Lightweight XLPE foam components for noise, vibration, and harshness (NVH) control and thermal management in automotive applications.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    linkedProductSlugs: ['thermo-isolate', 'fr-xpe'],
    useCases: [
      'Under-bonnet thermal insulation',
      'Door panel and headliner acoustic insulation',
      'Floor and dashboard NVH padding',
      'EV battery thermal management padding',
    ],
  },
  {
    id: 'waterproofing',
    name: 'Waterproofing',
    slug: 'waterproofing',
    description:
      'Closed-cell XLPE foam with negligible water absorption — the material of choice for demanding waterproofing applications.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    linkedProductSlugs: ['waterproofing-foam-sheet', 'roofing-sheet', 'reflective-insulation'],
    useCases: [
      'Podium slab and terrace waterproofing',
      'Swimming pool surround insulation',
      'Cold storage vapour barrier',
      'Marine and boat hull insulation',
    ],
  },
];

export function getApplicationBySlug(slug: string): Application | undefined {
  return applications.find((a) => a.slug === slug);
}

export function getApplicationsBySlugs(slugs: string[]): Application[] {
  return applications.filter((a) => slugs.includes(a.slug));
}
```

- [ ] **Step 4: Create `src/data/rawMaterials.ts`**

```typescript
// src/data/rawMaterials.ts
import { RawMaterial } from '@/types';

export const rawMaterials: RawMaterial[] = [
  {
    id: 'ldpe-resin',
    name: 'Base Resin',
    chemicalName: 'Low-Density Polyethylene (LDPE / LLDPE)',
    role: 'Matrix polymer — provides the fundamental foam structure.',
    description:
      'Virgin-grade LDPE or LLDPE resin forms the structural backbone of our XLPE foam. The base resin grade is selected based on the target density, flexibility, and operating temperature of the final product.',
  },
  {
    id: 'blowing-agent',
    name: 'Chemical Blowing Agent',
    chemicalName: 'Azodicarbonamide (AC Blowing Agent)',
    role: 'Generates the cellular foam structure through controlled gas evolution.',
    description:
      'Azodicarbonamide (ADCA) decomposes upon heating to release nitrogen and carbon dioxide, expanding the polymer melt into a controlled, uniform closed-cell foam structure.',
  },
  {
    id: 'crosslinking-agent',
    name: 'Crosslinking Agent',
    chemicalName: 'Dicumyl Peroxide (DCP)',
    role: 'Creates chemical crosslinks between polymer chains — the defining characteristic of XLPE foam.',
    description:
      'Dicumyl peroxide initiates free-radical crosslinking, converting linear polyethylene chains into a three-dimensional thermoset network. This gives XLPE foam its superior heat resistance, dimensional stability, and mechanical durability compared to non-crosslinked EPE foam.',
  },
  {
    id: 'fr-additive',
    name: 'Flame Retardant Additive',
    chemicalName: 'Halogen-Free Phosphorus-Based FR System',
    role: 'Imparts fire resistance without halogenated compounds.',
    description:
      'For our FR-XPE product line, we use a halogen-free flame retardant system based on phosphorus compounds or aluminium trihydrate (ATH). This system meets RoHS requirements while providing effective flame retardancy.',
  },
  {
    id: 'colorants',
    name: 'Colorants & Pigments',
    chemicalName: 'Inorganic and organic pigment masterbatches',
    role: 'Provides consistent, fade-resistant colour throughout the foam body.',
    description:
      'All foam products can be manufactured in custom colours using pigment masterbatches compatible with polyethylene. Colour is incorporated into the melt mix — consistent throughout the foam body, not surface-applied.',
  },
];

export const manufacturingProcess = [
  {
    step: 1,
    title: 'Compounding',
    description:
      'Base resin, blowing agent, crosslinking agent, and additives are dry-mixed and compounded into a homogeneous masterbatch.',
  },
  {
    step: 2,
    title: 'Extrusion',
    description:
      'The compound is extruded into sheet or roll form using a single-screw extruder at controlled temperature profiles.',
  },
  {
    step: 3,
    title: 'Crosslinking',
    description:
      'Sheets pass through a crosslinking oven where peroxide decomposition creates the polymer network that defines XLPE performance.',
  },
  {
    step: 4,
    title: 'Foaming',
    description:
      'Crosslinked sheets enter the foaming furnace. Controlled thermal decomposition of the blowing agent expands the foam to target density.',
  },
  {
    step: 5,
    title: 'Finishing',
    description:
      'Foamed sheets are cooled, cut to size, tested for quality parameters, and rolled or palletised for dispatch.',
  },
];
```

- [ ] **Step 5: Create `src/data/quality.ts`**

```typescript
// src/data/quality.ts
import { QualityStandard, TestingStep } from '@/types';

export const qualityStandards: QualityStandard[] = [
  {
    code: 'IS 12544',
    name: 'BIS Standard for Polyethylene Foam',
    description:
      'Bureau of Indian Standards specification for polyethylene foam products covering density, tensile strength, elongation at break, and dimensional tolerances.',
    type: 'third-party',
  },
  {
    code: 'ISO 844',
    name: 'Compressive Strength of Rigid Cellular Plastics',
    description:
      'International standard for measuring compressive stress and compressive modulus at 25% and 50% deflection.',
    type: 'in-house',
  },
  {
    code: 'ASTM D1621',
    name: 'Compressive Properties of Rigid Cellular Plastics',
    description:
      'ASTM standard for determining compressive strength and modulus of cellular plastics, widely referenced by export customers.',
    type: 'in-house',
  },
  {
    code: 'ISO 1798',
    name: 'Tensile Strength & Elongation',
    description:
      'Standard for determining tensile strength and elongation at break of flexible cellular polymeric materials.',
    type: 'in-house',
  },
  {
    code: 'ASTM D2842',
    name: 'Water Absorption of Rigid Cellular Plastics',
    description:
      'Measures water absorption of closed-cell foam under immersion — critical for waterproofing and insulation products.',
    type: 'in-house',
  },
  {
    code: 'ISO 717-2',
    name: 'Acoustic Impact Noise Reduction',
    description:
      'Measurement of sound reduction index for building elements — used to rate our floor underlay and insulation products.',
    type: 'third-party',
  },
  {
    code: 'UL 94 HBF',
    name: 'Flammability of Plastic Materials',
    description:
      'UL 94 horizontal burn test for flexible foam materials. Required for FR-XPE and automotive applications.',
    type: 'third-party',
  },
  {
    code: 'ASTM C518',
    name: 'Thermal Conductivity (Heat Flow Meter)',
    description:
      'Standard test method for measuring thermal conductivity (λ value) of insulation materials.',
    type: 'in-house',
  },
];

export const testingProcess: TestingStep[] = [
  {
    step: 1,
    title: 'Raw Material Inspection',
    description:
      'All incoming raw materials — resin, blowing agent, crosslinker, additives — are tested for MFI, moisture content, and batch conformance before release to production.',
  },
  {
    step: 2,
    title: 'In-Process Quality Control',
    description:
      'Process parameters (melt temperature, crosslinking time, expansion ratio) are monitored continuously. Inline density checks are performed at defined intervals.',
  },
  {
    step: 3,
    title: 'Finished Product Testing',
    description:
      'Each production batch is tested for density (kg/m³), thickness tolerance, compressive strength, tensile strength, and elongation per applicable standards.',
  },
  {
    step: 4,
    title: 'Third-Party Certification',
    description:
      'Select products undergo independent testing at NABL-accredited laboratories for IS 12544, ISO 717-2, and UL 94 certification. Test reports available on request.',
  },
];
```

- [ ] **Step 6: Commit**

```bash
git add src/data/ src/types/
git commit -m "feat: add all data files — 17 products, 5 categories, 8 applications, quality standards"
```

---

## Task 5: Lib Utilities

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/lib/email.ts`
- Create: `src/lib/whatsapp.ts`

- [ ] **Step 1: Create `src/lib/utils.ts`**

```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Create `src/lib/email.ts`**

```typescript
// src/lib/email.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.placeholder.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'placeholder',
    pass: process.env.SMTP_PASS || 'placeholder',
  },
});

export interface EmailPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

export async function sendContactEmail(data: EmailPayload): Promise<void> {
  if (process.env.NODE_ENV === 'development') {
    console.log('[EMAIL — dev] Would send to', process.env.CONTACT_EMAIL);
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  await transporter.sendMail({
    from: `"Paramount Foams Website" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL,
    subject: `New Inquiry from ${data.name} — ${data.company}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Company:</strong> ${data.company}</p>
      <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br/>')}</p>
    `,
    replyTo: data.email,
  });
}
```

- [ ] **Step 3: Create `src/lib/whatsapp.ts`**

```typescript
// src/lib/whatsapp.ts
// Placeholder implementation — replace with Twilio or WhatsApp Business API in production

export async function sendWhatsAppNotification(message: string): Promise<void> {
  const number = process.env.WHATSAPP_NUMBER?.replace(/\D/g, '');

  if (process.env.NODE_ENV === 'development') {
    console.log(`[WHATSAPP — dev] To: ${number}`);
    console.log(message);
    return;
  }

  if (!number) {
    console.warn('[WHATSAPP] WHATSAPP_NUMBER not configured — skipping notification');
    return;
  }

  // TODO: Integrate with Twilio Programmable Messaging or WhatsApp Business API
  // Example Twilio:
  // await twilioClient.messages.create({ from: 'whatsapp:+14155238886', to: `whatsapp:+${number}`, body: message });
  console.log(`[WHATSAPP] Notification queued for +${number}`);
}
```

- [ ] **Step 4: Commit**

```bash
git add src/lib/
git commit -m "feat: add utility helpers — cn(), email sender (placeholder), WhatsApp notifier (placeholder)"
```

---

## Task 6: Shared UI Components

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/SectionHeading.tsx`
- Create: `src/components/ui/ScrollReveal.tsx`
- Create: `src/components/ui/AnimatedCounter.tsx`

- [ ] **Step 1: Create `src/components/ui/Button.tsx`**

```tsx
// src/components/ui/Button.tsx
import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-dark shadow-md hover:shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-primary hover:bg-primary-50',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent',
        'disabled:opacity-60 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create `src/components/ui/Badge.tsx`**

```tsx
// src/components/ui/Badge.tsx
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'gray';
  className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
  const variants = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    accent: 'bg-accent/10 text-accent-dark border-accent/20',
    gray: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 3: Create `src/components/ui/SectionHeading.tsx`**

```tsx
// src/components/ui/SectionHeading.tsx
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-900 mb-4">{title}</h2>
      {subtitle && (
        <p
          className={cn(
            'text-slate-600 text-lg leading-relaxed',
            align === 'center' && 'max-w-3xl mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/ui/ScrollReveal.tsx`**

```tsx
// src/components/ui/ScrollReveal.tsx
'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 5: Create `src/components/ui/AnimatedCounter.tsx`**

```tsx
// src/components/ui/AnimatedCounter.tsx
'use client';
import { useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef(null);
  const isInView = useInView(triggerRef, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });

  useEffect(() => {
    if (isInView) motionValue.set(target);
  }, [isInView, motionValue, target]);

  useEffect(() => {
    return springValue.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      }
    });
  }, [springValue, prefix, suffix]);

  return (
    <span ref={triggerRef} className={className}>
      <span ref={ref}>
        {prefix}0{suffix}
      </span>
    </span>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add shared UI components — Button, Badge, SectionHeading, ScrollReveal, AnimatedCounter"
```

---

## Task 7: Layout Components

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/PageHero.tsx`
- Create: `src/components/layout/PageWrapper.tsx`
- Modify: `src/app/[locale]/layout.tsx`

- [ ] **Step 1: Create `src/components/layout/PageHero.tsx`**

```tsx
// src/components/layout/PageHero.tsx
import { cn } from '@/lib/utils';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function PageHero({ title, subtitle, className }: PageHeroProps) {
  return (
    <section className={cn('bg-gradient-hero py-20 pt-36', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">{title}</h1>
        {subtitle && (
          <p className="text-blue-200 text-xl max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/components/layout/PageWrapper.tsx`**

```tsx
// src/components/layout/PageWrapper.tsx
import { cn } from '@/lib/utils';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return <div className={cn('pt-16 lg:pt-20', className)}>{children}</div>;
}
```

- [ ] **Step 3: Create `src/components/layout/Navbar.tsx`**

```tsx
// src/components/layout/Navbar.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { categories } from '@/data/categories';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome ? 'bg-white shadow-md' : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-brand flex items-center justify-center shrink-0">
              <span className="text-white font-heading font-bold text-base">P</span>
            </div>
            <div className="hidden sm:block leading-tight">
              <p
                className={cn(
                  'font-heading font-bold text-base transition-colors',
                  scrolled || !isHome ? 'text-primary-900' : 'text-white'
                )}
              >
                Paramount Foams
              </p>
              <p className={cn('text-xs', scrolled || !isHome ? 'text-slate-400' : 'text-blue-200')}>
                Pvt Ltd
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {[
              { href: '/about', label: 'About' },
              { href: '/applications', label: 'Applications' },
              { href: '/raw-materials', label: 'Raw Materials' },
              { href: '/quality', label: 'Quality' },
              { href: '/downloads', label: 'Downloads' },
            ].map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                scrolled={scrolled || !isHome}
                active={pathname.startsWith(link.href)}
              >
                {link.label}
              </NavLink>
            ))}

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <NavLink
                href="/products"
                scrolled={scrolled || !isHome}
                active={pathname.startsWith('/products')}
                className="flex items-center gap-1"
              >
                Products
                <ChevronDown
                  className={cn('w-3.5 h-3.5 transition-transform', productsOpen && 'rotate-180')}
                />
              </NavLink>
              {productsOpen && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 mt-1">
                  <Link
                    href="/products"
                    className="block px-4 py-2 text-sm text-slate-500 hover:bg-slate-50 font-medium"
                  >
                    All Products
                  </Link>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-primary-50 hover:text-primary transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <NavLink
              href="/contact"
              scrolled={scrolled || !isHome}
              active={pathname === '/contact'}
            >
              Contact
            </NavLink>
            <Link
              href="/contact#quote"
              className="bg-accent text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-accent-dark transition-colors shadow-sm"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn(
              'lg:hidden p-2 rounded-lg',
              scrolled || !isHome ? 'text-primary-900' : 'text-white'
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-0.5 shadow-lg">
          {[
            { href: '/', label: 'Home' },
            { href: '/about', label: 'About Us' },
            { href: '/products', label: 'All Products' },
            ...categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name, indent: true })),
            { href: '/applications', label: 'Applications' },
            { href: '/raw-materials', label: 'Raw Materials' },
            { href: '/quality', label: 'Quality & Testing' },
            { href: '/downloads', label: 'Downloads' },
            { href: '/contact', label: 'Contact' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'block py-2.5 font-medium text-slate-700 border-b border-slate-50 last:border-0',
                (item as { indent?: boolean }).indent && 'pl-6 text-sm text-slate-500 font-normal'
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact#quote"
            className="block w-full text-center bg-accent text-white px-5 py-3 rounded-xl font-semibold mt-3"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  children,
  scrolled,
  active,
  className,
}: {
  href: string;
  children: React.ReactNode;
  scrolled: boolean;
  active: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        active
          ? scrolled
            ? 'text-primary bg-primary-50'
            : 'text-white bg-white/10'
          : scrolled
          ? 'text-slate-700 hover:text-primary hover:bg-slate-50'
          : 'text-blue-100 hover:text-white hover:bg-white/10',
        className
      )}
    >
      {children}
    </Link>
  );
}
```

- [ ] **Step 4: Create `src/components/layout/Footer.tsx`**

```tsx
// src/components/layout/Footer.tsx
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { categories } from '@/data/categories';

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="font-heading font-bold text-white">P</span>
              </div>
              <div className="leading-tight">
                <p className="font-heading font-bold text-base">Paramount Foams</p>
                <p className="text-xs text-blue-300">Pvt Ltd</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              India&apos;s trusted manufacturer of cross-linked polyethylene (XLPE) foam products.
              Engineered for performance, built for scale.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Products
            </h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-blue-300 hover:text-white text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Company
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/raw-materials', label: 'Raw Materials' },
                { href: '/applications', label: 'Applications' },
                { href: '/quality', label: 'Quality & Testing' },
                { href: '/downloads', label: 'Downloads' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span className="text-blue-200 text-sm">Placeholder Address, Industrial Area, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+91XXXXXXXXXX" className="text-blue-200 hover:text-white text-sm">
                  +91 XXXX XXX XXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  className="text-blue-200 hover:text-white text-sm"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href="mailto:info@paramountfoams.com"
                  className="text-blue-200 hover:text-white text-sm"
                >
                  info@paramountfoams.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-blue-300 text-sm">
            © 2024 Paramount Foams Pvt Ltd. All rights reserved.
          </p>
          <p className="text-blue-400 text-xs">XLPE Foam Manufacturer — Made in India</p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Replace `src/app/[locale]/layout.tsx`**

```tsx
// src/app/[locale]/layout.tsx
import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Paramount Foams Pvt Ltd — XLPE Foam Manufacturer India',
    template: '%s | Paramount Foams',
  },
  description:
    "India's trusted manufacturer of cross-linked polyethylene (XLPE) foam products for sports, agriculture, insulation, and construction.",
  keywords: ['XLPE foam', 'cross-linked polyethylene', 'foam manufacturer', 'India', 'yoga mat', 'insulation foam'],
};

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'hi' },
    { locale: 'zh-Hans' },
    { locale: 'zh-Hant' },
  ];
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Verify layout renders**

```bash
npm run dev
```

Open `http://localhost:3000`. Expected: Navbar at top, Footer at bottom, no TypeScript errors in terminal.

- [ ] **Step 7: Commit**

```bash
git add src/components/layout/ src/app/\[locale\]/layout.tsx
git commit -m "feat: add Navbar, Footer, PageHero, PageWrapper and locale layout"
```

---

## Task 8: Home Page Components + Assembly

**Files:**
- Create: `src/components/home/HeroSection.tsx`
- Create: `src/components/home/StatsBar.tsx`
- Create: `src/components/home/FeaturedCategories.tsx`
- Create: `src/components/home/WhyUsSection.tsx`
- Create: `src/components/home/CustomBrandingBanner.tsx`
- Create: `src/components/home/CTAStrip.tsx`
- Modify: `src/app/[locale]/page.tsx`

- [ ] **Step 1: Create `src/components/home/HeroSection.tsx`**

```tsx
// src/components/home/HeroSection.tsx
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Package } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-hero-pattern" />
      <Image
        src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1920&q=80"
        alt="Paramount Foams manufacturing facility"
        fill
        className="object-cover opacity-10 mix-blend-luminosity"
        priority
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-200 text-sm font-medium px-4 py-2 rounded-full border border-white/20 mb-6">
              <Package className="w-4 h-4" />
              XLPE Foam Manufacturer — Made in India
            </span>
          </motion.div>

          <motion.h1
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Engineering Excellence
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100">
              in XLPE Foam
            </span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            India&apos;s trusted manufacturer of cross-linked polyethylene foam products —
            engineered for sports, agriculture, insulation, and construction. Bulk supply with
            custom laser-imprint branding.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Explore Products <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact#quote"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all"
            >
              Get a Quote
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 720 0 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/components/home/StatsBar.tsx`**

```tsx
// src/components/home/StatsBar.tsx
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 17, suffix: '+', label: 'Product Variants' },
  { value: 500, suffix: '+', label: 'Satisfied Clients' },
  { value: 8, suffix: '+', label: 'Export Countries' },
];

export function StatsBar() {
  return (
    <section className="bg-primary py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="font-heading text-4xl lg:text-5xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-blue-200 text-sm font-medium">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create `src/components/home/FeaturedCategories.tsx`**

```tsx
// src/components/home/FeaturedCategories.tsx
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function FeaturedCategories() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Our Product Categories"
            subtitle="From sports facilities to industrial construction — our XLPE foam solutions serve diverse industries across India and beyond."
          />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.slug} delay={i * 0.08}>
              <Link
                href={`/products/${cat.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <h3 className="font-heading text-xl font-bold text-white">{cat.name}</h3>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="flex items-center text-primary text-sm font-semibold gap-1">
                    View Products{' '}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create `src/components/home/WhyUsSection.tsx`**

```tsx
// src/components/home/WhyUsSection.tsx
import { Shield, Truck, Award, Paintbrush } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const reasons = [
  {
    Icon: Award,
    title: 'Quality Certified',
    description:
      'Every batch tested against IS 12544, ISO 844, and ASTM standards. Third-party certification available on request.',
  },
  {
    Icon: Truck,
    title: 'Bulk Supply Ready',
    description:
      'High-capacity production lines ensure on-time delivery for large orders. Pan-India shipping with export capability.',
  },
  {
    Icon: Paintbrush,
    title: 'Custom Laser Branding',
    description:
      'Unique laser-imprint technology allows your logo to be permanently etched directly onto the foam — no adhesives, no peeling.',
  },
  {
    Icon: Shield,
    title: 'Reliable Manufacturing',
    description:
      '15+ years of XLPE foam manufacturing expertise. Consistent quality across every production run.',
  },
];

export function WhyUsSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            title="Why Choose Paramount Foams"
            subtitle="Built on precision, trusted by industry. Here's what sets us apart."
          />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map(({ Icon, title, description }, i) => (
            <ScrollReveal key={title} delay={i * 0.1}>
              <div className="text-center p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create `src/components/home/CustomBrandingBanner.tsx`**

```tsx
// src/components/home/CustomBrandingBanner.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Zap } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function CustomBrandingBanner() {
  return (
    <section className="py-20 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-hero-pattern opacity-30" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-10 lg:p-16">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-accent" />
                  <span className="text-accent text-sm font-semibold uppercase tracking-wide">
                    Custom Branding
                  </span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
                  Your Brand.
                  <br />
                  Our Foam.
                </h2>
                <p className="text-blue-200 text-lg mb-8 leading-relaxed">
                  Using advanced laser-imprint technology, we permanently etch your logo or brand
                  name directly onto our foam products. No adhesives. No fading. Just a lasting
                  impression.
                </p>
                <Link
                  href="/contact#quote"
                  className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-accent-dark transition-all shadow-lg"
                >
                  Request Branded Samples
                </Link>
              </div>
              <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                  alt="Custom laser branding on XLPE foam"
                  fill
                  className="object-cover opacity-80"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Create `src/components/home/CTAStrip.tsx`**

```tsx
// src/components/home/CTAStrip.tsx
import Link from 'next/link';

export function CTAStrip() {
  return (
    <section className="bg-accent py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Place a Bulk Order?
        </h2>
        <p className="text-amber-100 text-lg mb-8">
          Contact our team for wholesale pricing, product specifications, and custom branding
          options.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact#quote"
            className="inline-flex items-center justify-center bg-white text-accent font-semibold px-8 py-4 rounded-xl hover:bg-amber-50 transition-all shadow-lg"
          >
            Get a Quote
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center bg-white/10 text-white border border-white/30 font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Replace `src/app/[locale]/page.tsx` (Home)**

```tsx
// src/app/[locale]/page.tsx
import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsBar } from '@/components/home/StatsBar';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { CustomBrandingBanner } from '@/components/home/CustomBrandingBanner';
import { CTAStrip } from '@/components/home/CTAStrip';

export const metadata: Metadata = {
  title: 'Paramount Foams Pvt Ltd — XLPE Foam Manufacturer India',
  description:
    "India's trusted manufacturer of cross-linked polyethylene (XLPE) foam products for sports, agriculture, insulation, and construction. Bulk supply with custom laser-imprint branding.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <FeaturedCategories />
      <WhyUsSection />
      <CustomBrandingBanner />
      <CTAStrip />
    </>
  );
}
```

- [ ] **Step 8: Verify home page in browser**

```bash
npm run dev
```

Open `http://localhost:3000`. Expected: Full home page renders — hero, stats, categories, why us, branding banner, CTA strip, footer.

- [ ] **Step 9: Commit**

```bash
git add src/components/home/ src/app/\[locale\]/page.tsx
git commit -m "feat: build complete home page — hero, stats, categories, branding banner, CTA"
```

---

## Task 9: Product Components + Catalogue Pages

**Files:**
- Create: `src/components/products/ProductCard.tsx`
- Create: `src/components/products/ProductGrid.tsx`
- Create: `src/components/products/CategoryFilter.tsx`
- Create: `src/components/products/ProductsCatalogue.tsx`
- Create: `src/components/products/SpecTable.tsx`
- Create: `src/app/[locale]/products/page.tsx`
- Create: `src/app/[locale]/products/[category]/page.tsx`
- Create: `src/app/[locale]/products/[category]/[slug]/page.tsx`

- [ ] **Step 1: Create `src/components/products/ProductCard.tsx`**

```tsx
// src/components/products/ProductCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { getCategoryBySlug } from '@/data/categories';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const category = getCategoryBySlug(product.category);

  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className={cn(
        'group block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm',
        'hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
        className
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {category && (
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{category.name}</Badge>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading font-semibold text-slate-900 text-lg mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex items-center text-primary text-sm font-semibold gap-1">
          View Details{' '}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Create `src/components/products/ProductGrid.tsx`**

```tsx
// src/components/products/ProductGrid.tsx
import { Product } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-slate-400">
        <p className="text-lg">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Create `src/components/products/CategoryFilter.tsx`**

```tsx
// src/components/products/CategoryFilter.tsx
'use client';
import { categories } from '@/data/categories';
import { CategorySlug } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: CategorySlug | 'all';
  onChange: (value: CategorySlug | 'all') => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange('all')}
        className={cn(
          'px-4 py-2 rounded-xl text-sm font-medium transition-all',
          selected === 'all'
            ? 'bg-primary text-white shadow-md'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
        )}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            'px-4 py-2 rounded-xl text-sm font-medium transition-all',
            selected === cat.slug
              ? 'bg-primary text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/products/ProductsCatalogue.tsx`**

```tsx
// src/components/products/ProductsCatalogue.tsx
'use client';
import { useState } from 'react';
import { CategoryFilter } from './CategoryFilter';
import { ProductGrid } from './ProductGrid';
import { products } from '@/data/products';
import { CategorySlug } from '@/types';

export function ProductsCatalogue() {
  const [selected, setSelected] = useState<CategorySlug | 'all'>('all');
  const filtered =
    selected === 'all' ? products : products.filter((p) => p.category === selected);

  return (
    <div>
      <CategoryFilter selected={selected} onChange={setSelected} />
      <div className="mt-8">
        <p className="text-slate-400 text-sm mb-6">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          {selected !== 'all' ? ' in this category' : ' total'}
        </p>
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create `src/components/products/SpecTable.tsx`**

```tsx
// src/components/products/SpecTable.tsx
import { ProductSpec } from '@/types';

interface SpecTableProps {
  specs: ProductSpec[];
}

export function SpecTable({ specs }: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-primary text-white">
            <th className="text-left px-5 py-3 font-semibold w-2/5">Property</th>
            <th className="text-left px-5 py-3 font-semibold">Value</th>
          </tr>
        </thead>
        <tbody>
          {specs.map((spec, i) => (
            <tr key={spec.label} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              <td className="px-5 py-3 font-medium text-slate-700">{spec.label}</td>
              <td className="px-5 py-3 text-slate-600">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] **Step 6: Create `src/app/[locale]/products/page.tsx`**

```tsx
// src/app/[locale]/products/page.tsx
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';

export const metadata: Metadata = {
  title: 'Product Catalogue',
  description:
    'Browse the complete Paramount Foams XLPE product catalogue — 17 products across 5 specialist categories.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Product Catalogue"
        subtitle="17 engineered XLPE foam products across 5 specialist categories — wholesale supply with custom laser-imprint branding."
      />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductsCatalogue />
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 7: Create `src/app/[locale]/products/[category]/page.tsx`**

```tsx
// src/app/[locale]/products/[category]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { getCategoryBySlug, categories } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface Props {
  params: { locale: string; category: string };
}

export function generateStaticParams() {
  return categories.flatMap((c) =>
    ['en', 'hi', 'zh-Hans', 'zh-Hant'].map((locale) => ({ locale, category: c.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.category);
  if (!cat) return {};
  return { title: cat.name, description: cat.description };
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const categoryProducts = getProductsByCategory(params.category);

  return (
    <div className="pt-20">
      <div className="relative h-72 overflow-hidden">
        <Image src={category.image} alt={category.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-hero/80" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-blue-300 hover:text-white text-sm mb-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All Products
            </Link>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-2">
              {category.name}
            </h1>
            <p className="text-blue-200 max-w-xl text-sm">{category.description}</p>
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product, i) => (
              <ScrollReveal key={product.slug} delay={i * 0.05}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 8: Create `src/app/[locale]/products/[category]/[slug]/page.tsx`**

```tsx
// src/app/[locale]/products/[category]/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import type { Metadata } from 'next';
import { getProductBySlug, products, getProductsByCategory } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { getApplicationsBySlugs } from '@/data/applications';
import { SpecTable } from '@/components/products/SpecTable';
import { ProductCard } from '@/components/products/ProductCard';
import { Badge } from '@/components/ui/Badge';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface Props {
  params: { locale: string; category: string; slug: string };
}

export function generateStaticParams() {
  return products.flatMap((p) =>
    ['en', 'hi', 'zh-Hans', 'zh-Hant'].map((locale) => ({
      locale,
      category: p.category,
      slug: p.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return { title: product.name, description: product.shortDescription };
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product || product.category !== params.category) notFound();

  const category = getCategoryBySlug(product.category);
  const linkedApplications = getApplicationsBySlugs(product.applicationSlugs);
  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-surface border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-slate-500 flex-wrap">
            <Link
              href="/products"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Products
            </Link>
            <span>/</span>
            <Link
              href={`/products/${product.category}`}
              className="hover:text-primary transition-colors"
            >
              {category?.name}
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <div className="relative h-96 lg:h-[480px] rounded-2xl overflow-hidden bg-slate-100">
              <Image src={product.image} alt={product.name} fill className="object-cover" priority />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              {category && (
                <Badge variant="primary" className="mb-3">
                  {category.name}
                </Badge>
              )}
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                {product.name}
              </h1>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{product.description}</p>

              <div className="mb-8">
                <h3 className="font-heading font-semibold text-slate-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-slate-600 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact#quote"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent-dark transition-all"
                >
                  Request a Quote
                </Link>
                <button className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all cursor-not-allowed opacity-70">
                  <Download className="w-4 h-4" />
                  Catalogue (Coming Soon)
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Specs */}
        <div className="mt-16">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">
              Technical Specifications
            </h2>
            <SpecTable specs={product.specs} />
          </ScrollReveal>
        </div>

        {/* Applications */}
        {linkedApplications.length > 0 && (
          <div className="mt-16">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-4">
                Applications
              </h2>
              <div className="flex flex-wrap gap-3">
                {linkedApplications.map((app) => (
                  <Link
                    key={app.slug}
                    href={`/applications/${app.slug}`}
                    className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary hover:text-white transition-all"
                  >
                    {app.name}
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        )}

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">
                Related Products
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 9: Verify product routes in browser**

Navigate to:
- `http://localhost:3000/products` — catalogue with filter tabs
- `http://localhost:3000/products/sports-fitness` — 7 products listed
- `http://localhost:3000/products/sports-fitness/yoga-mat` — full detail page

Expected: all three pages render correctly, no 404s, breadcrumb works.

- [ ] **Step 10: Commit**

```bash
git add src/components/products/ src/app/\[locale\]/products/
git commit -m "feat: product catalogue, category, and detail pages with spec table"
```

---

## Task 10: Applications Pages

**Files:**
- Create: `src/app/[locale]/applications/page.tsx`
- Create: `src/app/[locale]/applications/[slug]/page.tsx`

- [ ] **Step 1: Create `src/app/[locale]/applications/page.tsx`**

```tsx
// src/app/[locale]/applications/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { applications } from '@/data/applications';

export const metadata: Metadata = {
  title: 'Applications',
  description:
    'XLPE foam applications across sports, construction, agriculture, insulation, automotive, and more.',
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        title="Applications"
        subtitle="Cross-linked polyethylene foam serves demanding applications across industry, sport, and construction."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Industries We Serve"
              subtitle="Select an application area to discover the products best suited for your requirements."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {applications.map((app, i) => (
              <ScrollReveal key={app.slug} delay={i * 0.05}>
                <Link
                  href={`/applications/${app.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={app.image}
                      alt={app.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-slate-900 mb-1 group-hover:text-primary transition-colors">
                      {app.name}
                    </h3>
                    <p className="text-slate-500 text-xs mb-3 line-clamp-2">{app.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        {app.linkedProductSlugs.length} product
                        {app.linkedProductSlugs.length !== 1 ? 's' : ''}
                      </span>
                      <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create `src/app/[locale]/applications/[slug]/page.tsx`**

```tsx
// src/app/[locale]/applications/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import { applications, getApplicationBySlug } from '@/data/applications';
import { getProductsBySlugs } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface Props {
  params: { locale: string; slug: string };
}

export function generateStaticParams() {
  return applications.flatMap((a) =>
    ['en', 'hi', 'zh-Hans', 'zh-Hant'].map((locale) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = getApplicationBySlug(params.slug);
  if (!app) return {};
  return { title: app.name, description: app.description };
}

export default function ApplicationDetailPage({ params }: Props) {
  const app = getApplicationBySlug(params.slug);
  if (!app) notFound();

  const linkedProducts = getProductsBySlugs(app.linkedProductSlugs);

  return (
    <>
      <div className="relative min-h-[40vh] flex items-end overflow-hidden bg-primary-900 pt-20">
        <Image
          src={app.image}
          alt={app.name}
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          <Link
            href="/applications"
            className="inline-flex items-center gap-1 text-blue-300 hover:text-white text-sm mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Applications
          </Link>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            {app.name}
          </h1>
          <p className="text-blue-200 text-xl max-w-2xl leading-relaxed">{app.description}</p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <ScrollReveal>
                <h2 className="font-heading text-xl font-bold text-primary-900 mb-5">Use Cases</h2>
                <ul className="space-y-4">
                  {app.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-3 text-slate-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2">
              <ScrollReveal delay={0.1}>
                <h2 className="font-heading text-xl font-bold text-primary-900 mb-6">
                  Recommended Products
                </h2>
                {linkedProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {linkedProducts.map((p) => (
                      <ProductCard key={p.slug} product={p} />
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500">
                    Products for this application are being updated. Please{' '}
                    <Link href="/contact" className="text-primary hover:underline">
                      contact us
                    </Link>{' '}
                    for recommendations.
                  </p>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Verify in browser**

Navigate to `http://localhost:3000/applications` and `http://localhost:3000/applications/sports`. Expected: grid of applications, detail page shows use cases + product cards.

- [ ] **Step 4: Commit**

```bash
git add src/app/\[locale\]/applications/
git commit -m "feat: applications overview and detail pages with product cross-links"
```

---

## Task 11: Raw Materials Page

**Files:**
- Create: `src/app/[locale]/raw-materials/page.tsx`

- [ ] **Step 1: Create `src/app/[locale]/raw-materials/page.tsx`**

```tsx
// src/app/[locale]/raw-materials/page.tsx
import type { Metadata } from 'next';
import { Layers, Zap, FlaskConical, FlameKindling, Palette } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { rawMaterials, manufacturingProcess } from '@/data/rawMaterials';

export const metadata: Metadata = {
  title: 'Raw Materials',
  description:
    'Learn about the raw materials used in Paramount Foams XLPE foam manufacturing process.',
};

const MaterialIcons = [Layers, Zap, Zap, FlameKindling, Palette];

export default function RawMaterialsPage() {
  return (
    <>
      <PageHero
        title="Raw Materials"
        subtitle="Understanding what goes into every Paramount Foams product — from base resin to finished sheet."
      />

      {/* Raw materials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="What We Use"
              subtitle="Every raw material is selected for consistency, quality, and compatibility with our manufacturing process."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rawMaterials.map((material, i) => {
              const Icon = MaterialIcons[i] || Layers;
              return (
                <ScrollReveal key={material.id} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm h-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-slate-900 text-lg mb-1">
                      {material.name}
                    </h3>
                    <p className="text-primary text-xs font-mono mb-1">{material.chemicalName}</p>
                    <p className="text-accent-dark text-xs font-medium mb-3">{material.role}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{material.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="The Manufacturing Process"
              subtitle="How raw materials become finished XLPE foam products — five controlled stages."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {manufacturingProcess.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.08}>
                <div className="relative bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center h-full">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-heading font-bold text-lg mx-auto mb-3">
                    {step.step}
                  </div>
                  <h3 className="font-heading font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.description}</p>
                  {i < manufacturingProcess.length - 1 && (
                    <span className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 text-slate-300 text-xl z-10">
                      →
                    </span>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/\[locale\]/raw-materials/
git commit -m "feat: raw materials page with material cards and manufacturing process steps"
```

---

## Task 12: Quality & Testing Page

**Files:**
- Create: `src/app/[locale]/quality/page.tsx`

- [ ] **Step 1: Create `src/app/[locale]/quality/page.tsx`**

```tsx
// src/app/[locale]/quality/page.tsx
import Link from 'next/link';
import { FlaskConical, ClipboardCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { qualityStandards, testingProcess } from '@/data/quality';

export const metadata: Metadata = {
  title: 'Quality & Testing',
  description:
    'Quality assurance at Paramount Foams — standards, certifications, and testing procedures for XLPE foam products.',
};

export default function QualityPage() {
  return (
    <>
      <PageHero
        title="Quality & Testing"
        subtitle="Every Paramount Foams product is manufactured and tested to meet the highest industry standards."
      />

      {/* Intro */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary-900 mb-6">
                  Quality Is Not an Afterthought
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  At Paramount Foams, quality control begins with raw material inspection and
                  continues through every stage of production. We test not because we have to — we
                  test because our customers depend on consistent, accurate product specifications.
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Our in-house QC laboratory performs density, thickness, compressive strength,
                  tensile strength, and water absorption tests on every production batch. For
                  certifications requiring third-party validation, we partner with NABL-accredited
                  testing laboratories.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Test reports and certificates of conformance are available on request for all
                  products.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'In-House Tests', value: '5+', sub: 'per production batch' },
                  { label: 'Standards Referenced', value: '8+', sub: 'IS, ISO, ASTM, UL' },
                  { label: '3rd-Party Partners', value: 'NABL', sub: 'accredited labs' },
                  { label: 'Quality Gate', value: '100%', sub: 'batches tested' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-surface rounded-2xl p-5 text-center border border-slate-100"
                  >
                    <p className="font-heading text-3xl font-bold text-primary mb-1">{stat.value}</p>
                    <p className="font-semibold text-slate-900 text-sm">{stat.label}</p>
                    <p className="text-slate-400 text-xs">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testing process */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title="Our Testing Process" />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingProcess.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm h-full">
                  <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-heading font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-heading font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Standards & Certifications"
              subtitle="A reference of the quality standards applicable to our products."
            />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {qualityStandards.map((std, i) => (
              <ScrollReveal key={std.code} delay={i * 0.05}>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex gap-4">
                  <div className="shrink-0 mt-0.5">
                    {std.type === 'in-house' ? (
                      <FlaskConical className="w-5 h-5 text-primary" />
                    ) : (
                      <ClipboardCheck className="w-5 h-5 text-accent-dark" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <h3 className="font-heading font-bold text-slate-900 text-sm">{std.code}</h3>
                      <Badge variant={std.type === 'in-house' ? 'primary' : 'accent'}>
                        {std.type === 'in-house' ? 'In-House' : 'Third-Party'}
                      </Badge>
                    </div>
                    <p className="text-primary text-xs font-medium mb-2">{std.name}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{std.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-bold text-primary-900 mb-4">
              Request Test Reports
            </h2>
            <p className="text-slate-600 mb-6">
              Test reports and certificates of conformance are available on request. Contact us with
              your product requirements and we will provide the relevant documentation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-md"
            >
              Contact Us for Reports
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/\[locale\]/quality/
git commit -m "feat: quality and testing page with standards grid and process steps"
```

---

## Task 13: About, Downloads, and 404 Pages

**Files:**
- Create: `src/app/[locale]/about/page.tsx`
- Create: `src/app/[locale]/downloads/page.tsx`
- Create: `src/app/[locale]/not-found.tsx`

- [ ] **Step 1: Create `src/app/[locale]/about/page.tsx`**

```tsx
// src/app/[locale]/about/page.tsx
import Image from 'next/image';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { StatsBar } from '@/components/home/StatsBar';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Paramount Foams Pvt Ltd — our story, manufacturing capabilities, and commitment to quality XLPE foam products.',
};

const milestones = [
  {
    year: '2008',
    title: 'Founded',
    description:
      'Paramount Foams Pvt Ltd established with a focus on quality XLPE foam manufacturing.',
  },
  {
    year: '2012',
    title: 'Production Scale-Up',
    description:
      'Expanded production capacity to meet growing demand from sports and construction sectors.',
  },
  {
    year: '2016',
    title: 'BIS Certification',
    description: 'Achieved IS 12544 certification, affirming our commitment to quality standards.',
  },
  {
    year: '2020',
    title: 'Laser Branding Innovation',
    description:
      'Introduced laser-imprint branding technology, enabling OEM customers to add custom branding to foam products.',
  },
  {
    year: '2024',
    title: 'Export Markets',
    description: 'Expanded into international markets with XLPE foam exports to 8+ countries.',
  },
];

const values = [
  {
    title: 'Quality Without Compromise',
    description:
      'Every batch tested. Every standard met. We do not ship product that does not pass our quality gates.',
  },
  {
    title: 'Customer Partnership',
    description:
      'We see our customers as long-term partners. Your requirements drive our product development.',
  },
  {
    title: 'Made in India',
    description:
      'Proudly manufactured in India with domestically sourced raw materials where possible.',
  },
  {
    title: 'Innovation',
    description:
      'From laser-imprint branding to new foam formulations — we invest continuously in improving our capabilities.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Paramount Foams"
        subtitle="Two decades of manufacturing excellence in cross-linked polyethylene foam."
      />

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary-900 mb-6">
                  Our Story
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Paramount Foams Pvt Ltd was founded with a clear mission: to manufacture
                  high-performance cross-linked polyethylene (XLPE) foam products that meet the
                  rigorous demands of modern industry. From our first production line, we committed
                  to quality over quantity — a principle that continues to define every batch we
                  produce.
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Over the years, we have grown from a domestic supplier to an enterprise serving
                  customers across India and internationally. Today, our product catalogue spans
                  five specialist categories: sports and fitness, agriculture, kids and education,
                  insulation and thermal, and construction and waterproofing.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our most recent innovation — laser-imprint branding — allows OEM customers to
                  have their logo permanently etched onto our foam products, opening new
                  possibilities for branded wellness, sports, and packaging applications.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80"
                  alt="Paramount Foams manufacturing facility"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <StatsBar />

      {/* Values */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title="Our Values" subtitle="The principles that guide everything we do." />
          </ScrollReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm h-full">
                  <h3 className="font-heading font-semibold text-primary-900 text-lg mb-3">
                    {v.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title="Our Journey" />
          </ScrollReveal>
          <div className="mt-12 relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200" />
            {milestones.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 0.1}>
                <div className="relative flex gap-8 mb-10">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0 shadow-md z-10">
                    {m.year}
                  </div>
                  <div className="pt-3">
                    <h3 className="font-heading font-semibold text-slate-900 text-lg mb-1">
                      {m.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{m.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Create `src/app/[locale]/downloads/page.tsx`**

```tsx
// src/app/[locale]/downloads/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Download, FileText } from 'lucide-react';
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { categories } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download product catalogues and technical datasheets for Paramount Foams XLPE products.',
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        title="Downloads"
        subtitle="Product catalogues and technical datasheets. PDFs are being finalised and will be available shortly."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Company brochure */}
          <ScrollReveal>
            <div className="bg-gradient-to-br from-primary-900 to-primary-700 rounded-2xl p-8 mb-12 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-heading text-xl font-bold text-white mb-1">
                  Paramount Foams — Company Brochure
                </h3>
                <p className="text-blue-200 text-sm">
                  Overview of our products, capabilities, and manufacturing process.
                </p>
              </div>
              <button
                disabled
                className="inline-flex items-center gap-2 bg-white/20 text-white px-6 py-3 rounded-xl font-semibold text-sm cursor-not-allowed opacity-70"
              >
                <Download className="w-4 h-4" /> Coming Soon
              </button>
            </div>
          </ScrollReveal>

          {/* Products by category */}
          {categories.map((cat, ci) => {
            const catProducts = getProductsByCategory(cat.slug);
            return (
              <ScrollReveal key={cat.slug} delay={ci * 0.05}>
                <div className="mb-10">
                  <h2 className="font-heading text-lg font-bold text-primary-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-5 bg-primary rounded-full" />
                    {cat.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catProducts.map((product) => (
                      <div
                        key={product.slug}
                        className="flex items-center gap-4 bg-white rounded-xl border border-slate-100 p-4 shadow-sm"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 relative">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-900 text-sm truncate">
                            {product.name}
                          </p>
                          <p className="text-slate-400 text-xs mt-0.5">Technical Datasheet</p>
                        </div>
                        <button
                          disabled
                          title="PDF coming soon"
                          className="w-9 h-9 flex items-center justify-center bg-slate-100 rounded-lg text-slate-400 cursor-not-allowed shrink-0"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}

          <ScrollReveal>
            <div className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-100 mt-4">
              <p className="text-slate-600 text-sm">
                PDF catalogues are currently being finalised. To request specifications in the
                meantime, please{' '}
                <Link href="/contact" className="text-primary font-medium hover:underline">
                  contact us
                </Link>
                .
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Create `src/app/[locale]/not-found.tsx`**

```tsx
// src/app/[locale]/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface pt-20">
      <div className="text-center px-4">
        <h1 className="font-heading text-8xl font-bold text-primary/20 mb-4 select-none">404</h1>
        <h2 className="font-heading text-2xl font-bold text-primary-900 mb-3">Page Not Found</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-all"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary/5 transition-all"
          >
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/\[locale\]/about/ src/app/\[locale\]/downloads/ src/app/\[locale\]/not-found.tsx
git commit -m "feat: about us, downloads, and 404 pages"
```

---

## Task 14: Contact Page + API Routes

**Files:**
- Create: `src/components/contact/ContactForm.tsx`
- Create: `src/components/contact/QuoteForm.tsx`
- Create: `src/components/contact/ContactInfo.tsx`
- Create: `src/app/[locale]/contact/page.tsx`
- Create: `src/app/api/contact/route.ts`
- Create: `src/app/api/quote/route.ts`

- [ ] **Step 1: Create `src/components/contact/ContactInfo.tsx`**

```tsx
// src/components/contact/ContactInfo.tsx
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-1">Address</p>
          <p className="text-slate-500 text-sm leading-relaxed">
            Placeholder Address
            <br />
            Industrial Area, India
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
          <Phone className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-1">Phone</p>
          <a href="tel:+91XXXXXXXXXX" className="text-primary text-sm hover:underline">
            +91 XXXX XXX XXX
          </a>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-1">WhatsApp</p>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="text-green-600 text-sm hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
          <Mail className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-1">Email</p>
          <a
            href="mailto:info@paramountfoams.com"
            className="text-primary text-sm hover:underline"
          >
            info@paramountfoams.com
          </a>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-slate-900 mb-1">Business Hours</p>
          <p className="text-slate-500 text-sm">Mon – Sat: 9:00 AM – 6:00 PM IST</p>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="h-48 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 mt-2">
        <div className="text-center text-slate-400">
          <MapPin className="w-8 h-8 mx-auto mb-2" />
          <p className="text-sm">Map embed — coming soon</p>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/contact/ContactForm.tsx`**

```tsx
// src/components/contact/ContactForm.tsx
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  company: z.string().min(1, 'Company is required'),
  email: z.string().email('Valid email address required'),
  phone: z.string().min(10, 'Valid phone number required'),
  message: z.string().min(10, 'Message is too short (min 10 characters)'),
});

type FormValues = z.infer<typeof schema>;

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-900 placeholder:text-slate-400';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
          <input {...register('name')} className={inputClass} placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Company *</label>
          <input {...register('company')} className={inputClass} placeholder="Your company" />
          {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
          <input
            type="email"
            {...register('email')}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone *</label>
          <input
            type="tel"
            {...register('phone')}
            className={inputClass}
            placeholder="+91 XXXXX XXXXX"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
        <textarea
          {...register('message')}
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Tell us about your requirements..."
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      {status === 'success' && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-sm">
          Thank you! Your message has been sent. We&apos;ll get back to you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          Something went wrong. Please try again or contact us directly via WhatsApp.
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
```

- [ ] **Step 3: Create `src/components/contact/QuoteForm.tsx`**

```tsx
// src/components/contact/QuoteForm.tsx
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { products } from '@/data/products';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  company: z.string().min(1, 'Company is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Valid phone required'),
  product: z.string().min(1, 'Please select a product'),
  quantity: z.string().min(1, 'Quantity is required'),
  dimensions: z.string().optional(),
  branding: z.boolean(),
  brandingNotes: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-900 placeholder:text-slate-400';

export function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { branding: false },
  });

  const brandingChecked = watch('branding');

  const onSubmit = async (data: FormValues) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" id="quote">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
          <input {...register('name')} className={inputClass} placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Company *</label>
          <input {...register('company')} className={inputClass} placeholder="Your company" />
          {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
          <input
            type="email"
            {...register('email')}
            className={inputClass}
            placeholder="you@company.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone *</label>
          <input
            type="tel"
            {...register('phone')}
            className={inputClass}
            placeholder="+91 XXXXX XXXXX"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Product *</label>
          <select {...register('product')} className={`${inputClass} bg-white`}>
            <option value="">Select a product...</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Quantity (approx.) *
          </label>
          <input
            {...register('quantity')}
            className={inputClass}
            placeholder="e.g. 500 units / 200 sqm"
          />
          {errors.quantity && (
            <p className="text-red-500 text-xs mt-1">{errors.quantity.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Custom Dimensions (optional)
        </label>
        <input
          {...register('dimensions')}
          className={inputClass}
          placeholder="e.g. 1000 × 2000 × 10 mm"
        />
      </div>

      {/* Branding toggle */}
      <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register('branding')}
            className="mt-0.5 rounded border-slate-300 text-primary focus:ring-primary"
          />
          <div>
            <p className="font-semibold text-slate-900 text-sm">
              I&apos;m interested in custom laser-imprint branding
            </p>
            <p className="text-slate-500 text-xs mt-0.5">
              We can imprint your logo or brand name directly onto the foam using laser technology.
            </p>
          </div>
        </label>
        {brandingChecked && (
          <div className="mt-3">
            <textarea
              {...register('brandingNotes')}
              rows={3}
              className={`${inputClass} text-sm resize-none mt-1`}
              placeholder="Describe your branding requirements — logo placement, size, design notes..."
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Additional Notes (optional)
        </label>
        <textarea
          {...register('message')}
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="Any other requirements or questions..."
        />
      </div>

      {status === 'success' && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-sm">
          Quote request received! Our team will prepare a quote and get back to you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          Something went wrong. Please try again or contact us directly via WhatsApp.
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending Request...' : 'Submit Quote Request'}
      </Button>
    </form>
  );
}
```

- [ ] **Step 4: Create `src/app/[locale]/contact/page.tsx`**

```tsx
// src/app/[locale]/contact/page.tsx
import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ContactForm } from '@/components/contact/ContactForm';
import { QuoteForm } from '@/components/contact/QuoteForm';
import { ContactInfo } from '@/components/contact/ContactInfo';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Paramount Foams for bulk orders, product enquiries, and custom branding requests.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Reach out for bulk orders, product enquiries, or custom branding requests."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <ScrollReveal>
                <h2 className="font-heading text-2xl font-bold text-primary-900 mb-6">
                  Get in Touch
                </h2>
                <ContactInfo />
              </ScrollReveal>
            </div>

            <div className="lg:col-span-2 space-y-16">
              <ScrollReveal delay={0.1}>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-primary-900 mb-2">
                    Send a Message
                  </h2>
                  <p className="text-slate-500 mb-6">
                    General enquiries, product questions, or just want to get in touch.
                  </p>
                  <ContactForm />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="pt-10 border-t border-slate-100">
                  <h2 className="font-heading text-2xl font-bold text-primary-900 mb-2">
                    Request a Quote
                  </h2>
                  <p className="text-slate-500 mb-6">
                    Need pricing for a specific product or custom order? Fill in the form below.
                  </p>
                  <QuoteForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 5: Create `src/app/api/contact/route.ts`**

```typescript
// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendContactEmail } from '@/lib/email';
import { sendWhatsAppNotification } from '@/lib/whatsapp';

const ContactSchema = z.object({
  name: z.string().min(2),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = ContactSchema.parse(body);

    const notification = `📨 New Contact Inquiry\nFrom: ${data.name} (${data.company})\nEmail: ${data.email}\nPhone: ${data.phone}\nMessage: ${data.message.slice(0, 200)}`;

    await Promise.all([sendContactEmail(data), sendWhatsAppNotification(notification)]);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 });
    }
    console.error('[/api/contact] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 6: Create `src/app/api/quote/route.ts`**

```typescript
// src/app/api/quote/route.ts
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendContactEmail } from '@/lib/email';
import { sendWhatsAppNotification } from '@/lib/whatsapp';

const QuoteSchema = z.object({
  name: z.string().min(2),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  product: z.string().min(1),
  quantity: z.string().min(1),
  dimensions: z.string().optional(),
  branding: z.boolean(),
  brandingNotes: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = QuoteSchema.parse(body);

    const emailPayload = {
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone,
      message: [
        `QUOTE REQUEST`,
        `Product: ${data.product}`,
        `Quantity: ${data.quantity}`,
        data.dimensions ? `Dimensions: ${data.dimensions}` : null,
        `Custom Branding: ${data.branding ? 'Yes' : 'No'}`,
        data.brandingNotes ? `Branding Notes: ${data.brandingNotes}` : null,
        data.message ? `Additional Notes: ${data.message}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    };

    const whatsappMsg = `🧾 New Quote Request\nFrom: ${data.name} (${data.company})\nProduct: ${data.product}\nQty: ${data.quantity}\nBranding: ${data.branding ? 'Yes' : 'No'}\nPhone: ${data.phone}`;

    await Promise.all([sendContactEmail(emailPayload), sendWhatsAppNotification(whatsappMsg)]);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.errors }, { status: 400 });
    }
    console.error('[/api/quote] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send quote request. Please try again.' },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 7: Test forms in browser**

Navigate to `http://localhost:3000/contact`. Fill in contact form and submit. Expected: `[EMAIL — dev]` and `[WHATSAPP — dev]` logs appear in the Next.js terminal. No network errors.

- [ ] **Step 8: Commit**

```bash
git add src/components/contact/ src/app/\[locale\]/contact/ src/app/api/
git commit -m "feat: contact page with message form, quote form, and API routes"
```

---

## Task 15: SEO Metadata, Final Polish + Build Check

**Files:**
- Verify all pages have `generateMetadata`
- Responsive check on all key pages
- Production build check

- [ ] **Step 1: Verify all pages have metadata**

Check that every `page.tsx` under `src/app/[locale]/` exports either `metadata` or `generateMetadata`. The following pages were created with metadata in previous tasks:
- `/` ✓ (Task 8, Step 7)
- `/about` ✓ (Task 13, Step 1)
- `/products` ✓ (Task 9, Step 6)
- `/products/[category]` ✓ (Task 9, Step 7)
- `/products/[category]/[slug]` ✓ (Task 9, Step 8)
- `/applications` ✓ (Task 10, Step 1)
- `/applications/[slug]` ✓ (Task 10, Step 2)
- `/raw-materials` ✓ (Task 11, Step 1)
- `/quality` ✓ (Task 12, Step 1)
- `/downloads` ✓ (Task 13, Step 2)
- `/contact` ✓ (Task 14, Step 4)

- [ ] **Step 2: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: Zero errors. Fix any type errors before proceeding.

- [ ] **Step 3: Run lint**

```bash
npm run lint
```

Expected: Zero errors (warnings are acceptable).

- [ ] **Step 4: Run production build**

```bash
npm run build
```

Expected: Build succeeds with no errors. All static params generated for products, categories, applications.

- [ ] **Step 5: Responsive QA checklist**

Start `npm run dev` and check each breakpoint (375px mobile, 768px tablet, 1280px desktop):

- [ ] Navbar: hamburger at mobile, desktop nav at lg+, products dropdown hover works
- [ ] Home hero: text readable on mobile, CTAs stack vertically
- [ ] Stats bar: 2×2 grid on mobile, 4 columns on lg
- [ ] FeaturedCategories: 1 col → 2 col → 3 col
- [ ] Products grid: 1 → 2 → 3 → 4 columns
- [ ] Product detail: image + content stack on mobile, side-by-side on lg
- [ ] Contact page: contact info and forms stack on mobile, 3-col layout on lg
- [ ] Footer: 1 col on mobile, 4 col on lg

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "feat: complete website — 14 pages, 17 products, full responsive, contact/quote API"
```

---

## Verification

After all tasks are complete, verify the following end-to-end:

```bash
npm run dev
```

1. **Home** `http://localhost:3000` — renders hero, stats, categories, branding banner, footer
2. **Products** `http://localhost:3000/products` — filter tabs work, all 17 products visible
3. **Category** `http://localhost:3000/products/sports-fitness` — 7 products, category hero
4. **Product detail** `http://localhost:3000/products/sports-fitness/yoga-mat` — full page, spec table, applications links
5. **Applications** `http://localhost:3000/applications` — 8 application cards
6. **Application detail** `http://localhost:3000/applications/sports` — use cases + 5 linked products
7. **Raw Materials** `http://localhost:3000/raw-materials` — 5 material cards + 5-step process
8. **Quality** `http://localhost:3000/quality` — 8 standard cards (in-house vs third-party)
9. **Downloads** `http://localhost:3000/downloads` — all products listed (disabled buttons)
10. **Contact** `http://localhost:3000/contact` — both forms visible; submit contact form → check terminal for `[EMAIL — dev]` log
11. **404** Navigate to `http://localhost:3000/nonexistent` — custom 404 page
12. **Mobile** Resize to 375px — all pages usable, no overflow

```bash
npm run build   # must succeed with zero errors
npm run lint    # must have zero errors
```

---

## Environment Variables to Fill Before Production

```env
SMTP_HOST=<your SMTP server>
SMTP_PORT=587
SMTP_USER=<your email>
SMTP_PASS=<your password>
CONTACT_EMAIL=<where inquiries go>
WHATSAPP_NUMBER=+91<your number>
NEXT_PUBLIC_SITE_URL=https://paramountfoams.com
```

---

## Future Architecture Notes (do not implement now)

- **Analytics dashboard:** add `src/app/dashboard/` protected by NextAuth.js; Prisma + PostgreSQL for event storage
- **Multilingual activation:** populate `messages/hi.json`, `messages/zh-Hans.json`, `messages/zh-Hant.json` — routing already wired via `[locale]` + next-intl middleware
- **CMS migration:** replace `src/data/*.ts` with Sanity/Contentful API calls — component prop interfaces remain unchanged
- **PDF uploads:** store catalogues in `/public/catalogues/` or S3; update `cataloguePdf` field in `products.ts` and enable the download button in product detail and downloads pages
- **Loading animation:** implement yoga mat unrolling as custom nprogress-style bar using Framer Motion path animation
- **WhatsApp integration:** replace `src/lib/whatsapp.ts` stub with Twilio Programmable Messaging API
