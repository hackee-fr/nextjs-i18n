'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function Counter() {
  const t = useTranslations('counter');
  const [count, setCount] = useState(1);

  return (
    <section id="pluralization" className="py-24 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white">{t('title')}</h2>
        <p className="mt-3 text-zinc-400">{t('subtitle')}</p>

        <div className="mt-12 inline-flex flex-col items-center gap-8">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCount((c) => Math.max(0, c - 1))}
              className="w-12 h-12 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white text-xl font-bold transition-colors flex items-center justify-center"
            >
              {t('decrement')}
            </button>

            <span className="w-16 text-center text-5xl font-bold text-white tabular-nums">
              {count}
            </span>

            <button
              onClick={() => setCount((c) => c + 1)}
              className="w-12 h-12 rounded-full bg-white hover:bg-zinc-100 text-zinc-900 text-xl font-bold transition-colors flex items-center justify-center"
            >
              {t('increment')}
            </button>
          </div>

          <div className="px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 max-w-sm">
            <p className="text-zinc-200 text-sm leading-relaxed">
              {t('label', { count })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
