import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Navigation } from '@/components/layout/Navigation';
import { MarkdownBody } from '@/components/libros/MarkdownBody';
import { ReadingProgress } from '@/components/article/ReadingProgress';
import { ChapterChrome } from '@/components/libros/ChapterReader';
import StructuredData from '@/components/seo/StructuredData';
import {
  getAdjacentChapters,
  getAllLibrosParams,
  getBookBySlug,
  getChapter,
} from '@/lib/libros';

type Props = { params: Promise<{ book: string; chapter: string }> };

export async function generateStaticParams() {
  return getAllLibrosParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { book: bookSlug, chapter: chapterSlug } = await params;
  const book = getBookBySlug(bookSlug);
  const chapter = getChapter(bookSlug, chapterSlug);
  if (!book || !chapter) return {};
  const title = `${chapter.title} | ${book.title}`;
  const description = chapter.description || book.description;
  return {
    title,
    description,
    keywords: [...book.tags, chapter.part, `capítulo ${chapter.chapter}`],
    alternates: { canonical: `/libros/${book.slug}/${chapter.slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `https://jairosaul.com/libros/${book.slug}/${chapter.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ChapterPage({ params }: Props) {
  const { book: bookSlug, chapter: chapterSlug } = await params;
  const book = getBookBySlug(bookSlug);
  const chapter = getChapter(bookSlug, chapterSlug);
  if (!book || !chapter) notFound();

  const { prev, next, index, total } = getAdjacentChapters(bookSlug, chapterSlug);

  return (
    <>
      <Navigation />
      <ReadingProgress />
      <StructuredData
        type="breadcrumb"
        data={{
          items: [
            { name: 'Inicio', url: 'https://jairosaul.com' },
            { name: 'Libros', url: 'https://jairosaul.com/libros' },
            { name: book.title, url: `https://jairosaul.com/libros/${book.slug}` },
            {
              name: chapter.title,
              url: `https://jairosaul.com/libros/${book.slug}/${chapter.slug}`,
            },
          ],
        }}
      />
      <StructuredData
        type="article"
        data={{
          title: chapter.title,
          description: chapter.description || book.description,
          datePublished: book.updated,
          dateModified: book.updated,
          url: `https://jairosaul.com/libros/${book.slug}/${chapter.slug}`,
          keywords: book.tags,
          category: book.title,
        }}
      />
      <ChapterChrome
        bookSlug={book.slug}
        bookTitle={book.title}
        chapterTitle={chapter.title}
        chapterNumber={chapter.chapter}
        part={chapter.part}
        readingTime={chapter.readingTime}
        progressLabel={`${index + 1} / ${total}`}
        prev={prev ? { slug: prev.slug, title: prev.title, chapter: prev.chapter } : null}
        next={next ? { slug: next.slug, title: next.title, chapter: next.chapter } : null}
      >
        <MarkdownBody source={chapter.content} />
      </ChapterChrome>
    </>
  );
}
