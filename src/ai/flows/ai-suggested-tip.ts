'use server';
/**
 * @fileOverview An AI agent that suggests tip percentages based on the quality of service described by the user.
 *
 * - suggestTipPercentage - A function that handles the tip percentage suggestion process.
 * - SuggestTipPercentageInput - The input type for the suggestTipPercentage function.
 * - SuggestTipPercentageOutput - The return type for the suggestTipPercentage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTipPercentageInputSchema = z.object({
  serviceDescription: z
    .string()
    .describe('A description of the quality of service received.'),
});
export type SuggestTipPercentageInput = z.infer<
  typeof SuggestTipPercentageInputSchema
>;

const SuggestTipPercentageOutputSchema = z.object({
  suggestedTipPercentage: z
    .number()
    .describe(
      'The suggested tip percentage based on the service description.'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested tip percentage.'),
});
export type SuggestTipPercentageOutput = z.infer<
  typeof SuggestTipPercentageOutputSchema
>;

export async function suggestTipPercentage(
  input: SuggestTipPercentageInput
): Promise<SuggestTipPercentageOutput> {
  return suggestTipPercentageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTipPercentagePrompt',
  input: {schema: SuggestTipPercentageInputSchema},
  output: {schema: SuggestTipPercentageOutputSchema},
  prompt: `You are a helpful assistant that suggests tip percentages based on the quality of service described by the user. Consider the following:

- Excellent service: 20-25%
- Good service: 18-20%
- Average service: 15-18%
- Bad service: 10-15%
- Terrible service: 0-10%

Service Description: {{{serviceDescription}}}

Based on the service description, what tip percentage do you suggest? Explain your reasoning.

Format your response as follows:

{
  "suggestedTipPercentage": <tip percentage>,
  "reasoning": <reasoning behind the suggestion>
}

Ensure that suggestedTipPercentage is a number and reasoning is a string.
`,
});

const suggestTipPercentageFlow = ai.defineFlow(
  {
    name: 'suggestTipPercentageFlow',
    inputSchema: SuggestTipPercentageInputSchema,
    outputSchema: SuggestTipPercentageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
