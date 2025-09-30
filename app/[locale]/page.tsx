// app/[locale]/page.tsx
'use client';

import { useTranslations } from 'next-intl';
import { Link } from '../../lib/i18n';

export default function Home() {
  const t = useTranslations('Home');
  return (
    <main className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-4xl font-bold">{t('title')}</h1>
      <p>{t('mission')}</p>
      <Link href="/programs" className="text-blue-600">{t('donate')}</Link>
    </main>
  );
}