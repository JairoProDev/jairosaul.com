import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AUDIT_DATE_LABEL,
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  PAGE_URL,
  contact,
  findings,
  plan30,
  stack,
  type Severity,
} from '@/lib/jisa-adventure';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'JairoSaul.com',
    locale: 'es_PE',
    type: 'website',
  },
};

const severityClass: Record<Severity, string> = {
  critica: 'bg-red-500/15 text-red-300',
  alta: 'bg-amber-500/15 text-amber-200',
  media: 'bg-emerald-500/15 text-emerald-300',
};

export default function JisaAdventurePage() {
  return (
    <main className="min-h-screen bg-[#0b1c24] text-[#e8f1f4]">
      <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <p className="text-sm text-[#9bb4bd]">
          Auditoría preliminar · {AUDIT_DATE_LABEL} · noindex
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          jisaadventure.com — hallazgos con impacto comercial
        </h1>
        <p className="mt-4 max-w-2xl text-[#9bb4bd]">
          Revisé el sitio en vivo (Next.js + Laravel). Tres hallazgos principales
          para una reunión de 15 minutos. Alineado a la convocatoria de Web Master:
          performance, SEO técnico, landings de campaña, hosting y conversión del
          tráfico de redes.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-[#1e3a45] bg-[#122a33] p-4">
          <div>
            <p className="font-medium">{contact.name}</p>
            <p className="text-sm text-[#9bb4bd]">
              {contact.role} · {contact.location}
            </p>
            <p className="text-sm text-[#9bb4bd]">{contact.previous}</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:ml-auto">
            <a
              href={contact.whatsapp}
              className="rounded-lg bg-[#3ecf8e] px-3 py-2 text-sm font-semibold text-[#062016]"
            >
              WhatsApp
            </a>
            <a
              href={contact.mailto}
              className="rounded-lg border border-[#3ecf8e]/40 px-3 py-2 text-sm text-[#3ecf8e]"
            >
              Email
            </a>
            <a
              href={contact.linkedin}
              className="rounded-lg border border-[#1e3a45] px-3 py-2 text-sm text-[#9bb4bd]"
            >
              LinkedIn
            </a>
            <a
              href="/jisa-adventure/Auditoria-Jisa-Adventure-Jairo.pdf"
              className="rounded-lg border border-[#1e3a45] px-3 py-2 text-sm text-[#9bb4bd]"
            >
              PDF auditoría
            </a>
            <a
              href="/jisa-adventure/CV_Jairo_Saul_Salas_Quinones_Web_Master_Jisa.pdf"
              className="rounded-lg border border-[#1e3a45] px-3 py-2 text-sm text-[#9bb4bd]"
            >
              CV PDF
            </a>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Stack detectado</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {stack.map((row) => (
              <li
                key={row.layer}
                className="flex flex-col gap-0.5 border-b border-[#1e3a45] py-2 sm:flex-row sm:justify-between"
              >
                <span className="text-[#9bb4bd]">{row.layer}</span>
                <span>{row.value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 space-y-5">
          <h2 className="text-lg font-semibold">Hallazgos</h2>
          {findings.map((f) => (
            <article
              key={f.id}
              className="rounded-xl border border-[#1e3a45] bg-[#122a33] p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${severityClass[f.severity]}`}
                >
                  {f.severityLabel}
                </span>
                <span className="text-xs text-[#9bb4bd]">Esfuerzo: {f.effort}</span>
              </div>
              <h3 className="mt-2 text-xl font-medium">
                {f.n}. {f.title}
              </h3>
              <p className="mt-2 text-[#3ecf8e]">{f.impact}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#c5d6dc]">
                {f.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                <span className="font-semibold text-[#9bb4bd]">Solución: </span>
                {f.solution}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Primeros 30 días</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#c5d6dc]">
            {plan30.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <section className="mt-12 rounded-xl border border-[#1e3a45] bg-[#122a33] p-5">
          <h2 className="text-lg font-semibold">Por qué esto y no un CV</h2>
          <p className="mt-2 text-sm text-[#c5d6dc]">
            Vi la convocatoria de Web Master. Preferí mostrar trabajo verificado
            sobre su stack real (Next.js + Laravel + tráfico social) antes que
            pedir el puesto. Esta auditoría es un regalo de una sola vez para
            conversar — no una prueba gratuita de dos semanas.
          </p>
          <p className="mt-3 text-sm text-[#9bb4bd]">
            {contact.phone} · {contact.email}
          </p>
        </section>

        <p className="mt-10 text-center text-sm text-[#9bb4bd]">
          <Link href="/" className="text-[#3ecf8e] underline-offset-2 hover:underline">
            jairosaul.com
          </Link>
        </p>
      </div>
    </main>
  );
}
