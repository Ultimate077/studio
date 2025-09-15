'use server';
/**
 * @fileOverview A flow for onboarding a new pageant contestant.
 *
 * This file defines a Genkit flow that takes a contestant's name, some notes,
 * and a photo, then generates a professional bio and an optimized profile image.
 *
 * - onboardContestant - The main function that orchestrates the onboarding process.
 * - OnboardContestantInput - The input type for the flow.
 * - OnboardContestantOutput - The return type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema: Defines what information is needed to onboard a contestant.
const OnboardContestantInputSchema = z.object({
  name: z.string().describe('The full name of the contestant.'),
  notes: z
    .string()
    .describe(
      'Unstructured notes about the contestant, like interview answers or interesting facts.'
    ),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the contestant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OnboardContestantInput = z.infer<
  typeof OnboardContestantInputSchema
>;

// Output Schema: Defines the generated assets for the new contestant.
const OnboardContestantOutputSchema = z.object({
  bio: z
    .string()
    .describe(
      'A compelling, professionally written biography for the contestant, based on the provided notes. Should be around 50-70 words.'
    ),
  optimizedPhotoDataUri: z
    .string()
    .describe(
      'An optimized version of the input photo, suitable for a profile picture. It should be a data URI in PNG format, with a 2:3 aspect ratio and a width of 500px.'
    ),
});
export type OnboardContestantOutput = z.infer<
  typeof OnboardContestantOutputSchema
>;

/**
 * A wrapper function that invokes the main Genkit flow.
 * This is the function that the application code will call.
 * @param input - The contestant's name, notes, and photo.
 * @returns The generated bio and optimized photo URI.
 */
export async function onboardContestant(
  input: OnboardContestantInput
): Promise<OnboardContestantOutput> {
  return onboardContestantFlow(input);
}

// Define the prompt for generating the contestant's biography.
const bioPrompt = ai.definePrompt({
  name: 'generateContestantBio',
  input: {
    schema: z.object({
      name: OnboardContestantInputSchema.shape.name,
      notes: OnboardContestantInputSchema.shape.notes,
    }),
  },
  output: {
    schema: z.object({
      bio: OnboardContestantOutputSchema.shape.bio,
    }),
  },
  prompt: `You are a professional copywriter for a beauty pageant. Your task is to write a compelling, short biography (50-70 words) for a contestant.

Use the provided notes to craft a narrative that highlights their passions, goals, and connection to the community.

Contestant Name: {{{name}}}
Notes: {{{notes}}}`,
});

// Define the prompt for optimizing the contestant's photo.
const photoPrompt = ai.definePrompt({
  name: 'optimizeContestantPhoto',
  input: {
    schema: z.object({
      photoDataUri: OnboardContestantInputSchema.shape.photoDataUri,
    }),
  },
  output: {
    schema: z.object({
      optimizedPhotoDataUri: OnboardContestantOutputSchema.shape.optimizedPhotoDataUri,
    }),
  },
  prompt: `You are an expert photo editor. Take the provided image and transform it into a professional headshot suitable for a pageant profile.

The final image must have a 2:3 aspect ratio and be 500px wide by 750px tall. It should be a high-quality PNG.

Photo: {{media url=photoDataUri}}`,
  model: 'googleai/gemini-2.5-flash-image-preview',
  config: {
    responseModalities: ['TEXT', 'IMAGE'],
  },
});

// Define the main flow that orchestrates the bio and photo generation.
const onboardContestantFlow = ai.defineFlow(
  {
    name: 'onboardContestantFlow',
    inputSchema: OnboardContestantInputSchema,
    outputSchema: OnboardContestantOutputSchema,
  },
  async input => {
    // Generate the bio and optimize the photo in parallel to save time.
    const [bioResult, photoResult] = await Promise.all([
      bioPrompt({ name: input.name, notes: input.notes }),
      photoPrompt({ photoDataUri: input.photoDataUri }),
    ]);

    const optimizedPhoto = photoResult.media.url;
    const bio = bioResult.output!.bio;

    return {
      bio,
      optimizedPhotoDataUri: optimizedPhoto!,
    };
  }
);
