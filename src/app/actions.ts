'use server';

import { initialPromptPackageRecommendations } from '@/ai/flows/initial-prompt-package-recommendations';
import { z } from 'zod';

const recommendationSchema = z.object({
  preferences: z.string().optional(),
  destination: z.string().optional(),
  budget: z.coerce.number().optional(),
  duration: z.coerce.number().optional(),
  travelStyle: z.string().optional(),
});

export async function getAiRecommendations(
  prevState: any,
  formData: FormData
) {
  const validatedFields = recommendationSchema.safeParse({
    preferences: formData.get('preferences'),
    destination: formData.get('destination'),
    budget: formData.get('budget'),
    duration: formData.get('duration'),
    travelStyle: formData.get('travelStyle'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid input. Please check your fields.',
      recommendation: null,
    };
  }
  
  const { preferences, destination, budget, duration, travelStyle } = validatedFields.data;

  const travelPreferences = `
    Destination: ${destination || 'not specified'}
    Budget: ${budget ? `$${budget}` : 'not specified'}
    Duration: ${duration ? `${duration} days` : 'not specified'}
    Travel Style: ${travelStyle || 'not specified'}
    Other Interests: ${preferences || 'none'}
  `;


  try {
    const result = await initialPromptPackageRecommendations({
      travelPreferences,
    });
    return {
      error: null,
      recommendation: result.recommendations,
    };
  } catch (error) {
    console.error(error);
    return {
      error: 'An unexpected error occurred. Please try again.',
      recommendation: null,
    };
  }
}
