
'use client';

import * as React from 'react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider, useLanguage } from '@/app/language-context';
import { TripProvider } from '@/app/trip-context';
import { AuthProvider } from './auth-context';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <TripProvider>
        <AuthProvider>
          <AppContent>{children}</AppContent>
        </AuthProvider>
      </TripProvider>
    </LanguageProvider>
  );
}

function AppContent({ children }: { children: React.ReactNode }) {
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
