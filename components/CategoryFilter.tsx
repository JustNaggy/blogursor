import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface CategoryFilterProps {
  categories: string[];
  locale: string;
  activeCategory?: string;
}

export default function CategoryFilter({ categories, locale, activeCategory }: CategoryFilterProps) {
  const t = useTranslations('blog');

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">{t('categories')}</h3>
      <div className="flex flex-col gap-2">
        <Link
          href={`/${locale}/blog`}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            !activeCategory
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {t('allCategories')}
        </Link>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/${locale}/blog/category/${category}`}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </Link>
        ))}
      </div>
    </div>
  );
}

