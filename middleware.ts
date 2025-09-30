// middleware.ts
import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createMiddleware({
  locales: ['en', 'fr'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  localeDetection: true
});

export default function middleware(request: NextRequest) {
  const locale = request.nextUrl.pathname.split('/')[1] || 'fr';
  console.log(`Middleware: Detected locale ${locale} for path ${request.nextUrl.pathname}`);
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};