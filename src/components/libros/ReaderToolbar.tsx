'use client';

import { useEffect, useState } from 'react';
import { Minus, Plus, Type } from 'lucide-react';

const SIZES = ['text-base', 'text-lg', 'text-xl', 'text-[1.35rem]'] as const;

export function ReaderToolbar() {
  const [size, setSize] = useState(1);

  useEffect(() => {
    const saved = Number(localStorage.getItem('libros-font-size') || '1');
    if (!Number.isNaN(saved)) setSize(Math.min(3, Math.max(0, saved)));
  }, []);

  useEffect(() => {
    const el = document.getElementById('chapter-body');
    if (!el) return;
    SIZES.forEach((c) => el.classList.remove(c));
    el.classList.add(SIZES[size]);
    localStorage.setItem('libros-font-size', String(size));
  }, [size]);

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-cortex-700 bg-cortex-800/70 p-1">
      <span className="px-2 text-cortex-400">
        <Type className="h-4 w-4" />
      </span>
      <button
        type="button"
        aria-label="Reducir texto"
        onClick={() => setSize((s) => Math.max(0, s - 1))}
        className="rounded-lg p-2 text-cortex-200 hover:bg-cortex-700"
      >
        <Minus className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Aumentar texto"
        onClick={() => setSize((s) => Math.min(3, s + 1))}
        className="rounded-lg p-2 text-cortex-200 hover:bg-cortex-700"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
