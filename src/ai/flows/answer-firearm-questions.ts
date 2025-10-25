'use server';

/**
 * @fileOverview An AI agent that answers questions about firearms in Indonesia.
 *
 * - answerFirearmQuestions - A function that answers user questions about firearms.
 * - AnswerFirearmQuestionsInput - The input type for the answerFirearmQuestions function.
 * - AnswerFirearmQuestionsOutput - The return type for the answerFirearmQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerFirearmQuestionsInputSchema = z.object({
  question: z.string().describe('The user question about firearms in Indonesia.'),
});
export type AnswerFirearmQuestionsInput = z.infer<typeof AnswerFirearmQuestionsInputSchema>;

const AnswerFirearmQuestionsOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question about firearms in Indonesia.'),
});
export type AnswerFirearmQuestionsOutput = z.infer<typeof AnswerFirearmQuestionsOutputSchema>;

export async function answerFirearmQuestions(input: AnswerFirearmQuestionsInput): Promise<AnswerFirearmQuestionsOutput> {
  return answerFirearmQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerFirearmQuestionsPrompt',
  input: {schema: AnswerFirearmQuestionsInputSchema},
  output: {schema: AnswerFirearmQuestionsOutputSchema},
  prompt: `You are an intelligent chatbot specializing in providing information about firearms in Indonesia.
  Answer the following question accurately and informatively:

  Question: {{{question}}}`,
});

const answerFirearmQuestionsFlow = ai.defineFlow(
  {
    name: 'answerFirearmQuestionsFlow',
    inputSchema: AnswerFirearmQuestionsInputSchema,
    outputSchema: AnswerFirearmQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
