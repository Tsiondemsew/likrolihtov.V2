// lib/getRequestConfig.ts
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }: { locale?: string }) => {
  console.log(`getRequestConfig: Input locale ${locale}`);
  const validLocale = locale && ['en', 'fr'].includes(locale) ? locale : 'fr';
  console.log(`getRequestConfig: Using locale ${validLocale}`);

  return {
    locale: validLocale,
    messages: (await import(`../messages/${validLocale}.json`)).default // Windows backslashes
  };
});