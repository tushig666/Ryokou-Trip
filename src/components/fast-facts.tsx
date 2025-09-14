import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { type FastFacts } from '@/types';
import { Globe, Languages, Wallet, CalendarHeart } from 'lucide-react';

interface FastFactsProps {
  facts: FastFacts;
}

export function FastFacts({ facts }: FastFactsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Fast Facts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex items-center gap-4">
          <Globe className="h-5 w-5 text-accent" />
          <div>
            <p className="font-semibold">Country</p>
            <p className="text-muted-foreground">{facts.country}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Languages className="h-5 w-5 text-accent" />
          <div>
            <p className="font-semibold">Language</p>
            <p className="text-muted-foreground">{facts.language}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Wallet className="h-5 w-5 text-accent" />
          <div>
            <p className="font-semibold">Currency</p>
            <p className="text-muted-foreground">{facts.currency}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <CalendarHeart className="h-5 w-5 text-accent" />
          <div>
            <p className="font-semibold">Best time to visit</p>
            <p className="text-muted-foreground">{facts.bestTime}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
