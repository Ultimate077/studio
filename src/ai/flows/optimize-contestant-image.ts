// src/ai/flows/optimize-contestant-image.ts
'use server';

/**
 * @fileOverview Optimizes contestant image dimensions using GenAI.
 *
 * - optimizeContestantImage - A function that optimizes the dimensions of a contestant's image.
 * - OptimizeContestantImageInput - The input type for the optimizeContestantImage function.
 * - OptimizeContestantImageOutput - The return type for the optimizeContestantImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeContestantImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a contestant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type OptimizeContestantImageInput = z.infer<typeof OptimizeContestantImageInputSchema>;

const OptimizeContestantImageOutputSchema = z.object({
  optimizedPhotoDataUri: z
    .string()
    .describe('The optimized photo of a contestant, as a data URI.'),
});
export type OptimizeContestantImageOutput = z.infer<typeof OptimizeContestantImageOutputSchema>;

export async function optimizeContestantImage(
  input: OptimizeContestantImageInput
): Promise<OptimizeContestantImageOutput> {
  return optimizeContestantImageFlow(input);
}

const optimizeContestantImageFlow = ai.defineFlow(
  {
    name: 'optimizeContestantImageFlow',
    inputSchema: OptimizeContestantImageInputSchema,
    outputSchema: OptimizeContestantImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: 'resize this image to 500x750 pixels and ensure the main subject is centered and fully visible.'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {optimizedPhotoDataUri: media!.url!};
  }
);