import { notFound } from 'next/navigation';
import { useTranslations, getTranslations } from 'next-intl';
import { generateMetadata, generateStructuredData } from '@/lib/seo';
import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import TagList from '@/components/TagList';

export async function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  const posts = await getAllPosts(locale);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const post = await getPostBySlug(slug, locale);
  if (!post) {
    return {};
  }

  return generateMetadata({
    title: `${post.title} - Lawyer Blog`,
    description: post.description,
    locale,
    url: `/${locale}/blog/${slug}`,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.date,
    tags: post.tags,
  });
}

export default async function BlogPostPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const t = await getTranslations();
  const post = await getPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post, locale);

  const structuredData = generateStructuredData(post, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((category) => (
              <span
                key={category}
                className="px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-50 rounded"
              >
                {category}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
          <p className="text-xl text-gray-600 mb-4">{post.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <time>
              {t('blog.publishedOn')}:{' '}
              {new Date(post.date).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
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
          </div>
        </header>

        <div
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.contentHtml || '' }}
        />

        {relatedPosts.length > 0 && (
          <section className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">{t('blog.relatedPosts')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

