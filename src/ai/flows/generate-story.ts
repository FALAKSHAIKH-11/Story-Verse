'use server';

/**
 * @fileOverview Generates a short story for children based on a user's prompt.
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
  style: z.string().optional().describe('The visual style for the cover image.'),
  referenceImage: z
    .string()
    .optional()
    .describe(
      "An optional reference image provided by the user, as a data URI."
    ),
   aspectRatio: z.enum(['16:9', '9:16']).optional().describe('The desired aspect ratio for the cover image.'),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
  title: z.string().describe('A creative and engaging title for the story.'),
  story: z.string().describe('The full text of the generated story. It should be appropriate for the target age, with a positive and gentle tone. The story should be 3-5 paragraphs long.'),
  imagePrompt: z.string().describe('A simple, descriptive prompt of 1-2 keywords for generating a cover image for the story. For example, "friendly dragon" or "magic castle".'),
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
  prompt: `You are a magical storyteller for young children.
  Your task is to write a short, enchanting, and positive story based on the child's preferences, in the specified language, and tailored for their age.
  {{#if referenceImage}}Use the provided image as the primary inspiration for the characters and setting of the story.{{/if}}

  Language: {{{language}}}
  Target Age: {{{age}}}

  {{#if prompt}}
  Story Idea: {{{prompt}}}
  {{/if}}

  {{#if plot}}
  Incorporate the following plot themes:
  {{#each plot}}
  - {{{this}}}
  {{/each}}
  {{/if}}

  {{#if moral}}
  The story should teach the following moral lesson(s):
  {{#each moral}}
  - {{{this}}}
  {{/each}}
  {{/if}}

  {{#if style}}
  The visual style of the story's cover image should be: {{{style}}}. Use this to guide your image prompt.
  {{/if}}

  {{#if referenceImage}}
  Reference Image: {{media url=referenceImage}}
  {{/if}}

  The story should be simple, easy to understand, and have a happy ending.
  The vocabulary and sentence structure should be appropriate for the target age.
  It should be between 3 and 5 paragraphs long.
  Do not include any scary or sad themes.

  Based on all this information, please generate a complete story in the requested language.
  Also, create a title for the story and a very short, 2-word image prompt that captures the essence of the story and its visual style. The title and image prompt should also be in the requested language.`,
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
