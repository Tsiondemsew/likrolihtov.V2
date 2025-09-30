// lib/i18n.ts
import { createNavigation } from 'next-intl/navigation';

export const locales = ['en', 'fr'] as const;
export const defaultLocale = 'fr';

export const { Link, redirect, usePathname, useRouter } = createNavigation({
  locales,
  defaultLocale
});