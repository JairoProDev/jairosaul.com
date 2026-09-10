'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, List } from 'lucide-react';
import { ListenControls } from '@/components/libros/ListenControls';
import { ReaderToolbar } from '@/components/libros/ReaderToolbar';

type NavChapter = {
  slug: string;
  title: string;
  chapter: number;
} | null;

export function ChapterChrome({
  bookSlug,
  bookTitle,
  chapterTitle,
  chapterNumber,
  part,
  readingTime,
  progressLabel,
  prev,
  next,
  children,
}: {
  bookSlug: string;
  bookTitle: string;
  chapterTitle: string;
  chapterNumber: number;
  part: string;
  readingTime: number;
  progressLabel: string;
  prev: NavChapter;
  next: NavChapter;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-cortex-900">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.08),_transparent_55%)]" />
      <div className="relative px-4 pb-28 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/libros/${bookSlug}`}
              className="inline-flex items-center text-sm text-acetylcholine-500 hover:text-acetylcholine-400"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {bookTitle}
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href={`/libros/${bookSlug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-cortex-700 px-3 py-2 text-xs text-cortex-300 hover:border-cortex-500"
              >
                <List className="h-3.5 w-3.5" />
                Índice
              </Link>
              <ReaderToolbar />
            </div>
          </div>

          <header className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cortex-400">
              {part} · Capítulo {chapterNumber} · {progressLabel}
            </p>
            <h1 className="font-serif text-3xl font-bold leading-tight text-glutamate-500 sm:text-4xl md:text-5xl">
              {chapterTitle}
            </h1>
            <p className="mt-3 text-sm text-cortex-400">{readingTime} min de lectura</p>
          </header>

          <div className="mb-10">
            <ListenControls
              title={chapterTitle}
              getText={() =>
                document.getElementById('chapter-body')?.innerText || ''
              }
            />
          </div>

          <article
            id="chapter-body"
            className="article-body text-lg leading-8 text-cortex-100"
          >
            {children}
          </article>

          <nav className="mt-14 grid gap-3 border-t border-cortex-700 pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/libros/${bookSlug}/${prev.slug}`}
                className="rounded-2xl border border-cortex-700 bg-cortex-800/40 p-4 transition hover:border-acetylcholine-500"
              >
                <span className="mb-2 inline-flex items-center text-xs uppercase tracking-wider text-cortex-400">
                  <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Anterior
                </span>
                <div className="font-serif text-lg text-glutamate-500">
                  {prev.chapter}. {prev.title}
                </div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/libros/${bookSlug}/${next.slug}`}
                className="rounded-2xl border border-cortex-700 bg-cortex-800/40 p-4 text-right transition hover:border-acetylcholine-500"
              >
                <span className="mb-2 inline-flex items-center justify-end text-xs uppercase tracking-wider text-cortex-400 sm:ml-auto">
                  Siguiente <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </span>
                <div className="font-serif text-lg text-glutamate-500">
                  {next.chapter}. {next.title}
                </div>
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </div>
  );
}
