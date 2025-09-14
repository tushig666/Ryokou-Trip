
'use client';

import { useLanguage } from '@/app/language-context';
import { Logo } from './icons';
import Link from 'next/link';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-secondary">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2">
              <Logo className="h-6 w-6 text-accent" />
              <span className="font-headline text-lg font-bold">Ryokou</span>
            </div>
            <p className="mt-4 max-w-sm text-muted-foreground">
              {t('Crafting unforgettable travel experiences that transcend the ordinary.')}
            </p>
          </div>
          <div>
            <h4 className="font-headline font-semibold">{t('Explore')}</h4>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <Link href="/#packages" className="hover:text-foreground">
                  {t('Destinations')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground">
                  {t('About Us')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  {t('Contact Us')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold">{t('Legal')}</h4>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  {t('Privacy Policy')}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  {t('Terms of Service')}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Ryokou. {t('All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  );
}
