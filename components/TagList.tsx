import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface TagListProps {
  tags: string[];
  locale: string;
  activeTag?: string;
}

export default function TagList({ tags, locale, activeTag }: TagListProps) {
  const t = useTranslations('blog');

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">{t('tags')}</h3>
      <div className="flex flex-wrap gap-2">
        <Link
          href={`/${locale}/blog`}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            !activeTag
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {t('allTags')}
        </Link>
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/${locale}/blog/tag/${tag}`}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              activeTag === tag
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            #{tag}
          </Link>
        ))}
      </div>
    </div>
  );
}

