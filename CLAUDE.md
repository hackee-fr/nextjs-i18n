# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # dev server
pnpm build      # production build
pnpm start      # start production server
pnpm lint       # eslint
```

No test runner is configured.

## Architecture

**Stack:** Next.js 16 · React 19 · next-intl 4 · Tailwind CSS 4 · TypeScript 5 · pnpm

**Router:** App Router with a mandatory `[locale]` dynamic segment — all routes live under `app/[locale]/`.

**Path alias:** `@/*` → `src/*`

**Font:** JetBrains Mono (configured in `app/[locale]/layout.tsx`)

---

### i18n flow

```
request.ts  ─── loads & merges all JSONs for the locale
    │
    └── dictionaries/{locale}/{page}.json   ← one file per page per locale
```

1. **`src/lib/i18n/routing.ts`** — single source of truth for supported locales and default locale (`en`/`fr`)
2. **`src/lib/i18n/request.ts`** — `getRequestConfig` that merges all JSON dictionaries for the current locale. **Add new page files here** in the `files` array.
3. **`src/lib/i18n/navigation.ts`** — exports `Link`, `useRouter`, `usePathname`, `redirect` bound to the routing config. Always import navigation from here, never from `next/navigation` or `next/link`.
4. **`proxy.ts`** (root) — Next.js 16 renamed `middleware.ts` to `proxy.ts` and deprecated `export default` in favour of a named `export function proxy()`. Wraps `createMiddleware(routing)` from next-intl. Never create a `middleware.ts`.

### Adding a new page with translations

1. Create `src/lib/i18n/dictionaries/en/{page}.json` and `fr/{page}.json`
2. Add `'{page}'` to the `files` array in `src/lib/i18n/request.ts`
3. Use `useTranslations('namespace')` in the page component

### Adding a new locale

1. Add the locale to `routing.ts` → `locales` array
2. Create `src/lib/i18n/dictionaries/{locale}/` with all JSON files
3. Add the locale to the type cast in `request.ts` and `layout.tsx`
4. Add the label/flag in `src/components/LocaleSwitcher.tsx` → `LOCALE_LABELS`

### Component conventions

- **Server Components** (default): use `useTranslations`, `useFormatter`, `useNow` directly
- **Client Components** (`'use client'`): use `useTranslations`, `useLocale` from `next-intl`; use `useRouter`/`usePathname` from `@/lib/i18n/navigation`
- `NextIntlClientProvider` is mounted once in `app/[locale]/layout.tsx` — messages are passed via `getMessages()`
