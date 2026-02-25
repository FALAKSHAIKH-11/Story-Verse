'use server';

/**
 * @fileOverview Generates a professional AI portrait of a customized hero.
 *
 * - generateHeroPortrait - A function that handles the hero image generation.
 * - GenerateHeroInput - The input type for the hero generation.
 * - GenerateHeroOutput - The return type for the hero generation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateHeroInputSchema = z.object({
  name: z.string(),
  personality: z.string(),
  outfit: z.string(),
  accessory: z.string(),
  color: z.string(),
  power: z.string(),
  world: z.string(),
});
export type GenerateHeroInput = z.infer<typeof GenerateHeroInputSchema>;

const GenerateHeroOutputSchema = z.object({
  imageUrl: z.string().describe("The generated hero portrait as a data URI."),
});
export type GenerateHeroOutput = z.infer<typeof GenerateHeroOutputSchema>;

export async function generateHeroPortrait(input: GenerateHeroInput): Promise<GenerateHeroOutput> {
  return generateHeroPortraitFlow(input);
}

const generateHeroPortraitFlow = ai.defineFlow(
  {
    name: 'generateHeroPortraitFlow',
    inputSchema: GenerateHeroInputSchema,
    outputSchema: GenerateHeroOutputSchema,
  },
  async (input) => {
    const prompt = `A professional, high-quality 3D character render of a hero named ${input.name}. 
    Style: Pixar-inspired, magical, and friendly.
    Personality: ${input.personality}.
    Outfit: ${input.outfit} in a ${input.color} theme.
    Accessory: ${input.accessory}.
    Powers: Visible ${input.power} effects.
    Setting: Standing in a ${input.world} environment.
    Details: High resolution, cinematic lighting, vibrant colors, expressive face.`;

    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });

    if (!media) {
      throw new Error('Failed to generate hero portrait');
    }

    return {
      imageUrl: media.url,
    };
  }
);
