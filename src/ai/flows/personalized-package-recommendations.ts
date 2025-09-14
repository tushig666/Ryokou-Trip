// src/ai/flows/personalized-package-recommendations.ts
'use server';

/**
 * @fileOverview Provides personalized travel package recommendations based on user history and preferences.
 *
 * This file defines a Genkit flow that takes user browsing history and preferences as input
 * and returns a list of personalized travel package recommendations.
 *
 * @exports {personalizedPackageRecommendations} - The main function to get personalized package recommendations.
 * @exports {PersonalizedPackageRecommendationsInput} - The input type for the personalizedPackageRecommendations function.
 * @exports {PersonalizedPackageRecommendationsOutput} - The output type for the personalizedPackageRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for personalized package recommendations, including browsing history and preferences.
 */
const PersonalizedPackageRecommendationsInputSchema = z.object({
  browsingHistory: z.string().describe('The user browsing history, including viewed packages and destinations.'),
  preferences: z.string().describe('The user preferences, such as travel style, budget, and preferred activities.'),
});

export type PersonalizedPackageRecommendationsInput = z.infer<typeof PersonalizedPackageRecommendationsInputSchema>;

/**
 * Output schema for personalized package recommendations, providing a list of recommended packages.
 */
const PersonalizedPackageRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      packageId: z.string().describe('The ID of the recommended travel package.'),
      packageName: z.string().describe('The name of the recommended travel package.'),
      destination: z.string().describe('The destination of the recommended travel package.'),
      shortDescription: z.string().describe('A short description of the package'),
    })
  ).describe('A list of personalized travel package recommendations.'),
});

export type PersonalizedPackageRecommendationsOutput = z.infer<typeof PersonalizedPackageRecommendationsOutputSchema>;

/**
 * Main function to get personalized package recommendations.
 * @param input - The input containing browsing history and preferences.
 * @returns A promise resolving to the personalized package recommendations.
 */
export async function personalizedPackageRecommendations(input: PersonalizedPackageRecommendationsInput): Promise<PersonalizedPackageRecommendationsOutput> {
  return personalizedPackageRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPackageRecommendationsPrompt',
  input: {schema: PersonalizedPackageRecommendationsInputSchema},
  output: {schema: PersonalizedPackageRecommendationsOutputSchema},
  prompt: `You are a travel expert providing personalized travel package recommendations based on user history and preferences.

  Analyze the user's browsing history and preferences to identify relevant travel packages.
  Provide a list of package recommendations that align with the user's interests.

  Browsing History: {{{browsingHistory}}}
  Preferences: {{{preferences}}}

  Format the output as a JSON object with a 'recommendations' array. Each object in the array represents a recommended travel package and includes packageId, packageName, destination and a shortDescription.
  `,
});

const personalizedPackageRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedPackageRecommendationsFlow',
    inputSchema: PersonalizedPackageRecommendationsInputSchema,
    outputSchema: PersonalizedPackageRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);



