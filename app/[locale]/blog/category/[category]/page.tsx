import { notFound } from 'next/navigation';
import { useTranslations, getTranslations } from 'next-intl';
import { generateMetadata } from '@/lib/seo';
import { getPostsByCategory, getAllCategories } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import CategoryFilter from '@/components/CategoryFilter';

export async function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  const categories = await getAllCategories(locale);
  return categories.map((category) => ({
    category: category,
  }));
}

export async function generateMetadata({
  params: { locale, category },
}: {
  params: { locale: string; category: string };
}) {
  return generateMetadata({
    title: `Posts in "${category}" - Lawyer Blog`,
    description: `Blog posts in category ${category}`,
    locale,
    url: `/${locale}/blog/category/${category}`,
  });
}

export default async function CategoryPage({
  params: { locale, category },
}: {
  params: { locale: string; category: string };
}) {
  const t = await getTranslations();
  const posts = await getPostsByCategory(category, locale);
  const allCategories = await getAllCategories(locale);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t('blog.filterByCategory')}: {category}
        </h1>
        <p className="text-lg text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <CategoryFilter categories={allCategories} locale={locale} activeCategory={category} />
        </aside>

        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

