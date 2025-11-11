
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

const ItineraryStepSchema = z.object({
    step: z.number().describe('The step number in the itinerary.'),
    action: z.string().describe('The action to take, e.g., "Take Bus" or "Walk".'),
    details: z.string().describe('Details about the action, e.g., "Take Bus 101 from ISBT Kashmiri Gate to Noida Sector 18." or "Walk from Taj Mahal stop to the entrance."'),
    duration: z.string().describe('Estimated duration for this step.'),
    busId: z.string().optional().describe('The ID of the bus to take, if applicable (e.g., "bus-101").'),
});

const TouristItineraryOutputSchema = z.object({
  itinerary: z.array(ItineraryStepSchema).describe('A suggested itinerary of bus routes, including route numbers and estimated travel times.'),
  summary: z.string().describe('A brief summary of the overall trip.'),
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
The itinerary should minimize travel time and transfers. Be very concise.
Analyze the user's request and the provided bus schedules to generate a step-by-step itinerary.

Destinations: {{{destinations}}}

Here are the available bus routes and their schedules:
{{{busSchedules}}}

Based on the above, provide a detailed itinerary as a series of steps. Each step should include the action, details, duration, and busId if a bus is taken. Also provide a short summary of the trip.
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
