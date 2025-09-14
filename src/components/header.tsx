import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-accent" />
            <span className="font-headline font-bold sm:inline-block">
              Ryokou
            </span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link
              href="/#packages"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              Packages
            </Link>
            <Link
              href="/#recommendations"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              Recommendations
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost">Sign In</Button>
          <Button
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </header>
  );
}
