
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getStoryById, type Story, type StoryNode } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  ChevronLeft,
  LoaderCircle,
  MoreHorizontal,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { generateVideoAction } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


export const maxDuration = 120; // 2 minutes

export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);


  useEffect(() => {
    if (typeof id === 'string') {
      const foundStory = getStoryById(id);
      if (foundStory) {
        setStory(foundStory);
        setCurrentNode(foundStory.nodes[foundStory.startNodeId]);
      }
    }
  }, [id]);

  const handleGenerateVideo = async () => {
    setIsGeneratingVideo(true);
    setVideoError(null);
    const result = await generateVideoAction({
        prompt: `A beautiful animated video of a young girl named Ebrar exploring her grandpa's magical tea garden at sunset. A tiny, twinkling firefly named Luna dances around her, leading her down a hidden path to a part of the garden with flowers that glow in the dark. The style should be whimsical and enchanting, like a fairy tale.`,
        aspectRatio: '16:9'
    });
    if (result.success) {
        setGeneratedVideoUrl(result.data.videoDataUri);
    } else {
        setVideoError(result.error);
    }
    setIsGeneratingVideo(false);
}

  if (!story || !currentNode) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading story...
      </div>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === currentNode.imageId);
  const finalVideoUrl = generatedVideoUrl || currentNode.videoUrl;

  return (
    <div className="bg-muted/30 min-h-screen">
      <div className="container mx-auto px-4 py-4 max-w-lg">
        <header className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="rounded-full"
          >
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Back</span>
          </Button>
          <h1 className="text-xl font-bold font-headline tracking-tight truncate">
            {story.title}
          </h1>
          <div className="w-10"></div>
        </header>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg mb-4">
           {finalVideoUrl ? (
            <video
              src={finalVideoUrl}
              controls
              autoPlay
              className="w-full h-full object-cover"
            />
          ) : story.id === 'space-quest' ? ( 
             <div className="w-full h-full bg-secondary/30 flex flex-col items-center justify-center rounded-2xl p-4 text-center">
                <Button onClick={handleGenerateVideo} disabled={isGeneratingVideo} size="lg">
                    {isGeneratingVideo ? (
                        <>
                            <LoaderCircle className="animate-spin mr-2" />
                            Brewing up your video... (this can take a minute)
                        </>
                    ) : (
                        <>
                            <Sparkles className="mr-2 h-5 w-5" />
                            Create Animated Video
                        </>
                    )}
                </Button>
            </div>
          ) : image ? (
            <Image
              src={image.imageUrl}
              alt={story.title}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
              priority
            />
          ) : null}
        </div>

        {videoError && (
          <Alert variant="destructive" className="mb-4">
            <AlertTitle>Video Generation Failed</AlertTitle>
            <AlertDescription>{videoError}</AlertDescription>
          </Alert>
        )}

        <div className="bg-card p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">3 days ago</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full -mr-2 -mt-2">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>

          <h2 className="text-2xl font-bold font-headline mb-2">
            {story.title}
          </h2>
          <p className="text-muted-foreground mb-6">{story.description}</p>

          <div className="mb-6">
            <h3 className="text-md font-semibold mb-2">Characters</h3>
            <div className="flex flex-wrap gap-2">
              {story.characters?.map((char) => (
                <Badge key={char} variant="secondary" className="px-3 py-1">
                  {char}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {story.tags?.map((tag) => (
                <Badge key={tag} variant="outline" className="px-3 py-1">
                  {tag}
                </Badge>
              ))}
               <Badge variant="outline" className="px-3 py-1">
                  Age: {story.ageRange}
                </Badge>
            </div>
          </div>
        </div>
         <Button size="lg" className="w-full mt-6 h-14 text-lg">
          Start Reading
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
