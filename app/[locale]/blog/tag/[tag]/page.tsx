import { notFound } from 'next/navigation';
import { useTranslations, getTranslations } from 'next-intl';
import { generateMetadata } from '@/lib/seo';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import TagList from '@/components/TagList';

export async function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  const tags = await getAllTags(locale);
  return tags.map((tag) => ({
    tag: tag,
  }));
}

export async function generateMetadata({
  params: { locale, tag },
}: {
  params: { locale: string; tag: string };
}) {
  return generateMetadata({
    title: `Posts tagged "${tag}" - Lawyer Blog`,
    description: `Blog posts tagged with ${tag}`,
    locale,
    url: `/${locale}/blog/tag/${tag}`,
  });
}

export default async function TagPage({
  params: { locale, tag },
}: {
  params: { locale: string; tag: string };
}) {
  const t = await getTranslations();
  const posts = await getPostsByTag(tag, locale);
  const allTags = await getAllTags(locale);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t('blog.filterByTag')}: #{tag}
        </h1>
        <p className="text-lg text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <TagList tags={allTags} locale={locale} activeTag={tag} />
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

