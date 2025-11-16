import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { generateMetadata } from '@/lib/seo';
import { getAllPosts } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return generateMetadata({
    title: t('home.title'),
    description: t('home.subtitle'),
    locale,
  });
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations();
  const posts = await getAllPosts(locale);
  const recentPosts = posts.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('home.title')}</h1>
        <p className="text-xl text-gray-600">{t('home.subtitle')}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t('home.recentPosts')}</h2>
        {recentPosts.length === 0 ? (
          <p className="text-gray-600">{t('blog.noPosts')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
        )}
      </div>

      {posts.length > 6 && (
        <div className="text-center">
          <Link
            href={`/${locale}/blog`}
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {t('blog.allPosts')} →
          </Link>
        </div>
      )}
    </div>
  );
}

