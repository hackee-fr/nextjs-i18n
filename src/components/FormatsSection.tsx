import { useTranslations, useFormatter, useNow } from 'next-intl';

export default function FormatsSection() {
  const t = useTranslations('formats');
  const format = useFormatter();
  const now = useNow();

  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);

  const rows = [
    {
      label: t('date.label'),
      raw: now.toISOString().split('T')[0],
      formatted: format.dateTime(now, { dateStyle: 'full' }),
    },
    {
      label: t('number.label'),
      raw: '1000000',
      formatted: format.number(1_000_000),
    },
    {
      label: t('currency.label'),
      raw: '$49.99',
      formatted: format.number(49.99, { style: 'currency', currency: 'USD' }),
    },
    {
      label: t('relative.label'),
      raw: '-3d',
      formatted: format.relativeTime(threeDaysAgo, now),
    },
  ];

  return (
    <section id="formats" className="py-24 bg-white dark:bg-zinc-900">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">{t('title')}</h2>
          <p className="mt-3 text-zinc-500 dark:text-zinc-400">{t('subtitle')}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="grid grid-cols-3 px-6 py-3 bg-zinc-50 dark:bg-zinc-800/60 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            <span>Type</span>
            <span>Raw value</span>
            <span>Formatted output</span>
          </div>
          {rows.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-3 px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 items-center"
            >
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{row.label}</span>
              <code className="text-xs font-mono text-zinc-400 dark:text-zinc-500">{row.raw}</code>
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{row.formatted}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
