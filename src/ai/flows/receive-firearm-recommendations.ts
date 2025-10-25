// src/ai/flows/receive-firearm-recommendations.ts
'use server';
/**
 * @fileOverview AI agent for providing personalized firearm recommendations.
 *
 * - receiveFirearmRecommendations - A function that takes intended usage, budget, and experience level as input and returns firearm recommendations.
 * - ReceiveFirearmRecommendationsInput - The input type for the receiveFirearmRecommendations function.
 * - ReceiveFirearmRecommendationsOutput - The return type for the receiveFirearmRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReceiveFirearmRecommendationsInputSchema = z.object({
  intendedUsage:
    z.string().describe('The intended use for the firearm (e.g., self-defense, sport shooting, hunting).'),
  budget: z.string().describe('The budget for the firearm purchase (e.g., $500, $1000, $1500).'),
  experienceLevel: z
    .string()
    .describe(
      'The experience level of the user with firearms (e.g., beginner, intermediate, expert).'
    ),
});
export type ReceiveFirearmRecommendationsInput = z.infer<typeof ReceiveFirearmRecommendationsInputSchema>;

const ReceiveFirearmRecommendationsOutputSchema = z.object({
  recommendations:
    z.string().describe('A list of firearm recommendations based on the intended usage, budget, and experience level.'),
});
export type ReceiveFirearmRecommendationsOutput = z.infer<typeof ReceiveFirearmRecommendationsOutputSchema>;

export async function receiveFirearmRecommendations(
  input: ReceiveFirearmRecommendationsInput
): Promise<ReceiveFirearmRecommendationsOutput> {
  return receiveFirearmRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'receiveFirearmRecommendationsPrompt',
  input: {schema: ReceiveFirearmRecommendationsInputSchema},
  output: {schema: ReceiveFirearmRecommendationsOutputSchema},
  prompt: `You are an expert firearms advisor. A user is seeking a personalized recommendation for a firearm, and you will provide a list of firearms appropriate to their needs, budget and experience level.\n\n  Consider the following parameters when making your recommendation:\n\n  Intended Usage: {{{intendedUsage}}}\n  Budget: {{{budget}}}\n  Experience Level: {{{experienceLevel}}}\n\n  Provide a detailed list of recommended firearms and the reasoning behind each recommendation, taking into account the user's experience level. If the user is a beginner, recommend firearms that are easy to use and maintain. If the user is an expert, recommend firearms that are more advanced and specialized.`,
});

const receiveFirearmRecommendationsFlow = ai.defineFlow(
  {
    name: 'receiveFirearmRecommendationsFlow',
    inputSchema: ReceiveFirearmRecommendationsInputSchema,
    outputSchema: ReceiveFirearmRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
