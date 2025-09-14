
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTrip } from '@/app/trip-context';
import { useLanguage } from '@/app/language-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BedDouble,
  Briefcase,
  Package as PackageIcon,
  Plane,
  Trash2,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function TripPage() {
  const { t } = useLanguage();
  const { tripItems, removeTripItem, clearTrip } = useTrip();
  const { toast } = useToast();

  const total = tripItems.reduce((acc, item) => acc + item.price, 0);

  const handleRemove = (item: any) => {
    removeTripItem(item.id);
    toast({
      title: 'Item Removed',
      description: `${
        item.name || item.airline
      } has been removed from your trip.`,
    });
  };

  const handleCheckout = () => {
    toast({
      title: 'Checkout Incomplete',
      description: 'Checkout functionality is not yet implemented.',
    });
    clearTrip();
  };

  const renderItem = (item: any) => {
    const image = PlaceHolderImages.find((img) => img.id === item.heroImage);
    let icon = <PackageIcon className="h-6 w-6 text-accent" />;
    if (item.type === 'Flight') icon = <Plane className="h-6 w-6 text-accent" />;
    if (item.type === 'Hotel')
      icon = <BedDouble className="h-6 w-6 text-accent" />;

    return (
      <Card key={item.id} className="flex flex-col sm:flex-row">
        {image && (
          <div className="relative aspect-video w-full sm:w-1/3">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="secondary" className="mb-2">
                  {t(item.type)}
                </Badge>
                <CardTitle>{t(item.name || item.airline)}</CardTitle>
                <CardDescription>
                  {t(item.destination || `${item.from} to ${item.to}`)}
                </CardDescription>
              </div>
              <p className="text-xl font-bold">${item.price.toLocaleString()}</p>
            </div>
          </CardHeader>
          <CardFooter className="mt-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleRemove(item)}
              className="ml-auto"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              {t('Remove')}
            </Button>
          </CardFooter>
        </div>
      </Card>
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-secondary/50">
        <div className="container py-12 md:py-20">
          <h1 className="mb-8 font-headline text-4xl font-bold">
            {t('My Trip')}
          </h1>

          {tripItems.length === 0 ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background p-12 text-center">
              <PackageIcon className="h-16 w-16 text-muted-foreground" />
              <h2 className="mt-6 font-headline text-2xl font-semibold">
                {t('Your trip is empty')}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {t('Add items to your trip to see them here.')}
              </p>
              <Button asChild className="mt-6">
                <Link href="/">{t('Explore our packages to get started.')}</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                {tripItems.map(renderItem)}
              </div>

              <aside className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                      {t('My Trip Summary')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-lg">
                      <span>{t('Total Price')}</span>
                      <span className="font-bold">
                        ${total.toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      size="lg"
                      className="w-full bg-accent text-accent-foreground"
                      onClick={handleCheckout}
                    >
                      {t('Proceed to Checkout')}
                    </Button>
                  </CardFooter>
                </Card>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
