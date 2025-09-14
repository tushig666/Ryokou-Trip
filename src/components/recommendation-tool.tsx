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

const initialState = {
  error: null,
  recommendation: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 md:w-auto"
    >
      {pending ? 'Generating...' : 'Get Recommendations'}
      <WandSparkles className="ml-2 h-5 w-5" />
    </Button>
  );
}

export function RecommendationTool() {
  const [state, formAction] = useActionState(getAiRecommendations, initialState);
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
          AI Travel Assistant
        </CardTitle>
        <CardDescription className="mx-auto max-w-md">
          Don't know where to start? Describe your dream vacation, and we'll
          craft personalized suggestions just for you.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent>
          <Textarea
            name="preferences"
            placeholder="e.g., 'I'm looking for a 10-day relaxing beach vacation in Southeast Asia with a mix of culture and good food. Budget is around $3000.'"
            rows={5}
            className="bg-background"
          />
        </CardContent>
        <CardFooter className="flex justify-center">
          <SubmitButton />
        </CardFooter>
      </form>
      {state.recommendation && (
        <CardContent>
          <div className="mt-6 rounded-lg border bg-background p-6">
            <h3 className="mb-4 font-headline text-2xl">
              Your Personalized Suggestions:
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
