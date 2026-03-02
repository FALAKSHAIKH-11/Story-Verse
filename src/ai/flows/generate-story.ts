'use server';

/**
 * @fileOverview Generates a whimsical and engaging short story for children.
 *
 * - generateStory - A function that handles the story generation process.
 * - GenerateStoryInput - The input type for the generateStory function.
 * - GenerateStoryOutput - The return type for the generateStory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStoryInputSchema = z.object({
  prompt: z.string().optional().describe('The user-provided prompt or idea for the story.'),
  language: z.string().describe('The language in which to generate the story.'),
  age: z.number().describe('The target age of the child the story is for.'),
  plot: z.array(z.string()).optional().describe('A list of plot points or themes to include.'),
  moral: z.array(z.string()).optional().describe('A list of moral themes for the story.'),
  style: z.string().optional().describe('The visual style for the animations.'),
  referenceImage: z
    .string()
    .optional()
    .describe(
      "An optional reference image provided by the user, as a data URI."
    ),
  aspectRatio: z.enum(['16:9', '9:16']).optional().describe('The desired aspect ratio for the video.'),
  character: z.object({
    name: z.string(),
    role: z.string(),
    hair: z.string(),
    outfit: z.string(),
    accessory: z.string(),
    skinTone: z.string(),
    personality: z.string().optional(),
  }).optional().describe('The customized character details for the hero of the story.'),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
  title: z.string().describe('A creative and engaging title for the story.'),
  story: z.string().describe('The full text of the generated story. It MUST be whimsical, magical, and engaging for kids. Use many descriptive words and sensory details. Include 2-3 emojis in each paragraph. The story should be 3-5 paragraphs long.'),
  videoPrompt: z.string().describe('A detailed, cinematic description of 2-3 sentences for generating a magical animated video for the story. Focus on motion, lighting, and the magical atmosphere.'),
});
export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

export async function generateStory(
  input: GenerateStoryInput
): Promise<GenerateStoryOutput> {
  return generateStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStoryPrompt',
  input: { schema: GenerateStoryInputSchema },
  output: { schema: GenerateStoryOutputSchema },
  prompt: `You are a legendary, magical storyteller for young children. 
  Your goal is to write a story that makes their eyes sparkle with wonder! 🪄✨

  Task: Write a short, enchanting, and high-energy story based on the child's preferences.
  Tone: Whimsical, funny, gentle, and exciting.
  Language: {{{language}}}
  Target Age: {{{age}}}

  {{#if character}}
  The STAR of our story is {{{character.name}}}, a wonderful {{{character.role}}}.
  Visual Traits:
  - Wearing a {{{character.outfit}}}
  - Sporting a unique {{{character.hair}}} style
  - Carrying/Wearing a {{{character.accessory}}}
  Personality: {{{character.personality}}}
  
  CRITICAL: You MUST use {{{character.name}}} as the main protagonist. Mention their specific outfit and accessories during the adventure!
  {{/if}}

  {{#if referenceImage}}
  Use the provided image as the primary inspiration for the characters and setting of the story.
  Reference Image: {{media url=referenceImage}}
  {{/if}}

  {{#if prompt}}
  Story Spark: {{{prompt}}}
  {{/if}}

  {{#if plot}}
  Magical Plot Ingredients:
  {{#each plot}}
  - {{{this}}}
  {{/each}}
  {{/if}}

  {{#if moral}}
  The Heart of the Story:
  {{#each moral}}
  - {{{this}}}
  {{/each}}
  {{/if}}

  {{#if style}}
  Visual Inspiration: {{{style}}}.
  {{/if}}

  Rules for the Scroll of Wisdom:
  1. The story must be simple yet rich with sensory details (sights, sounds, smells!).
  2. Use 2-3 emojis in every single paragraph to make it fun to read. 🎈✨
  3. Every story must have a happy, heartwarming ending.
  4. Vocabulary MUST be tailored for age {{{age}}}.
  5. It should be 3 to 5 paragraphs long.
  6. Avoid any scary, sad, or dark themes.

  Now, wave your wand and generate a title, the magical story text, and a vivid cinematic video prompt for the Veo model!`,
});

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
