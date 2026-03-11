import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

async function loadMessages(locale: string) {
  const files = ['home', 'not-found'];

  const imports = await Promise.all(
    files.map((file) => import(`./dictionaries/${locale}/${file}.json`))
  );

  return imports.reduce((acc, mod) => ({ ...acc, ...mod.default }), {});
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'en' | 'fr')) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: await loadMessages(locale),
  };
});
