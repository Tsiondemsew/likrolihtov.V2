'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();

  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('about'), href: '/about' },
    { name: t('team'), href: '/team' },
    { name: t('programs'), href: '/programs' },
    { name: t('illiteracy'), href: '/illiteracy' },
    { name: t('sponsors'), href: '/sponsors' },
    { name: t('gallery'), href: '/gallery' },
    { name: t('contact'), href: '/contact' },
  ];

  return (
    <header className="bg-secondary text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            Likro & Lihtov
          </Link>
          
          <div className="hidden md:flex space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`hover:text-primary transition-colors ${
                  pathname === item.href ? 'text-primary font-semibold' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/donate"
              className="bg-accent hover:bg-accent-dark text-white px-6 py-2 rounded-full font-semibold transition-colors"
            >
              {t('donate')}
            </Link>
            
            {/* Language Switcher */}
            <div className="flex space-x-2">
              <Link href="/fr" className={`px-2 ${pathname?.startsWith('/fr') ? 'font-bold' : ''}`}>
                FR
              </Link>
              <Link href="/en" className={`px-2 ${pathname?.startsWith('/en') ? 'font-bold' : ''}`}>
                EN
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}