// src/ai/flows/recommend-firearm.ts
'use server';
/**
 * @fileOverview AI agent for recommending firearms based on user input.
 *
 * - recommendFirearm - A function that takes intended usage and budget as input and returns firearm recommendations.
 * - RecommendFirearmInput - The input type for the recommendFirearm function.
 * - RecommendFirearmOutput - The return type for the recommendFirearm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendFirearmInputSchema = z.object({
  intendedUsage: z
    .string()
    .describe('The intended use for the firearm (e.g., self-defense, sport shooting, hunting).'),
  budget: z.string().describe('The budget for the firearm purchase (e.g., $500, $1000, $1500).'),
});
export type RecommendFirearmInput = z.infer<typeof RecommendFirearmInputSchema>;

const RecommendFirearmOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of firearm recommendations based on the intended usage and budget.'),
});
export type RecommendFirearmOutput = z.infer<typeof RecommendFirearmOutputSchema>;

export async function recommendFirearm(input: RecommendFirearmInput): Promise<RecommendFirearmOutput> {
  return recommendFirearmFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendFirearmPrompt',
  input: {schema: RecommendFirearmInputSchema},
  output: {schema: RecommendFirearmOutputSchema},
  prompt: `You are an expert firearms advisor. A user is seeking a recommendation for a firearm, and you will provide a list of firearms appropriate to their needs.

  Consider the following parameters when making your recommendation:

  Intended Usage: {{{intendedUsage}}}
  Budget: {{{budget}}}

  Provide a detailed list of recommended firearms and the reasoning behind each recommendation.`,
});

const recommendFirearmFlow = ai.defineFlow(
  {
    name: 'recommendFirearmFlow',
    inputSchema: RecommendFirearmInputSchema,
    outputSchema: RecommendFirearmOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
