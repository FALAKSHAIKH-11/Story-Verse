'use server';

/**
 * @fileOverview Recommends stories and story paths tailored to the user's age, preferences, and reading level.
 *
 * - personalizedStoryRecommendations - A function that returns personalized story recommendations.
 * - PersonalizedStoryRecommendationsInput - The input type for the personalizedStoryRecommendations function.
 * - PersonalizedStoryRecommendationsOutput - The return type for the personalizedStoryRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStoryRecommendationsInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  preferences: z.string().describe('The preferences of the user (e.g., genres, themes).'),
  readingLevel: z.string().describe('The reading level of the user (e.g., beginner, intermediate, advanced).'),
  completedPaths: z.array(z.string()).optional().describe('List of story paths already completed by the user.'),
});
export type PersonalizedStoryRecommendationsInput = z.infer<typeof PersonalizedStoryRecommendationsInputSchema>;

const PersonalizedStoryRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended story.'),
      pathDescription: z.string().describe('A description of the recommended story path.'),
      suitabilityScore: z.number().describe('A score indicating how suitable the story is for the user'),
    })
  ).describe('A list of recommended stories and story paths.'),
});
export type PersonalizedStoryRecommendationsOutput = z.infer<typeof PersonalizedStoryRecommendationsOutputSchema>;

export async function personalizedStoryRecommendations(input: PersonalizedStoryRecommendationsInput): Promise<PersonalizedStoryRecommendationsOutput> {
  return personalizedStoryRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStoryRecommendationsPrompt',
  input: {schema: PersonalizedStoryRecommendationsInputSchema},
  output: {schema: PersonalizedStoryRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to recommend stories and story paths to users based on their age, preferences, and reading level.

  Age: {{{age}}}
  Preferences: {{{preferences}}}
  Reading Level: {{{readingLevel}}}
  Completed Paths: {{#if completedPaths}}{{{completedPaths}}}{{else}}None{{/if}}

  Based on this information, recommend a list of stories and story paths that would be interesting and appropriate for the user.
  Explain why each story is being recommended and provide a suitability score (0-1) for each recommendation. Consider the user's age, reading level and preferences when generating the recommendations and suitability scores.
  Make sure the story recommendation is different from the completed paths.
  Ensure each recommendation has a title, pathDescription, and suitabilityScore field.
`,
});

const personalizedStoryRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedStoryRecommendationsFlow',
    inputSchema: PersonalizedStoryRecommendationsInputSchema,
    outputSchema: PersonalizedStoryRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
