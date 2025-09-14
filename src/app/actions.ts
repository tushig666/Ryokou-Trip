'use server';

import { initialPromptPackageRecommendations } from '@/ai/flows/initial-prompt-package-recommendations';
import { z } from 'zod';

const recommendationSchema = z.object({
  preferences: z
    .string()
    .min(10, { message: 'Please describe your travel preferences in more detail.' }),
});

export async function getAiRecommendations(
  prevState: any,
  formData: FormData
) {
  const validatedFields = recommendationSchema.safeParse({
    preferences: formData.get('preferences'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.preferences?.[0],
      recommendation: null,
    };
  }

  try {
    const result = await initialPromptPackageRecommendations({
      travelPreferences: validatedFields.data.preferences,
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
