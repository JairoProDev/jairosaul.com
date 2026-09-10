'use client';

import type { ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';
import { slugifyHeading } from '@/lib/headings';

function flatten(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flatten).join('');
  if (typeof node === 'object' && node !== null && 'props' in node) {
    return flatten((node as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

export function MarkdownBody({ source }: { source: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ className, ...props }) => (
          <h1
            className={cn(
              'mt-2 font-serif text-3xl font-bold text-glutamate-500 md:text-4xl',
              className,
            )}
            {...props}
          />
        ),
        h2: ({ className, children, ...props }) => {
          const id = slugifyHeading(flatten(children));
          return (
            <h2
              id={id}
              className={cn(
                'mb-4 mt-12 scroll-mt-28 font-serif text-2xl font-bold text-dopamine-500 md:text-3xl',
                className,
              )}
              {...props}
            >
              {children}
            </h2>
          );
        },
        h3: ({ className, children, ...props }) => {
          const id = slugifyHeading(flatten(children));
          return (
            <h3
              id={id}
              className={cn(
                'mb-3 mt-8 scroll-mt-28 font-serif text-xl font-semibold text-acetylcholine-500 md:text-2xl',
                className,
              )}
              {...props}
            >
              {children}
            </h3>
          );
        },
        p: ({ className, ...props }) => (
          <p className={cn('mb-5 leading-relaxed text-cortex-200', className)} {...props} />
        ),
        ul: ({ className, ...props }) => (
          <ul className={cn('mb-6 list-disc space-y-2 pl-5 text-cortex-200', className)} {...props} />
        ),
        ol: ({ className, ...props }) => (
          <ol
            className={cn('mb-6 list-decimal space-y-2 pl-5 text-cortex-200', className)}
            {...props}
          />
        ),
        li: ({ className, ...props }) => (
          <li className={cn('leading-relaxed', className)} {...props} />
        ),
        blockquote: ({ className, ...props }) => (
          <blockquote
            className={cn(
              'mb-6 border-l-2 border-acetylcholine-500/60 pl-4 italic text-cortex-300',
              className,
            )}
            {...props}
          />
        ),
        a: ({ className, ...props }) => (
          <a
            className={cn(
              'text-acetylcholine-400 underline decoration-acetylcholine-500/40 underline-offset-2 hover:text-acetylcholine-300',
              className,
            )}
            {...props}
          />
        ),
        strong: ({ className, ...props }) => (
          <strong className={cn('font-semibold text-glutamate-500', className)} {...props} />
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = typeof className === 'string' && className.includes('language-');
          if (isBlock) {
            return (
              <code className={cn('font-mono text-sm text-cortex-100', className)} {...props}>
                {children}
              </code>
            );
          }
          return (
            <code
              className={cn(
                'rounded bg-cortex-800 px-1.5 py-0.5 font-mono text-[0.9em] text-dopamine-400',
                className,
              )}
              {...props}
            >
              {children}
            </code>
          );
        },
        pre: ({ className, ...props }) => (
          <pre
            className={cn(
              'mb-6 overflow-x-auto rounded-2xl border border-cortex-700 bg-cortex-950 p-4 text-sm',
              className,
            )}
            {...props}
          />
        ),
        table: ({ className, ...props }) => (
          <div className="mb-6 overflow-x-auto rounded-2xl border border-cortex-700">
            <table className={cn('w-full min-w-[28rem] text-left text-sm', className)} {...props} />
          </div>
        ),
        thead: ({ className, ...props }) => (
          <thead className={cn('bg-cortex-800 text-cortex-100', className)} {...props} />
        ),
        th: ({ className, ...props }) => (
          <th className={cn('px-3 py-2 font-semibold', className)} {...props} />
        ),
        td: ({ className, ...props }) => (
          <td className={cn('border-t border-cortex-700 px-3 py-2 text-cortex-300', className)} {...props} />
        ),
        hr: ({ className, ...props }) => (
          <hr className={cn('my-10 border-cortex-700', className)} {...props} />
        ),
      }}
    >
      {source}
    </ReactMarkdown>
  );
}
