import { Metadata } from 'next';
import { BlogPost } from './posts';

export interface SEOConfig {
  title: string;
  description: string;
  locale?: string;
  url?: string;
  image?: string;
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    locale = 'en',
    url,
    image,
    type = 'website',
    publishedTime,
    modifiedTime,
    tags = [],
  } = config;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const ogImage = image || `${siteUrl}/og-image.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: fullUrl,
      languages: {
        'en': `${siteUrl}/en${url?.replace(/^\/(en|tr)/, '') || ''}`,
        'tr': `${siteUrl}/tr${url?.replace(/^\/(en|tr)/, '') || ''}`,
      },
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: 'Lawyer Blog',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      type: type as 'article' | 'website',
      publishedTime,
      modifiedTime,
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    keywords: tags.length > 0 ? tags.join(', ') : undefined,
  };
}

export function generateStructuredData(post: BlogPost, locale: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const url = `${siteUrl}/${locale}/blog/${post.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${siteUrl}/og-image.jpg`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: 'Lawyer',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Lawyer Blog',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    keywords: post.tags.join(', '),
    articleSection: post.categories.join(', '),
  };
}

export function generatePersonStructuredData(locale: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Lawyer',
    jobTitle: 'Lawyer',
    url: `${siteUrl}/${locale}/cv`,
    sameAs: [],
  };
}

