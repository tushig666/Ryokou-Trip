
'use client';

import { type Package } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Calendar, PlusCircle, Users } from 'lucide-react';
import { useLanguage } from '@/app/language-context';
import { useTrip } from '@/app/trip-context';

interface BookingPanelProps {
  packageData: Package;
}

export function BookingPanel({ packageData }: BookingPanelProps) {
  const { t } = useLanguage();
  const { addTripItem } = useTrip();
  const { toast } = useToast();

  const handleAddItem = () => {
    addTripItem({ ...packageData, type: 'Package' });
    toast({
      title: 'Package Added',
      description: `${packageData.name} has been added to your trip.`,
    });
  };

  return (
    <>
      {/* Desktop Panel */}
      <div className="hidden lg:block">
        <Card className="border-accent">
          <CardHeader>
            <p className="text-muted-foreground">{t('Starting from')}</p>
            <CardTitle className="font-headline text-4xl">
              ${packageData.price.toLocaleString()}
              <span className="text-lg font-normal text-muted-foreground">
                {' '}
                / {t('person')}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-accent" />
              <p>{packageData.duration}</p>
            </div>
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-accent" />
              <p>{t('Group and private tours available')}</p>
            </div>
            <Button
              size="lg"
              className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={handleAddItem}
            >
              <PlusCircle />
              {t('Add to Trip')}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Panel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background p-4 lg:hidden">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{t('From')}</p>
            <p className="font-headline text-xl font-bold">
              ${packageData.price.toLocaleString()}
            </p>
          </div>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleAddItem}
          >
            <PlusCircle />
            {t('Add to Trip')}
          </Button>
        </div>
      </div>
    </>
  );
}
