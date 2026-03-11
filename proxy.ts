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
