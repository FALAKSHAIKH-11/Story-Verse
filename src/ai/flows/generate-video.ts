'use server';

/**
 * @fileOverview Generates a short animated video from a text prompt.
 *
 * - generateVideo - A function that handles the video generation process.
 * - GenerateVideoInput - The input type for the generateVideo function.
 * - GenerateVideoOutput - The return type for the generateVideo function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z, MediaPart } from 'genkit';

const GenerateVideoInputSchema = z.object({
  prompt: z.string().describe('A descriptive prompt for the video content.'),
  durationSeconds: z.number().optional().default(5).describe('The duration of the video in seconds (5-8).'),
  aspectRatio: z.enum(['16:9', '9:16']).optional().default('16:9').describe('The aspect ratio of the video.'),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

const GenerateVideoOutputSchema = z.object({
  videoDataUri: z.string().describe("The generated video as a data URI in video/mp4 format."),
});
export type GenerateVideoOutput = z.infer<typeof GenerateVideoOutputSchema>;


async function downloadVideoAsDataUrl(video: MediaPart): Promise<string> {
    // The video URL from Veo is a temporary download link. We need to fetch it and convert to a data URI.
    const videoDownloadResponse = await fetch(
      // The Gemini API key needs to be appended to the URL to authenticate the download.
      `${video.media!.url}&key=${process.env.GEMINI_API_KEY}`
    );

    if (!videoDownloadResponse.ok || !videoDownloadResponse.body) {
        throw new Error(`Failed to download video: ${videoDownloadResponse.statusText}`);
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
    let { operation } = await ai.generate({
        model: googleAI.model('veo-2.0-generate-001'),
        prompt: input.prompt,
        config: {
            durationSeconds: input.durationSeconds,
            aspectRatio: input.aspectRatio,
        },
    });

    if (!operation) {
        throw new Error('Expected the model to return an operation');
    }

    // Poll for completion
    while (!operation.done) {
        // Wait for 5 seconds before checking again.
        await new Promise((resolve) => setTimeout(resolve, 5000));
        try {
          operation = await ai.checkOperation(operation);
        } catch (e) {
          // Sometimes checkOperation fails transiently
          console.warn("checkOperation failed, will retry", e);
        }
    }

    if (operation.error) {
        throw new Error('Failed to generate video: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find((p) => !!p.media);
    if (!videoPart || !videoPart.media) {
        throw new Error('Failed to find the generated video in the operation result');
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
