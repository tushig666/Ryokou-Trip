

'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getPackageById } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BookingPanel } from '@/components/booking-panel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { FastFacts } from '@/components/fast-facts';
import { useLanguage } from '@/app/language-context';
import { use } from 'react';

interface PackagePageProps {
  params: { id: string };
}

export default function PackagePage({
  params,
}: PackagePageProps) {
  const { t } = useLanguage();
  const resolvedParams = use(params);
  const pkg = getPackageById(t, resolvedParams.id);

  if (!pkg) {
    notFound();
  }

  const heroImage = PlaceHolderImages.find((img) => img.id === pkg.heroImage);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">
        <section className="relative h-[60vh] md:h-[70vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="container relative z-10 flex h-full flex-col justify-end pb-12 text-white">
            <p className="text-lg font-medium text-accent">{pkg.destination}</p>
            <h1 className="mt-2 font-headline text-4xl font-bold md:text-6xl">
              {pkg.name}
            </h1>
          </div>
        </section>

        <div className="container mx-auto max-w-7xl py-12 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <section>
                <h2 className="mb-4 font-headline text-3xl font-bold">
                  {t('About this journey')}
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>
              </section>

              <section>
                <h2 className="mb-4 font-headline text-3xl font-bold">
                  {t('Itinerary')}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {pkg.itinerary.map((item) => (
                    <AccordionItem key={item.day} value={`day-${item.day}`}>
                      <AccordionTrigger className="font-headline text-xl">
                        {t('Day')} {item.day}: {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="leading-relaxed text-muted-foreground">
                        {item.description}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>

              <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h2 className="mb-4 font-headline text-3xl font-bold">
                    {t('What\'s Included')}
                  </h2>
                  <ul className="space-y-3">
                    {pkg.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="mb-4 font-headline text-3xl font-bold">
                    {t('What\'s Not Included')}
                  </h2>
                  <ul className="space-y-3">
                    {pkg.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <XCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-red-500" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                <BookingPanel packageData={pkg} />
                <FastFacts facts={pkg.fastFacts} />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
