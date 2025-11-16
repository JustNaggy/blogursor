import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { locales } from '@/i18n';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const baseUrls: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1,
  }));

  const blogUrls: MetadataRoute.Sitemap = [];
  const cvUrls: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteUrl}/${locale}/cv`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const contactUrls: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteUrl}/${locale}/contact`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  for (const locale of locales) {
    const posts = await getAllPosts(locale);
    for (const post of posts) {
      blogUrls.push({
        url: `${siteUrl}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    }
  }

  return [...baseUrls, ...blogUrls, ...cvUrls, ...contactUrls];
}

