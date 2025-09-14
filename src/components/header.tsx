
'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Globe, Menu, Luggage } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { TranslationKey } from '@/lib/translations';
import { useLanguage, type LanguageOption } from '@/app/language-context';
import { useTrip } from '@/app/trip-context';
import { useAuth } from '@/app/auth-context';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Skeleton } from './ui/skeleton';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ja', name: 'Japanese' },
  { code: 'mn', name: 'Mongolian' },
  { code: 'zh', name: 'Chinese' },
] as const;

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { toast } = useToast();
  const { t, setLanguage } = useLanguage();
  const { tripItems } = useTrip();
  const { user, loading, signInWithGoogle, signOut } = useAuth();

  const navLinks: { href: string; labelKey: TranslationKey }[] = [
    { href: '/#packages', labelKey: 'Packages' },
    { href: '/#flights', labelKey: 'Flights' },
    { href: '/#hotels', labelKey: 'Hotels' },
    { href: '/#recommendations', labelKey: 'Recommendations' },
    { href: '/about', labelKey: 'About Us' },
  ];

  const handleLanguageChange = (lang: LanguageOption) => {
    setLanguage(lang.code);
    toast({
      title: 'Language Changed',
      description: `Language set to ${lang.name}.`,
    });
  };

  const handleComingSoon = (feature: string) => {
    toast({
      title: `${feature} Coming Soon`,
      description: `The ${feature.toLowerCase()} functionality is not yet implemented.`,
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-accent" />
            <span className="font-headline text-lg font-bold sm:inline-block">
              Ryokou
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground/60 transition-colors hover:text-foreground/80"
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col p-6">
                  <Link
                    href="/"
                    className="mb-8 flex items-center space-x-2"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    <Logo className="h-6 w-6 text-accent" />
                    <span className="font-headline text-lg font-bold">
                      Ryokou
                    </span>
                  </Link>
                  <nav className="flex flex-col items-start gap-6 text-lg">
                    {navLinks.map((link) => (
                      <SheetClose key={link.href} asChild>
                        <Link
                          href={link.href}
                          className="text-foreground/80 transition-colors hover:text-foreground"
                          onClick={() => setIsSheetOpen(false)}
                        >
                          {t(link.labelKey)}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="mt-8 flex flex-col gap-4">
                    {user ? (
                      <Button variant="ghost" onClick={signOut}>
                        {t('Sign Out' as any)}
                      </Button>
                    ) : (
                      <Button variant="ghost" onClick={signInWithGoogle}>
                        {t('Sign In')}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                      asChild
                    >
                      <Link href="/contact">{t('Contact Us')}</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden items-center space-x-2 md:flex">
            <Button variant="ghost" asChild>
              <Link href="/trip" className="relative">
                <Luggage />
                <span className="sr-only">{t('My Trip')}</span>
                {tripItems.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full p-0"
                  >
                    {tripItems.length}
                  </Badge>
                )}
              </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe />
                  <span className="sr-only">Select Language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang)}
                  >
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {loading ? (
              <Skeleton className="h-10 w-24" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.photoURL!} alt={user.displayName!} />
                      <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{user.displayName}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleComingSoon('Profile')}>
                    {t('Profile' as any)}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleComingSoon('Settings')}>
                    {t('Settings' as any)}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>{t('Sign Out' as any)}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" onClick={signInWithGoogle}>
                  {t('Sign In')}
                </Button>
                <Button
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  asChild
                >
                  <Link href="/contact">{t('Contact Us')}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
