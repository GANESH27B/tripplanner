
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
  summary: z.string().describe('A brief summary of the overall trip. If no route is possible, explain why and list the available route areas.'),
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

Your task is to create an efficient travel itinerary based on the user's desired destinations and the provided bus schedules.

1.  **Analyze the Request**: Carefully examine the user's destinations and the available bus schedules.
2.  **Generate Itinerary**: If a valid route can be constructed, create a step-by-step itinerary that minimizes travel time and transfers. Be concise and clear. For each step, provide the action, details, duration, and the \`busId\` if a bus is taken.
3.  **Handle Impossible Routes**: If it's not possible to create an itinerary with the given bus schedules (e.g., the destination is outside the service area), you MUST NOT invent a route. Instead, you MUST:
    a. Politely inform the user that a route cannot be created with the available data.
    b. Briefly explain why (e.g., "The destination is outside our current service area.").
    c. List the general areas or cities that ARE covered by the provided bus schedules to be helpful.
    d. The 'itinerary' array should be empty in this case.
4.  **Provide a Summary**: Always include a brief summary of the trip. If the trip is impossible, the summary should explain the situation as described in step 3.

**User's Desired Destinations**: {{{destinations}}}

**Available Bus Routes and Schedules (JSON data)**:
\`\`\`json
{{{busSchedules}}}
\`\`\`

Based on the above, generate a detailed itinerary or an explanation if it's not possible.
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
