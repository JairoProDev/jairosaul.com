import type { MetadataRoute } from 'next';
import { getAllBooks, getBookChapters } from '@/lib/libros';

const BASE = 'https://jairosaul.com';

const staticRoutes: MetadataRoute.Sitemap = [
  { url: `${BASE}/`, changeFrequency: 'weekly', priority: 1 },
  { url: `${BASE}/sobre-mi`, changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE}/projects`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE}/ideas`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${BASE}/seo`, changeFrequency: 'weekly', priority: 0.8 },
  { url: `${BASE}/libros`, changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE}/recursos`, changeFrequency: 'weekly', priority: 0.7 },
  { url: `${BASE}/industrias/turismo`, changeFrequency: 'weekly', priority: 0.7 },
  { url: `${BASE}/manifiesto`, changeFrequency: 'monthly', priority: 0.6 },
  { url: `${BASE}/vision`, changeFrequency: 'monthly', priority: 0.6 },
  { url: `${BASE}/contacto`, changeFrequency: 'monthly', priority: 0.7 },
  { url: `${BASE}/cortex`, changeFrequency: 'monthly', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const books = getAllBooks();
  const bookEntries: MetadataRoute.Sitemap = books.flatMap((book) => {
    const chapters = getBookChapters(book.slug);
    const bookUrl: MetadataRoute.Sitemap[number] = {
      url: `${BASE}/libros/${book.slug}`,
      lastModified: book.updated,
      changeFrequency: 'weekly',
      priority: book.featured ? 0.9 : 0.75,
    };
    const chapterUrls = chapters.map((chapter) => ({
      url: `${BASE}/libros/${book.slug}/${chapter.slug}`,
      lastModified: book.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
    return [bookUrl, ...chapterUrls];
  });

  return [...staticRoutes, ...bookEntries];
}
