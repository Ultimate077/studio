// src/ai/flows/generate-contestant-bio.ts
'use server';

/**
 * @fileOverview Generates a contestant biography from unstructured data uploads using GenAI.
 *
 * - generateContestantBio - A function that handles the contestant biography generation process.
 * - GenerateContestantBioInput - The input type for the generateContestantBio function.
 * - GenerateContestantBioOutput - The return type for the generateContestantBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContestantBioInputSchema = z.object({
  name: z.string().describe('The name of the contestant.'),
  unstructuredData: z.string().describe('Unstructured data about the contestant, such as notes or interview transcripts.'),
  imageUri: z.string().describe("A photo of the contestant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type GenerateContestantBioInput = z.infer<typeof GenerateContestantBioInputSchema>;

const GenerateContestantBioOutputSchema = z.object({
  biography: z.string().describe('A concise and engaging biography of the contestant.'),
});
export type GenerateContestantBioOutput = z.infer<typeof GenerateContestantBioOutputSchema>;

export async function generateContestantBio(input: GenerateContestantBioInput): Promise<GenerateContestantBioOutput> {
  return generateContestantBioFlow(input);
}

const generateContestantBioPrompt = ai.definePrompt({
  name: 'generateContestantBioPrompt',
  input: {schema: GenerateContestantBioInputSchema},
  output: {schema: GenerateContestantBioOutputSchema},
  prompt: `You are an expert biography writer for beauty pageant contestants.

  Given the following unstructured data and the contestant's name, create a concise and engaging biography suitable for a pageant program. The biography should be around 50-70 words.

  Name: {{{name}}}
  Unstructured Data: {{{unstructuredData}}}
  Image: {{media url=imageUri}}

  Biography:`,
});

const generateContestantBioFlow = ai.defineFlow(
  {
    name: 'generateContestantBioFlow',
    inputSchema: GenerateContestantBioInputSchema,
    outputSchema: GenerateContestantBioOutputSchema,
  },
  async input => {
    const {output} = await generateContestantBioPrompt(input);
    return output!;
  }
);