import { useTranslations } from 'next-intl';
import LocaleSwitcher from '@/components/LocaleSwitcher';
import Counter from '@/components/Counter';
import FormatsSection from '@/components/FormatsSection';

const FEATURE_ICONS: Record<string, string> = {
  translations: '📝',
  pluralization: '🔢',
  formats: '📅',
  routing: '🔀',
  typescript: '🔷',
  ssr: '⚡',
};

export default function Home() {
  const t = useTranslations();

  const featureKeys = ['translations', 'pluralization', 'formats', 'routing', 'typescript', 'ssr'] as const;
  const statKeys = ['locales', 'keys', 'components', 'ssr'] as const;

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">

      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {t('nav.brand')}
          </span>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-zinc-500 dark:text-zinc-400">
            <a href="#features" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">{t('nav.features')}</a>
            <a href="#formats" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">{t('nav.formats')}</a>
          </nav>
          <LocaleSwitcher />
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 bg-zinc-950 text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium mb-6">
          {t('hero.badge')}
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight max-w-2xl mx-auto">
          {t('hero.title')}
        </h1>
        <p className="mt-6 text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
          {t('hero.subtitle')}
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="#features"
            className="px-5 py-2.5 rounded-lg bg-white text-zinc-900 text-sm font-medium hover:bg-zinc-100 transition-colors"
          >
            {t('hero.cta')}
          </a>
          <a
            href="#"
            className="px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            {t('hero.secondary')}
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800 bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {statKeys.map((key) => (
            <div key={key}>
              <div className="text-3xl font-bold text-white">{t(`stats.items.${key}.value`)}</div>
              <div className="mt-1 text-sm text-zinc-400">{t(`stats.items.${key}.label`)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">{t('features.title')}</h2>
            <p className="mt-3 text-zinc-500 dark:text-zinc-400">{t('features.subtitle')}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureKeys.map((key) => (
              <div
                key={key}
                className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
              >
                <div className="text-2xl mb-3">{FEATURE_ICONS[key]}</div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {t(`features.items.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counter — pluralization (client component) */}
      <Counter />

      {/* Formats (server component) */}
      <FormatsSection />

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-10 text-center">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('footer.built')}</p>
        <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-600">{t('footer.switch')}</p>
      </footer>
    </div>
  );
}
