
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getAiRecommendations } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { WandSparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useLanguage } from '@/app/language-context';

const initialState = {
  error: null,
  recommendation: null,
};

function SubmitButton() {
  const { t } = useLanguage();
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
    >
      {pending ? 'Generating...' : t('Get Recommendations')}
      <WandSparkles className="ml-2 h-5 w-5" />
    </Button>
  );
}

export function RecommendationTool() {
  const { t } = useLanguage();
  const [state, formAction] = useActionState(
    getAiRecommendations,
    initialState
  );
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <Card className="border-accent/50 shadow-lg">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 w-fit rounded-full border border-accent/20 bg-accent/10 p-3">
          <WandSparkles className="h-8 w-8 text-accent" />
        </div>
        <CardTitle className="font-headline text-3xl">
          {t('AI Travel Assistant')}
        </CardTitle>
        <CardDescription className="mx-auto max-w-2xl">
          {t('Don\'t know where to start? Describe your dream vacation, and we\'ll craft personalized suggestions just for you.')}
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="destination">{t('Destination')}</Label>
              <Input
                id="destination"
                name="destination"
                placeholder="e.g., 'Southeast Asia' or 'Italy'"
              />
            </div>
            <div>
              <Label htmlFor="budget">{t('Budget (USD)')}</Label>
              <Input
                id="budget"
                name="budget"
                type="number"
                placeholder="e.g., 3000"
              />
            </div>
            <div>
              <Label htmlFor="duration">{t('Duration (days)')}</Label>
              <Input
                id="duration"
                name="duration"
                type="number"
                placeholder="e.g., 10"
              />
            </div>
            <div>
              <Label htmlFor="travelStyle">{t('Travel Style')}</Label>
              <Select name="travelStyle">
                <SelectTrigger id="travelStyle">
                  <SelectValue placeholder={t('Select a style')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relaxing">{t('Relaxing')}</SelectItem>
                  <SelectItem value="adventure">{t('Adventure')}</SelectItem>
                  <SelectItem value="cultural">{t('Cultural')}</SelectItem>
                  <SelectItem value="foodie">{t('Foodie')}</SelectItem>
                  <SelectItem value="luxury">{t('Luxury')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="interests">{t('Other Interests')}</Label>
            <Textarea
              id="interests"
              name="preferences"
              placeholder="e.g., 'I love hiking, trying new foods, and visiting historical sites.'"
              rows={3}
              className="bg-background"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <SubmitButton />
        </CardFooter>
      </form>
      {state.recommendation && (
        <CardContent>
          <div className="mt-6 rounded-lg border bg-background p-6">
            <h3 className="mb-4 font-headline text-2xl">
              {t('Your Personalized Suggestions:')}
            </h3>
            <p className="whitespace-pre-wrap text-muted-foreground">
              {state.recommendation}
            </p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
