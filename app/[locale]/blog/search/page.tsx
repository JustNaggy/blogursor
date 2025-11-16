import { getAllPosts } from '@/lib/posts';
import ClientSearch from './client-search';

export default async function SearchPage({ params: { locale } }: { params: { locale: string } }) {
  const posts = await getAllPosts(locale);

  return <ClientSearch posts={posts} locale={locale} />;
}

