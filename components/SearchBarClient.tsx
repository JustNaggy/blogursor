'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import SearchBar from './SearchBar';

export default function SearchBarClient() {
  const t = useTranslations('blog');
  const router = useRouter();
  const locale = useLocale();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/${locale}/blog/search?q=${encodeURIComponent(query)}`);
    } else {
      router.push(`/${locale}/blog`);
    }
  };

  return <SearchBar onSearch={handleSearch} />;
}

