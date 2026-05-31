import type { MetadataRoute } from 'next';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { applications } from '@/data/applications';
import { SITE_URL } from '@/lib/site';

// Required for `output: 'export'` so this file is emitted as a static sitemap.xml.
export const dynamic = 'force-static';

// Trailing slashes match `trailingSlash: true` (pages are served as
// `route/index.html`), so the sitemap lists the canonical served URLs.
const url = (path: string) => (path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: 'solutions', priority: 0.9 },
    { path: 'applications', priority: 0.8 },
    { path: 'about', priority: 0.7 },
    { path: 'quality', priority: 0.7 },
    { path: 'downloads', priority: 0.6 },
    { path: 'contact', priority: 0.6 },
  ];

  const staticEntries = staticPages.map(({ path, priority }) => ({
    url: url(path),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority,
  }));

  const categoryEntries = categories.map((cat) => ({
    url: url(`solutions/${cat.slug}`),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const productEntries = products.map((p) => ({
    url: url(`solutions/${p.category}/${p.slug}`),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const applicationEntries = applications.map((a) => ({
    url: url(`applications/${a.slug}`),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...applicationEntries];
}
