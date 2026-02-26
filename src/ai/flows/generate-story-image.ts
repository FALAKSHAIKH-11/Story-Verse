
'use server';

/**
 * @fileOverview Generates a custom story cover image using Imagen 4.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StoryImageInputSchema = z.object({
  prompt: z.string().describe('The descriptive prompt for the story illustration.'),
  style: z.string().optional().default('Pixar-inspired 3D render, vibrant and friendly.'),
});

const StoryImageOutputSchema = z.object({
  imageUrl: z.string().describe('The generated image as a data URI.'),
});

export async function generateStoryImage(prompt: string, style?: string): Promise<{ imageUrl: string }> {
  return generateStoryImageFlow({ prompt, style });
}

const generateStoryImageFlow = ai.defineFlow(
  {
    name: 'generateStoryImageFlow',
    inputSchema: StoryImageInputSchema,
    outputSchema: StoryImageOutputSchema,
  },
  async (input) => {
    const fullPrompt = `${input.prompt}. Style: ${input.style}. High resolution, magical lighting, professional children's book illustration.`;

    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: fullPrompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate story image');
    }

    return {
      imageUrl: media.url,
    };
  }
);
