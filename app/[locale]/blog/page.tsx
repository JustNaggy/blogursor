import { useTranslations, getTranslations } from 'next-intl';
import { generateMetadata } from '@/lib/seo';
import { getAllPosts, getAllCategories, getAllTags } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import CategoryFilter from '@/components/CategoryFilter';
import TagList from '@/components/TagList';
import SearchBarClient from '@/components/SearchBarClient';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });
  return generateMetadata({
    title: `${t('blog.title')} - Lawyer Blog`,
    description: t('blog.allPosts'),
    locale,
    url: `/${locale}/blog`,
  });
}

export default async function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations();
  const posts = await getAllPosts(locale);
  const categories = await getAllCategories(locale);
  const tags = await getAllTags(locale);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('blog.title')}</h1>
        <p className="text-lg text-gray-600">{t('blog.allPosts')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-8">
            <div className="mb-6">
              <SearchBarClient />
            </div>
            <CategoryFilter categories={categories} locale={locale} />
            <TagList tags={tags} locale={locale} />
          </div>
        </aside>

        <div className="lg:col-span-3">
          {posts.length === 0 ? (
            <p className="text-gray-600">{t('blog.noPosts')}</p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

