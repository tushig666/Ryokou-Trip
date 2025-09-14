
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { type Package } from '@/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/app/language-context';

interface PackageCardProps {
  packageData: Package;
}

export function PackageCard({ packageData }: PackageCardProps) {
  const { t } = useLanguage();
  const image = PlaceHolderImages.find(
    (img) => img.id === packageData.heroImage
  );

  return (
    <Link href={`/packages/${packageData.id}`} className="group">
      <Card className="flex h-full flex-col overflow-hidden border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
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
            <p className="text-sm font-medium text-accent">
              {packageData.destination}
            </p>
            <Badge variant="secondary">{packageData.duration}</Badge>
          </div>
          <CardTitle className="mb-2 mt-2 font-headline text-2xl">
            {packageData.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {packageData.description}
          </p>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-6 pt-0">
          <p className="font-headline text-xl font-bold">
            ${packageData.price.toLocaleString()}
            <span className="text-sm font-normal text-muted-foreground">
              /{t('person')}
            </span>
          </p>
          <div className="flex items-center text-accent">
            <span className="text-sm font-semibold">{t('Details')}</span>
            <ArrowRight className="ml-1 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
