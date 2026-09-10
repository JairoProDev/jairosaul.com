import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Clock, Github } from 'lucide-react';
import { Navigation } from '@/components/layout/Navigation';
import StructuredData from '@/components/seo/StructuredData';
import { getAllBooks } from '@/lib/libros';

export const metadata: Metadata = {
  title: 'Libros — lectura online',
  description:
    'Biblioteca pública de Jairo Saul: PAUTA y otros manuales para leer online con tipografía cómoda, índice y audio.',
  alternates: { canonical: '/libros' },
  openGraph: {
    title: 'Libros | JairoSaul.com',
    description:
      'Lee PAUTA y otros libros en una experiencia responsive con audio y navegación por capítulos.',
    url: 'https://jairosaul.com/libros',
    type: 'website',
  },
  keywords: [
    'libros',
    'pauta digital',
    'meta ads',
    'lectura online',
    'jairosaul',
    'manual publicidad',
  ],
};

export default function LibrosIndexPage() {
  const books = getAllBooks();

  return (
    <div className="min-h-screen bg-cortex-900">
      <Navigation />
      <StructuredData
        type="breadcrumb"
        data={{
          items: [
            { name: 'Inicio', url: 'https://jairosaul.com' },
            { name: 'Libros', url: 'https://jairosaul.com/libros' },
          ],
        }}
      />
      <StructuredData
        type="website"
        data={{
          name: 'Biblioteca JairoSaul',
          url: 'https://jairosaul.com/libros',
          description:
            'Libros y manuales en Markdown con lectura online, índice y narración por voz.',
        }}
      />

      <main className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cortex-400">
              Biblioteca
            </p>
            <h1 className="font-serif text-4xl font-bold text-glutamate-500 md:text-5xl">
              Libros para leer y escuchar
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-cortex-300">
              Experiencia de lectura pensada para móvil y escritorio: tipografía legible,
              capítulos con navegación, tamaño de texto ajustable y narración con la voz
              del navegador.
            </p>
            <a
              href="https://github.com/JairoProDev/books"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-acetylcholine-500 hover:text-acetylcholine-400"
            >
              <Github className="h-4 w-4" />
              Código fuente en GitHub
            </a>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            {books.map((book) => (
              <Link
                key={book.slug}
                href={`/libros/${book.slug}`}
                className={`group relative overflow-hidden rounded-3xl border border-cortex-700 bg-cortex-800/40 p-6 transition hover:border-acetylcholine-500 ${
                  book.featured ? 'md:col-span-2' : ''
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-acetylcholine-500/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  {book.featured ? (
                    <span className="mb-3 inline-block rounded-full border border-dopamine-500/40 bg-dopamine-500/10 px-3 py-1 text-xs font-medium text-dopamine-400">
                      Destacado
                    </span>
                  ) : null}
                  <div className="mb-4 flex items-center gap-2 text-acetylcholine-500">
                    <BookOpen className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-widest text-cortex-400">
                      {book.chapterCount} capítulos
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-glutamate-500">
                    {book.title}
                  </h2>
                  <p className="mt-2 text-base text-cortex-200">{book.subtitle}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cortex-400">
                    {book.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-cortex-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      ~{book.totalReadingTime} min
                    </span>
                    {book.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cortex-700 px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
