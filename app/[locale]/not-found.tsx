import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center px-6 text-center">

      {/* Glowing 404 */}
      <div className="relative select-none mb-8">
        <span
          className="text-[160px] sm:text-[220px] font-bold leading-none text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(135deg, #fff 0%, #52525b 100%)',
          }}
        >
          {t('code')}
        </span>
        <div
          className="absolute inset-0 blur-3xl opacity-20 -z-10"
          style={{
            background: 'radial-gradient(ellipse at center, #ffffff 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Text */}
      <h1 className="text-2xl sm:text-3xl font-semibold text-white">
        {t('title')}
      </h1>
      <p className="mt-3 text-zinc-400 max-w-sm text-sm leading-relaxed">
        {t('subtitle')}
      </p>

      {/* Divider */}
      <div className="mt-10 mb-10 w-px h-12 bg-linear-to-b from-transparent via-zinc-600 to-transparent" />

      {/* CTA */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-zinc-900 text-sm font-medium hover:bg-zinc-100 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        {t('back')}
      </Link>

      {/* Hint */}
      <p className="mt-6 text-xs text-zinc-600 max-w-xs">
        {t('hint')}
      </p>
    </div>
  );
}
