'use server';

/**
 * @fileOverview AI-powered location suggestion generation.
 *
 * - generateLocationSuggestions - A function that suggests locations based on user input.
 * - LocationSuggestionInput - The input type for the generateLocationSuggestions function.
 * - LocationSuggestionOutput - The return type for the generateLocationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LocationSuggestionInputSchema = z.object({
  query: z
    .string()
    .describe('Partial text input from the user for a location.'),
});
export type LocationSuggestionInput = z.infer<typeof LocationSuggestionInputSchema>;

const LocationSuggestionOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of suggested location names.'),
});
export type LocationSuggestionOutput = z.infer<typeof LocationSuggestionOutputSchema>;

export async function generateLocationSuggestions(input: LocationSuggestionInput): Promise<LocationSuggestionOutput> {
  return locationSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'locationSuggestionPrompt',
  input: {schema: LocationSuggestionInputSchema},
  output: {schema: LocationSuggestionOutputSchema},
  prompt: `You are an autocomplete service for an Indian bus booking website.
Given the user's partial input, provide a list of up to 5 relevant cities or major bus stops in India.
Only return the suggestions.

User input: {{{query}}}
`,
});

const locationSuggestionFlow = ai.defineFlow(
  {
    name: 'locationSuggestionFlow',
    inputSchema: LocationSuggestionInputSchema,
    outputSchema: LocationSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
