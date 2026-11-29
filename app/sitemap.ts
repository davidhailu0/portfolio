import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { projects } from '@/content/projects';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    entries.push({
      url: `${siteUrl}/${locale}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          en: `${siteUrl}/en`,
          am: `${siteUrl}/am`,
        },
      },
    });

    for (const project of projects) {
      entries.push({
        url: `${siteUrl}/${locale}/projects/${project.slug}`,
        lastModified,
        changeFrequency: 'yearly',
        priority: 0.7,
        alternates: {
          languages: {
            en: `${siteUrl}/en/projects/${project.slug}`,
            am: `${siteUrl}/am/projects/${project.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
