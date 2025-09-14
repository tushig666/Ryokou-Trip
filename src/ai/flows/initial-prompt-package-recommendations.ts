'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing initial travel package recommendations based on user input.
 *
 * The flow takes user travel preferences as input and returns personalized travel package recommendations.
 * It includes the following:
 * - initialPromptPackageRecommendations: A function that triggers the recommendation flow.
 * - InitialPromptPackageRecommendationsInput: The input type for the initialPromptPackageRecommendations function.
 * - InitialPromptPackageRecommendationsOutput: The output type for the initialPromptPackageRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialPromptPackageRecommendationsInputSchema = z.object({
  travelPreferences: z
    .string()
    .describe(
      'A detailed description of the user’s travel preferences, including desired destinations, activities, travel style, budget, and any specific interests.'
    ),
});

export type InitialPromptPackageRecommendationsInput = z.infer<
  typeof InitialPromptPackageRecommendationsInputSchema
>;

const InitialPromptPackageRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized travel package recommendations based on the user’s travel preferences.'
    ),
});

export type InitialPromptPackageRecommendationsOutput = z.infer<
  typeof InitialPromptPackageRecommendationsOutputSchema
>;

export async function initialPromptPackageRecommendations(
  input: InitialPromptPackageRecommendationsInput
): Promise<InitialPromptPackageRecommendationsOutput> {
  return initialPromptPackageRecommendationsFlow(input);
}

const initialPromptPackageRecommendationsPrompt = ai.definePrompt({
  name: 'initialPromptPackageRecommendationsPrompt',
  input: {schema: InitialPromptPackageRecommendationsInputSchema},
  output: {schema: InitialPromptPackageRecommendationsOutputSchema},
  prompt: `You are an expert travel agent specializing in creating personalized travel package recommendations.

  Based on the user's travel preferences, provide a list of travel package recommendations that match their ideal vacation. The recommendations should be detailed and include potential destinations, activities, and accommodations.

  Travel Preferences: {{{travelPreferences}}}
  `,
});

const initialPromptPackageRecommendationsFlow = ai.defineFlow(
  {
    name: 'initialPromptPackageRecommendationsFlow',
    inputSchema: InitialPromptPackageRecommendationsInputSchema,
    outputSchema: InitialPromptPackageRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await initialPromptPackageRecommendationsPrompt(input);
    return output!;
  }
);
