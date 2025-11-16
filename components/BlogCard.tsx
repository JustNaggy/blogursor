'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { BlogPost } from '@/lib/posts';

interface BlogCardProps {
  post: BlogPost;
  locale: string;
}

export default function BlogCard({ post, locale }: BlogCardProps) {
  const t = useTranslations('home');

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.categories.map((category) => (
            <span
              key={category}
              className="px-2 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded"
            >
              {category}
            </span>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          <Link
            href={`/${locale}/blog/${post.slug}`}
            className="hover:text-blue-600 transition-colors"
          >
            {post.title}
          </Link>
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-3">{post.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-gray-600 bg-gray-100 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
          <time className="text-sm text-gray-500">
            {new Date(post.date).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
        <Link
          href={`/${locale}/blog/${post.slug}`}
          className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
        >
          {t('readMore')} →
        </Link>
      </div>
    </article>
  );
}

