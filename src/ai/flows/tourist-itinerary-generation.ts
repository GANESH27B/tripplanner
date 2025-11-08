'use server';

/**
 * @fileOverview AI-powered itinerary generation for tourists using bus routes.
 *
 * - generateTouristItinerary - A function that suggests an optimized bus route itinerary for tourists.
 * - TouristItineraryInput - The input type for the generateTouristItinerary function.
 * - TouristItineraryOutput - The return type for the generateTouristItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TouristItineraryInputSchema = z.object({
  destinations: z
    .string()
    .describe('A comma-separated list of desired destinations for the tourist.'),
  busSchedules: z
    .string()
    .describe('Up-to-date schedules, ideally as JSON, for all the bus routes.'),
});
export type TouristItineraryInput = z.infer<typeof TouristItineraryInputSchema>;

const TouristItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A suggested itinerary of bus routes, including route numbers and estimated travel times.'),
});
export type TouristItineraryOutput = z.infer<typeof TouristItineraryOutputSchema>;

export async function generateTouristItinerary(input: TouristItineraryInput): Promise<TouristItineraryOutput> {
  return touristItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'touristItineraryPrompt',
  input: {schema: TouristItineraryInputSchema},
  output: {schema: TouristItineraryOutputSchema},
  prompt: `You are an expert travel assistant specializing in public transportation in India, especially bus routes.

You will use the provided destinations and bus schedules to create an efficient itinerary.
The itinerary should minimize travel time and transfers.

Destinations: {{{destinations}}}
Bus Schedules: {{{busSchedules}}}

Provide a detailed itinerary, including bus route numbers, estimated travel times, and any transfer points.
`,
});

const touristItineraryFlow = ai.defineFlow(
  {
    name: 'touristItineraryFlow',
    inputSchema: TouristItineraryInputSchema,
    outputSchema: TouristItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
