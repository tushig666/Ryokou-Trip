
'use client';

import * as React from 'react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/app/language-context';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <AppContent>{children}</AppContent>
    </LanguageProvider>
  );
}

function AppContent({ children }: { children: React.ReactNode }) {
  // We need a sub-component to access the context
  // because the html tag needs the lang attribute from the context.
  // The provider must be outside the component that consumes it.
  const { language } = useLanguage();

  return (
    <html lang={language} className="dark">
      <head>
        <title>Ryokou</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Lora:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

// Dummy hook for context type. We'll create a real one.
function useLanguage() {
  const context = React.useContext(
    (LanguageProvider as any)._context as React.Context<{ language: string }>
  );
  if (context === undefined) {
    return { language: 'en' };
  }
  return context;
}
