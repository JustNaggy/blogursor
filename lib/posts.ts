import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  locale: string;
  tags: string[];
  categories: string[];
  content: string;
  contentHtml?: string;
}

export function getPostSlugs(locale: string): string[] {
  const fullPath = path.join(postsDirectory, locale);
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  return fs.readdirSync(fullPath)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));
}

export async function getPostBySlug(slug: string, locale: string): Promise<BlogPost | null> {
  const fullPath = path.join(postsDirectory, locale, `${slug}.md`);
  
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const processedContent = await remark()
    .use(remarkHtml)
    .process(content);

  const contentHtml = processedContent.toString();

  return {
    slug,
    title: data.title || '',
    description: data.description || '',
    date: data.date || '',
    locale: data.locale || locale,
    tags: Array.isArray(data.tags) ? data.tags : [],
    categories: Array.isArray(data.categories) ? data.categories : [],
    content,
    contentHtml,
  };
}

export async function getAllPosts(locale: string): Promise<BlogPost[]> {
  const slugs = getPostSlugs(locale);
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await getPostBySlug(slug, locale);
      return post;
    })
  );

  return posts
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => {
      if (a.date < b.date) {
        return 1;
      } else {
        return -1;
      }
    });
}

export async function getAllTags(locale: string): Promise<string[]> {
  const posts = await getAllPosts(locale);
  const tags = new Set<string>();
  
  posts.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });

  return Array.from(tags).sort();
}

export async function getAllCategories(locale: string): Promise<string[]> {
  const posts = await getAllPosts(locale);
  const categories = new Set<string>();
  
  posts.forEach((post) => {
    post.categories.forEach((category) => categories.add(category));
  });

  return Array.from(categories).sort();
}

export async function getPostsByTag(tag: string, locale: string): Promise<BlogPost[]> {
  const allPosts = await getAllPosts(locale);
  return allPosts.filter((post) => post.tags.includes(tag));
}

export async function getPostsByCategory(category: string, locale: string): Promise<BlogPost[]> {
  const allPosts = await getAllPosts(locale);
  return allPosts.filter((post) => post.categories.includes(category));
}

export async function getRelatedPosts(currentPost: BlogPost, locale: string, limit: number = 3): Promise<BlogPost[]> {
  const allPosts = await getAllPosts(locale);
  const related = allPosts
    .filter((post) => {
      if (post.slug === currentPost.slug) return false;
      
      const commonTags = post.tags.filter((tag) => currentPost.tags.includes(tag));
      const commonCategories = post.categories.filter((cat) => currentPost.categories.includes(cat));
      
      return commonTags.length > 0 || commonCategories.length > 0;
    })
    .slice(0, limit);

  return related;
}

