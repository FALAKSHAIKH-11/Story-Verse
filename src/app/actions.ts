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
import {
  generateHeroPortrait,
  type GenerateHeroInput,
  type GenerateHeroOutput,
} from '@/ai/flows/generate-hero-portrait';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { generateStoryImage } from '@/ai/flows/generate-story-image';
import { generateVideo, type GenerateVideoInput, type GenerateVideoOutput } from '@/ai/flows/generate-video';

/**
 * Server action to get personalized story recommendations.
 */
export async function getPersonalizedRecommendations(
  input: PersonalizedStoryRecommendationsInput
): Promise<{ success: true; data: PersonalizedStoryRecommendationsOutput } | { success: false; error: string }> {
  try {
    const recommendations = await personalizedStoryRecommendations(input);
    return { success: true, data: recommendations };
  } catch (e: any) {
    console.error('Recommendation Error:', e);
    return { success: false, error: "Sorry, we couldn't get recommendations at this time." };
  }
}

/**
 * Server action to generate a story using Gemini.
 */
export async function generateStoryAction(
  input: GenerateStoryInput
): Promise<{ success: true; data: GenerateStoryOutput } | { success: false; error: string }> {
  try {
    const storyOutput = await generateStory(input);
    return { success: true, data: storyOutput };
  } catch (e: any) {
    console.error('Story Generation Error:', e);
    return { success: false, error: e.message || "The magic failed to weave a story. Please try again." };
  }
}

/**
 * Server action to convert story text to speech.
 */
export async function generateAudioAction(text: string): Promise<{ success: true; audioDataUri: string } | { success: false; error: string }> {
  try {
    const { audioDataUri } = await textToSpeech(text);
    return { success: true, audioDataUri };
  } catch (e: any) {
    console.error('TTS Error:', e);
    return { success: false, error: "The magic voice failed to speak." };
  }
}

/**
 * Server action to generate a custom story image using Imagen 4.
 */
export async function generateMagicImageAction(prompt: string, style?: string): Promise<{ success: true; imageUrl: string } | { success: false; error: string }> {
  try {
    const { imageUrl } = await generateStoryImage(prompt, style);
    return { success: true, imageUrl };
  } catch (e: any) {
    console.error('Image Generation Error:', e);
    return { success: false, error: "The magic paintbrush failed." };
  }
}

/**
 * Server action to generate a video using Veo.
 * Note: Next.js has a default timeout for server actions. For video, we should be aware.
 */
export async function generateVideoAction(
  input: GenerateVideoInput
): Promise<{ success: true; data: GenerateVideoOutput } | { success: false; error: string }> {
  try {
    const videoOutput = await generateVideo(input);
    return { success: true, data: videoOutput };
  } catch (e: any) {
    console.error('Video Generation Error:', e);
    // Return the actual error from the flow to help debugging
    return { success: false, error: e.message || "Sorry, we couldn't generate a video at this time." };
  }
}

/**
 * Server action to generate a hero portrait.
 */
export async function generateHeroPortraitAction(
  input: GenerateHeroInput
): Promise<{ success: true; data: GenerateHeroOutput } | { success: false; error: string }> {
  try {
    const portraitOutput = await generateHeroPortrait(input);
    return { success: true, data: portraitOutput };
  } catch (e: any) {
    console.error('Hero Portrait Error:', e);
    return { success: false, error: "The magic failed to manifest your hero." };
  }
}
