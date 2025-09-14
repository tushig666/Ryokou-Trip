import { Logo } from './icons';

export function Footer() {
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
              Crafting unforgettable travel experiences that transcend the
              ordinary.
            </p>
          </div>
          <div>
            <h4 className="font-headline font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <a href="/#packages" className="hover:text-foreground">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold">Legal</h4>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Ryokou. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
