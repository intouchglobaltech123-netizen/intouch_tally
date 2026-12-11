import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/**
 * lastModified must reflect real content changes, not the build time:
 * search engines stop trusting lastmod that changes on every deploy.
 * Update the date for a page when its content actually changes.
 */
const PAGES: { path: string; lastModified: string; changeFrequency: 'monthly' | 'yearly'; priority: number }[] = [
  { path: '', lastModified: '2026-12-10', changeFrequency: 'monthly', priority: 1 },
  { path: '/privacy', lastModified: '2026-12-10', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/terms', lastModified: '2026-12-10', changeFrequency: 'yearly', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE.url}${p.path}`,
    lastModified: new Date(p.lastModified),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
