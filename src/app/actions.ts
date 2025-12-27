"use server";

import {
  generateStory,
  type GenerateStoryInput,
  type GenerateStoryOutput,
} from '@/ai/flows/generate-story';
import {
  personalizedStoryRecommendations,
  type PersonalizedStoryRecommendationsInput,
  type PersonalizedStoryRecommendationsOutput,
} from "@/ai/flows/personalized-story-recommendations";

export async function getPersonalizedRecommendations(
  input: PersonalizedStoryRecommendationsInput
): Promise<{ success: true; data: PersonalizedStoryRecommendationsOutput } | { success: false; error: string }> {
  try {
    const recommendations = await personalizedStoryRecommendations(input);
    return { success: true, data: recommendations };
  } catch (e) {
    console.error(e);
    // It's better to return a generic error message to the client
    return { success: false; error: "Sorry, we couldn't get recommendations at this time. Please try again later." };
  }
}

export async function generateStoryAction(
  input: GenerateStoryInput
): Promise<{ success: true; data: GenerateStoryOutput } | { success: false; error: string }> {
  try {
    const story = await generateStory(input);
    return { success: true, data: story };
  } catch (e) {
    console.error(e);
    // It's better to return a generic error message to the client
    return { success: false, error: "Sorry, we couldn't generate a story at this time. Please try again later." };
  }
}
