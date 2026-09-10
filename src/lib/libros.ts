import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { calculateReadingTime } from '@/lib/utils';

const librosDirectory = path.join(process.cwd(), 'src/content/libros');

export type BookPart = {
  id: string;
  roman: string;
  title: string;
};

export type BookMeta = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  author: string;
  language: string;
  featured: boolean;
  tags: string[];
  updated: string;
  parts: BookPart[];
  chapterCount: number;
  totalReadingTime: number;
};

export type ChapterMeta = {
  slug: string;
  title: string;
  description: string;
  chapter: number;
  part: string;
  partId: string;
  readingTime: number;
  excerpt: string;
  content: string;
  bookSlug: string;
};

function readBookJson(bookSlug: string): BookMeta | null {
  const filePath = path.join(librosDirectory, bookSlug, 'book.json');
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as BookMeta;
}

export function getAllBooks(): BookMeta[] {
  if (!fs.existsSync(librosDirectory)) return [];
  return fs
    .readdirSync(librosDirectory, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => readBookJson(d.name))
    .filter((b): b is BookMeta => Boolean(b))
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.title.localeCompare(b.title, 'es');
    });
}

export function getBookBySlug(slug: string): BookMeta | null {
  return readBookJson(slug);
}

export function getBookChapters(bookSlug: string): ChapterMeta[] {
  const dir = path.join(librosDirectory, bookSlug, 'chapters');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, '');
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data, content } = matter(raw);
      const readingTime =
        typeof data.readingTime === 'number'
          ? data.readingTime
          : calculateReadingTime(content);
      return {
        slug,
        title: String(data.title || slug),
        description: String(data.description || ''),
        chapter: Number(data.chapter || 0),
        part: String(data.part || ''),
        partId: String(data.partId || ''),
        readingTime,
        excerpt: String(data.description || content.slice(0, 160)),
        content,
        bookSlug,
      } satisfies ChapterMeta;
    })
    .sort((a, b) => a.chapter - b.chapter);
}

export function getChapter(bookSlug: string, chapterSlug: string): ChapterMeta | null {
  return getBookChapters(bookSlug).find((c) => c.slug === chapterSlug) || null;
}

export function getAdjacentChapters(bookSlug: string, chapterSlug: string) {
  const chapters = getBookChapters(bookSlug);
  const index = chapters.findIndex((c) => c.slug === chapterSlug);
  return {
    prev: index > 0 ? chapters[index - 1] : null,
    next: index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null,
    index,
    total: chapters.length,
  };
}

export function getAllLibrosParams() {
  return getAllBooks().flatMap((book) =>
    getBookChapters(book.slug).map((chapter) => ({
      book: book.slug,
      chapter: chapter.slug,
    })),
  );
}

export function chaptersByPart(book: BookMeta, chapters: ChapterMeta[]) {
  return book.parts.map((part) => ({
    part,
    chapters: chapters.filter((c) => c.partId === part.id),
  }));
}
