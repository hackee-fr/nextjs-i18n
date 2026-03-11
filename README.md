# Next.js i18n — next-intl

Demo SPA d'internationalisation avec Next.js 16, App Router et next-intl v4.

## Stack

| Package | Version |
|---|---|
| Next.js | 16.x |
| React | 19.x |
| next-intl | 4.x |
| Tailwind CSS | 4.x |
| TypeScript | 5.x |
| pnpm | — |

---

## Architecture

```
├── app/
│   └── [locale]/
│       ├── layout.tsx          # RootLayout avec NextIntlClientProvider
│       └── page.tsx            # Page d'accueil avec sections i18n
│
├── src/
│   ├── components/
│   │   ├── LocaleSwitcher.tsx  # Dropdown de sélection de langue
│   │   ├── Counter.tsx         # Exemple de pluralisation (client)
│   │   └── FormatsSection.tsx  # Formatage date/nombre/devise (server)
│   │
│   ├── lib/
│   │   └── i18n/
│   │       ├── routing.ts      # Définition des locales et de la locale par défaut
│   │       ├── request.ts      # Configuration serveur next-intl (getRequestConfig)
│   │       ├── navigation.ts   # Link, useRouter, usePathname liés au routing
│   │       └── dictionaries/
│   │           ├── en/
│   │           │   └── home.json
│   │           └── fr/
│   │               └── home.json
│   │
│   └── styles/
│       └── globals.css
│
├── proxy.ts                    # Logique du middleware next-intl
└── next.config.ts              # Plugin next-intl configuré
```

---

## Installation

### 1. Créer le projet Next.js

```bash
pnpm create next-app@latest my-app --typescript --tailwind --app --src-dir
cd my-app
```

### 2. Installer next-intl

```bash
pnpm add next-intl
```

---

## Configuration

### 3. `next.config.ts`

Envelopper la config avec le plugin next-intl en pointant vers `request.ts` :

```ts
import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
};

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');
export default withNextIntl(nextConfig);
```

> Le chemin passé à `createNextIntlPlugin` doit pointer vers votre fichier `request.ts`.
> Par défaut (sans argument) il cherche `./src/i18n/request.ts`.

---

### 4. `src/lib/i18n/routing.ts`

Définir les locales supportées et la locale par défaut :

```ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
});
```

---

### 5. `src/lib/i18n/request.ts`

Configuration serveur — charge les messages selon la locale de la requête :

```ts
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as 'en' | 'fr')) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./dictionaries/${locale}/home.json`)).default,
  };
});
```

> Pour avoir plusieurs fichiers de traductions (home, about, etc.),
> merger les imports : `{ ...home, ...about }`.

---

### 6. `src/lib/i18n/navigation.ts`

Exporter les utilitaires de navigation typés avec votre routing :

```ts
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
```

Utiliser ces exports à la place de `next/link` et `next/navigation` dans vos composants pour que la locale soit automatiquement incluse dans les URLs.

---

### 7. Proxy (Middleware)

En Next.js 16, `middleware.ts` est **déprécié et renommé en `proxy.ts`**. L'export par défaut est remplacé par une **fonction nommée `proxy()`**.

**`proxy.ts`** à la racine du projet :

```ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './src/lib/i18n/routing';
import type { NextRequest } from 'next/server';

const handler = createMiddleware(routing);

export function proxy(request: NextRequest) {
  return handler(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
```

> `middleware.ts` / `export default` sont dépréciés depuis Next.js 16.0.0. Utiliser exclusivement `proxy.ts` + `export function proxy()`.

> Le `matcher` exclut les routes API, les assets Next.js et les fichiers statiques.

> Pour migrer un projet existant : `npx @next/codemod@canary middleware-to-proxy .`

---

### 8. Dictionnaires de traduction

Créer un fichier JSON par locale. La structure reflète les namespaces utilisés dans `useTranslations()` :

**`src/lib/i18n/dictionaries/en/home.json`**
```json
{
  "hero": {
    "title": "Welcome",
    "subtitle": "This is the home page"
  },
  "counter": {
    "label": "You have {count, plural, =0 {no messages} one {# message} other {# messages}}."
  }
}
```

**`src/lib/i18n/dictionaries/fr/home.json`**
```json
{
  "hero": {
    "title": "Bienvenue",
    "subtitle": "Ceci est la page d'accueil"
  },
  "counter": {
    "label": "Vous avez {count, plural, =0 {aucun message} one {# message} other {# messages}}."
  }
}
```

---

### 9. `app/[locale]/layout.tsx`

Le segment `[locale]` est obligatoire. Le layout passe les messages au provider client :

```tsx
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { routing } from '@/lib/i18n/routing';
import { notFound } from 'next/navigation';

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'en' | 'fr')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

---

### 10. Utilisation dans les pages et composants

**Server Component (page, layout, composant async) :**
```tsx
import { useTranslations } from 'next-intl';

export default function Page() {
  const t = useTranslations('hero'); // namespace
  return <h1>{t('title')}</h1>;
}
```

**Client Component (`'use client'`) :**
```tsx
'use client';
import { useTranslations, useLocale } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('hero');
  const locale = useLocale();
  return <p>{t('title')} — {locale}</p>;
}
```

**Formatage de dates et nombres (Server Component) :**
```tsx
import { useFormatter, useNow } from 'next-intl';

export default function Formats() {
  const format = useFormatter();
  const now = useNow();

  return (
    <>
      <p>{format.dateTime(now, { dateStyle: 'full' })}</p>
      <p>{format.number(1_000_000)}</p>
      <p>{format.number(49.99, { style: 'currency', currency: 'USD' })}</p>
      <p>{format.relativeTime(new Date(), now)}</p>
    </>
  );
}
```

---

## LocaleSwitcher

Composant client avec dropdown pour changer de locale sans recharger la page :

```tsx
'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import { useTransition, useState } from 'react';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: string) {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  // ... rendu du dropdown
}
```

> `usePathname` de `@/lib/i18n/navigation` (pas de `next/navigation`)
> retourne le chemin sans le préfixe de locale.

---

## Ajouter une langue

1. Ajouter la locale dans `src/lib/i18n/routing.ts` :
   ```ts
   locales: ['en', 'fr', 'es'],
   ```

2. Créer le dictionnaire :
   ```
   src/lib/i18n/dictionaries/es/home.json
   ```

3. Ajouter le label dans `LocaleSwitcher.tsx` si vous utilisez `LOCALE_LABELS`.

---

## Ajouter un namespace de traductions

1. Créer `src/lib/i18n/dictionaries/en/about.json` (et `fr/about.json`)

2. Merger dans `request.ts` :
   ```ts
   const home = (await import(`./dictionaries/${locale}/home.json`)).default;
   const about = (await import(`./dictionaries/${locale}/about.json`)).default;

   return { locale, messages: { ...home, ...about } };
   ```

3. Utiliser le namespace :
   ```tsx
   const t = useTranslations('about');
   ```

---

## Lancer le projet

```bash
pnpm dev
```

| URL | Résultat |
|---|---|
| `http://localhost:3000/en` | Page en anglais |
| `http://localhost:3000/fr` | Page en français |
| `http://localhost:3000/` | 404 sans middleware actif |

---

## `tsconfig.json` — alias `@/*`

L'alias `@/*` pointe vers `./src/*` :

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Donc `@/lib/i18n/routing` → `src/lib/i18n/routing`.
