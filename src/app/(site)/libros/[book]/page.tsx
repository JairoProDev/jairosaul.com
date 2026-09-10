import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';
import { Navigation } from '@/components/layout/Navigation';
import StructuredData from '@/components/seo/StructuredData';
import {
  chaptersByPart,
  getAllBooks,
  getBookBySlug,
  getBookChapters,
} from '@/lib/libros';

type Props = { params: Promise<{ book: string }> };

export async function generateStaticParams() {
  return getAllBooks().map((book) => ({ book: book.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { book: bookSlug } = await params;
  const book = getBookBySlug(bookSlug);
  if (!book) return {};
  return {
    title: `${book.title} — ${book.subtitle}`,
    description: book.description,
    keywords: book.tags,
    alternates: { canonical: `/libros/${book.slug}` },
    openGraph: {
      type: 'website',
      title: book.title,
      description: book.description,
      url: `https://jairosaul.com/libros/${book.slug}`,
    },
  };
}

export default async function BookTocPage({ params }: Props) {
  const { book: bookSlug } = await params;
  const book = getBookBySlug(bookSlug);
  if (!book) notFound();
  const chapters = getBookChapters(bookSlug);
  const grouped = chaptersByPart(book, chapters);
  const first = chapters[0];

  return (
    <div className="min-h-screen bg-cortex-900">
      <Navigation />
      <StructuredData
        type="breadcrumb"
        data={{
          items: [
            { name: 'Inicio', url: 'https://jairosaul.com' },
            { name: 'Libros', url: 'https://jairosaul.com/libros' },
            { name: book.title, url: `https://jairosaul.com/libros/${book.slug}` },
          ],
        }}
      />
      <StructuredData
        type="article"
        data={{
          title: book.title,
          description: book.description,
          datePublished: book.updated,
          dateModified: book.updated,
          url: `https://jairosaul.com/libros/${book.slug}`,
          keywords: book.tags,
          category: 'Libro',
        }}
      />

      <main className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/libros"
            className="mb-8 inline-flex items-center text-sm text-acetylcholine-500 hover:text-acetylcholine-400"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Todos los libros
          </Link>

          <header className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cortex-400">
              Libro · {book.chapterCount} capítulos · ~{book.totalReadingTime} min
            </p>
            <h1 className="font-serif text-4xl font-bold text-glutamate-500 md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-xl text-cortex-200">{book.subtitle}</p>
            <p className="mt-5 leading-relaxed text-cortex-400">{book.description}</p>
            {first ? (
              <Link
                href={`/libros/${book.slug}/${first.slug}`}
                className="mt-8 inline-flex rounded-2xl bg-acetylcholine-600 px-5 py-3 text-sm font-semibold text-white hover:bg-acetylcholine-500"
              >
                Empezar por el capítulo {first.chapter}
              </Link>
            ) : null}
          </header>

          <div className="space-y-10">
            {grouped.map(({ part, chapters: partChapters }) =>
              partChapters.length === 0 ? null : (
                <section key={part.id}>
                  <h2 className="mb-4 font-serif text-2xl font-semibold text-glutamate-500">
                    {part.roman ? `Parte ${part.roman} — ` : ''}
                    {part.title}
                  </h2>
                  <ol className="space-y-2">
                    {partChapters.map((chapter) => (
                      <li key={chapter.slug}>
                        <Link
                          href={`/libros/${book.slug}/${chapter.slug}`}
                          className="flex items-start justify-between gap-4 rounded-2xl border border-cortex-700/80 bg-cortex-800/30 px-4 py-3 transition hover:border-acetylcholine-500"
                        >
                          <div>
                            <span className="text-xs text-cortex-500">
                              Cap. {chapter.chapter}
                            </span>
                            <div className="font-medium text-cortex-100">
                              {chapter.title}
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs text-cortex-400">
                            <Clock className="h-3.5 w-3.5" />
                            {chapter.readingTime} min
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              ),
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
