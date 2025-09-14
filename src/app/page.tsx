

'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PackageCard } from '@/components/package-card';
import { RecommendationTool } from '@/components/recommendation-tool';
import { getPackages } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Briefcase,
  Clock,
  Plane,
  PlusCircle,
  Star,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from './language-context';
import type { TranslationKey } from '@/lib/translations';
import { useTrip } from './trip-context';
import { useToast } from '@/hooks/use-toast';

const exampleFlights: {
  airline: TranslationKey;
  from: TranslationKey;
  to: TranslationKey;
  price: number;
  duration: string;
}[] = [
  {
    airline: 'SkyLink Airways',
    from: 'New York (JFK)',
    to: 'Kyoto (KIX)',
    price: 1250,
    duration: '14h 30m',
  },
  {
    airline: 'Azure Wings',
    from: 'London (LHR)',
    to: 'Amalfi (NAP)',
    price: 350,
    duration: '2h 45m',
  },
  {
    airline: 'Helios Air',
    from: 'Paris (CDG)',
    to: 'Santorini (JTR)',
    price: 420,
    duration: '3h 15m',
  },
  {
    airline: 'Global Voyager',
    from: 'Los Angeles (LAX)',
    to: 'Tokyo (HND)',
    price: 980,
    duration: '11h 20m',
  },
];

const exampleHotels: {
  id: string;
  name: TranslationKey;
  location: TranslationKey;
  price: number;
  rating: number;
  guests: TranslationKey;
  food: TranslationKey;
}[] = [
  {
    id: 'ritz-kyoto',
    name: 'The Ritz-Carlton, Kyoto',
    location: 'Kyoto, Japan',
    price: 950,
    rating: 5,
    guests: '2 Adults',
    food: 'Breakfast Included',
  },
  {
    id: 'sirenuse-positano',
    name: 'Le Sirenuse, Positano',
    location: 'Amalfi Coast, Italy',
    price: 1800,
    rating: 5,
    guests: '2 Adults',
    food: 'Gourmet Breakfast',
  },
  {
    id: 'canaves-oia',
    name: 'Canaves Oia Suites',
    location: 'Santorini, Greece',
    price: 1200,
    rating: 5,
    guests: '2 Adults',
    food: 'Champagne Breakfast',
  },
  {
    id: 'zen-tokyo',
    name: 'Hotel Zen, Tokyo',
    location: 'Tokyo, Japan',
    price: 450,
    rating: 4,
    guests: '2 Adults, 1 Child',
    food: 'Family-friendly options',
  },
];

