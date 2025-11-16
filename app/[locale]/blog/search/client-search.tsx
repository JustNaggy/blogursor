'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Fuse from 'fuse.js';
import { BlogPost } from '@/lib/posts';
import BlogCard from '@/components/BlogCard';
import SearchBar from '@/components/SearchBar';

interface ClientSearchProps {
  posts: BlogPost[];
  locale: string;
}

export default function ClientSearch({ posts, locale }: ClientSearchProps) {
  const t = useTranslations('blog');
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(posts);

  useEffect(() => {
    if (!query.trim()) {
      setFilteredPosts(posts);
      return;
    }

    const fuse = new Fuse(posts, {
      keys: ['title', 'description', 'content', 'tags', 'categories'],
      threshold: 0.3,
    });

    const results = fuse.search(query);
    setFilteredPosts(results.map((result) => result.item));
  }, [query, posts]);

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      router.push(`/${locale}/blog/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push(`/${locale}/blog`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t('search')}: {query || t('allPosts')}
        </h1>
        <div className="mb-4">
          <SearchBar onSearch={handleSearch} />
        </div>
        <p className="text-lg text-gray-600">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
        </p>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="text-gray-600">{t('noPosts')}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}

