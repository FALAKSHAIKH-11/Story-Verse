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
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { generateVideo, type GenerateVideoInput, type GenerateVideoOutput } from '@/ai/flows/generate-video';

export async function getPersonalizedRecommendations(
  input: PersonalizedStoryRecommendationsInput
): Promise<{ success: true; data: PersonalizedStoryRecommendationsOutput } | { success: false; error: string }> {
  try {
    const recommendations = await personalizedStoryRecommendations(input);
    return { success: true, data: recommendations };
  } catch (e) {
    console.error(e);
    return { success: false, error: "Sorry, we couldn't get recommendations at this time. Please try again later." };
  }
}

type GenerateStoryActionInput = GenerateStoryInput & { userId?: string };

export async function generateStoryAction(
  input: GenerateStoryActionInput
): Promise<{ success: true; data: GenerateStoryOutput } | { success: false; error: string }> {
  try {
    const storyOutput = await generateStory(input);

    if (input.userId) {
      const { firestore } = initializeFirebase();
      const userStoriesRef = collection(firestore, 'users', input.userId, 'userStories');
      addDocumentNonBlocking(userStoriesRef, {
        userId: input.userId,
        ...storyOutput,
        style: input.style,
        aspectRatio: input.aspectRatio,
        createdAt: serverTimestamp(),
      });
    }

    return { success: true, data: storyOutput };
  } catch (e) {
    console.error(e);
    return { success: false, error: "Sorry, we couldn't generate a story at this time. Please try again later." };
  }
}

export async function generateVideoAction(
  input: GenerateVideoInput
): Promise<{ success: true; data: GenerateVideoOutput } | { success: false; error: string }> {
  try {
    const videoOutput = await generateVideo(input);
    return { success: true, data: videoOutput };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || "Sorry, we couldn't generate a video at this time. Please try again later." };
  }
}

export async function generateHeroPortraitAction(
  input: GenerateHeroInput
): Promise<{ success: true; data: GenerateHeroOutput } | { success: false; error: string }> {
  try {
    const portraitOutput = await generateHeroPortrait(input);
    return { success: true, data: portraitOutput };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || "The magic failed to manifest. Please try again." };
  }
}