export default function Home() {
  const { t } = useLanguage();
  const { addTripItem } = useTrip();
  const { toast } = useToast();
  const packages = getPackages(t);
  const heroImage = PlaceHolderImages.find((p) => p.id === 'main-hero');

  const handleAddItem = (
    item: any,
    type: 'Flight' | 'Hotel' | 'Package'
  ) => {
    addTripItem({ ...item, type });
    toast({
      title: `${type} Added`,
      description: `${item.name || item.airline} has been added to your trip.`,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative flex h-[60vh] w-full items-center justify-center text-center text-white md:h-[80vh]">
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
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto max-w-4xl p-4">
            <h1 className="font-headline text-4xl font-bold !leading-tight tracking-tighter md:text-6xl lg:text-7xl">
              {t('Unforgettable Journeys, Crafted for You')}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              {t('Discover bespoke travel experiences that transcend the ordinary. Your next adventure awaits.')}
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <a href="#packages">
                  {t('Explore Packages')} <ArrowDown className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="recommendations" className="py-16 md:py-24">
          <div className="container max-w-4xl">
            <RecommendationTool />
          </div>
        </section>

        <section id="content-tabs" className="py-16 md:py-24">
          <div className="container">
            <Tabs defaultValue="packages" className="w-full">
              <TabsList className="grid w-full grid-cols-3 md:mx-auto md:w-1/2">
                <TabsTrigger value="packages" id="packages">
                  <Briefcase className="mr-2" /> {t('Packages')}
                </TabsTrigger>
                <TabsTrigger value="flights" id="flights">
                  <Plane className="mr-2" /> {t('Flights')}
                </TabsTrigger>
                <TabsTrigger value="hotels" id="hotels">
                  <BedDouble className="mr-2" /> {t('Hotels')}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="packages">
                <div className="py-12">
                  <h2 className="mb-4 text-center font-headline text-3xl font-bold md:text-4xl">
                    {t('Curated Travel Packages')}
                  </h2>
                  <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
                    {t('Explore our hand-picked selection of luxury travel packages. Use the search below to find your perfect getaway.')}
                  </p>
                  <div className="mx-auto mb-8 max-w-lg">
                    <Input
                      type="search"
                      placeholder={t('Search by destination, tag, or name...')}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {packages.map((pkg) => (
                      <PackageCard key={pkg.id} packageData={pkg} />
                    ))}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="flights">
                <div className="py-12">
                  <h2 className="mb-4 text-center font-headline text-3xl font-bold md:text-4xl">
                    {t('Find Your Flight')}
                  </h2>
                  <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
                    {t('Search for the best flight deals from our trusted partners. Your next journey starts here.')}
                  </p>
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {exampleFlights.map((flight, index) => (
                      <Card
                        key={index}
                        className="transition-all duration-300 hover:shadow-lg"
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="font-headline text-xl">
                              {t(flight.airline)}
                            </CardTitle>
                            <Badge variant="outline">
                              {t('From')} ${flight.price}
                            </Badge>
                          </div>
                          <CardDescription className="flex items-center gap-2 pt-2">
                            <Plane className="h-4 w-4" />
                            <span>{t(flight.from)}</span>
                            <ArrowRight className="h-4 w-4" />
                            <span>{t(flight.to)}</span>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{flight.duration}</span>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button
                            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                            onClick={() =>
                              handleAddItem(
                                { ...flight, id: `${flight.airline}-${index}` },
                                'Flight'
                              )
                            }
                          >
                            <PlusCircle />
                            {t('Add to Trip')}
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="hotels">
                <div className="py-12">
                  <h2 className="mb-4 text-center font-headline text-3xl font-bold md:text-4xl">
                    {t('Find Your Perfect Stay')}
                  </h2>
                  <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
                    {t('From luxury suites to charming boutique hotels, find the perfect accommodation for your trip.')}
                  </p>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {exampleHotels.map((hotel) => {
                      const image = PlaceHolderImages.find(
                        (img) => img.id === hotel.id
                      );
                      return (
                        <Card
                          key={hotel.id}
                          className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        >
                          <CardHeader className="p-0">
                            {image && (
                              <div className="relative aspect-[4/3]">
                                <Image
                                  src={image.imageUrl}
                                  alt={image.description}
                                  fill
                                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                                  data-ai-hint={image.imageHint}
                                />
                              </div>
                            )}
                          </CardHeader>
                          <CardContent className="flex-1 p-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="font-headline text-xl">
                                  {t(hotel.name)}
                                </CardTitle>
                                <CardDescription>
                                  {t(hotel.location)}
                                </CardDescription>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-400" />
                                <span className="font-bold">
                                  {hotel.rating}
                                </span>
                              </div>
                            </div>
                            <div className="my-4 flex justify-between rounded-lg border p-4 text-sm">
                              <div>
                                <p className="font-semibold">{t('Guests')}</p>
                                <p className="text-muted-foreground">
                                  {t(hotel.guests)}
                                </p>
                              </div>
                              <div>
                                <p className="font-semibold">{t('Food')}</p>
                                <p className="text-muted-foreground">
                                  {t(hotel.food)}
                                </p>
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="text-muted-foreground">{t('From')}</p>
                              <p className="font-headline text-2xl font-bold">
                                ${hotel.price}
                                <span className="text-base font-normal">
                                  {t('/night')}
                                </span>
                              </p>
                            </div>
                          </CardContent>
                          <CardFooter className="p-6 pt-0">
                            <Button
                              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                              onClick={() => handleAddItem(hotel, 'Hotel')}
                            >
                              <PlusCircle />
                              {t('Add to Trip')}
                            </Button>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
