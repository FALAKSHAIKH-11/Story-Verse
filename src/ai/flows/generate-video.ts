'use server';

/**
 * @fileOverview Generates a short animated video from a text prompt using Veo 3.0.
 *
 * - generateVideo - A function that handles the video generation process.
 * - GenerateVideoInput - The input type for the generateVideo function.
 * - GenerateVideoOutput - The return type for the generateVideo function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z, MediaPart } from 'genkit';

// Ensure environment variables are loaded for API key access
import 'dotenv/config';

const GenerateVideoInputSchema = z.object({
  prompt: z.string().describe('A descriptive prompt for the video content.'),
  aspectRatio: z.enum(['16:9', '9:16']).optional().default('16:9').describe('The aspect ratio of the video.'),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

const GenerateVideoOutputSchema = z.object({
  videoDataUri: z.string().describe("The generated video as a data URI in video/mp4 format."),
});
export type GenerateVideoOutput = z.infer<typeof GenerateVideoOutputSchema>;

/**
 * Downloads the video from the temporary Google storage URL and converts it to a Data URI.
 * This requires the API key to be appended to the request.
 */
async function downloadVideoAsDataUrl(video: MediaPart): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY;
    
    if (!apiKey) {
      throw new Error('The magic mirror is missing its key (API Key not found).');
    }

    const url = video.media!.url;
    // Check if the URL already has parameters to decide whether to use '?' or '&'
    const separator = url.includes('?') ? '&' : '?';
    const authenticatedUrl = `${url}${separator}key=${apiKey}`;

    const videoDownloadResponse = await fetch(authenticatedUrl);

    if (!videoDownloadResponse.ok) {
        throw new Error(`The magic mirror failed to download the video: ${videoDownloadResponse.statusText}`);
    }

    const videoBuffer = await videoDownloadResponse.arrayBuffer();
    const base64Video = Buffer.from(videoBuffer).toString('base64');
    return `data:video/mp4;base64,${base64Video}`;
}

const generateVideoFlow = ai.defineFlow(
  {
    name: 'generateVideoFlow',
    inputSchema: GenerateVideoInputSchema,
    outputSchema: GenerateVideoOutputSchema,
  },
  async (input) => {
    // We use Veo 3.0 for the highest quality animations
    let { operation } = await ai.generate({
        model: googleAI.model('veo-3.0-generate-preview'),
        prompt: input.prompt,
        config: {
            aspectRatio: input.aspectRatio,
        },
    });

    if (!operation) {
        throw new Error('The magic mirror failed to start the animation.');
    }

    // Poll for completion. Video generation is a slow process (usually 60-120s).
    let pollCount = 0;
    const maxPolls = 30; // 30 * 5s = 150 seconds max wait

    while (!operation.done && pollCount < maxPolls) {
        // Wait for 5 seconds before checking again.
        await new Promise((resolve) => setTimeout(resolve, 5000));
        operation = await ai.checkOperation(operation);
        pollCount++;
    }

    if (!operation.done) {
        throw new Error('The magic mirror is taking a long time to reflect your story. Please try again!');
    }

    if (operation.error) {
        throw new Error('The magic mirror cracked: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find((p) => !!p.media);
    if (!videoPart || !videoPart.media) {
        throw new Error('The magic mirror showed the animation, but it vanished instantly.');
    }

    const videoDataUrl = await downloadVideoAsDataUrl(videoPart);

    return {
        videoDataUri: videoDataUrl,
    };
  }
);

export async function generateVideo(
  input: GenerateVideoInput
): Promise<GenerateVideoOutput> {
  return generateVideoFlow(input);
}
