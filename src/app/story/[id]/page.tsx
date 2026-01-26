

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getStoryById, type Story, type StoryNode } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  LoaderCircle,
  PlayCircle,
  AlertTriangle,
  Captions,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { generateVideoAction } from '@/app/actions';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [generatedVideoUri, setGeneratedVideoUri] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);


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
    if (!story) return;

    setIsGenerating(true);
    setError(null);

    const videoPrompt = story.nodes[story.startNodeId].text;

    const result = await generateVideoAction({
      prompt: `Create a cinematic, animated video that tells the following story, matching the description and tone: ${videoPrompt}`,
      aspectRatio: '16:9',
    });

    if (result.success) {
      setGeneratedVideoUri(result.data.videoDataUri);
    } else {
      setError(result.error);
    }
    setIsGenerating(false);
  };


  if (!story || !currentNode) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading story...
      </div>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === currentNode.imageId);
  const videoSrc = currentNode.videoUrl || generatedVideoUri;
  
  const isScreenPal = videoSrc?.includes('screenpal.com');
  const screenPalId = isScreenPal ? videoSrc?.split('/').pop()?.split('?')[0] : null;
  const screenPalUrl = screenPalId ? `https://screenpal.com/player/${screenPalId}` : null;

  return (
    <div className="bg-muted/30 min-h-screen">
      <div className="container mx-auto px-4 py-4 max-w-3xl">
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

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg bg-black">
           {videoSrc ? (
            isScreenPal && screenPalUrl ? (
               <iframe
                 src={screenPalUrl}
                 className="absolute inset-0 w-full h-full"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                 allowFullScreen
               ></iframe>
            ) : (
               <video
                 key={videoSrc}
                 src={videoSrc}
                 controls
                 autoPlay
                 muted
                 loop
                 crossOrigin="anonymous"
                 className="absolute inset-0 w-full h-full object-cover"
               >
                 {currentNode.subtitleUrl && (
                   <track
                     src={currentNode.subtitleUrl}
                     kind="subtitles"
                     srcLang="en"
                     label="English"
                     default
                   />
                 )}
                 </video>
            )
          ) : (
            image && (
                <>
                    <Image
                      src={image.imageUrl}
                      alt={story.title}
                      data-ai-hint={image.imageHint}
                      fill
                      className={cn("object-cover transition-all", isGenerating ? "blur-sm opacity-30" : "opacity-70")}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-white p-4">
                        {isGenerating ? (
                            <div className="text-center">
                                <LoaderCircle className="h-12 w-12 animate-spin mx-auto mb-4" />
                                <p className="font-bold text-lg">Creating your animated story...</p>
                                <p className="text-sm">This can take a minute or two.</p>
                            </div>
                        ) : error ? (
                             <div className="text-center bg-destructive/80 rounded-lg p-4">
                                <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                                <p className="font-bold text-lg">Video Generation Failed</p>
                                <p className="text-sm mb-4">{error}</p>
                                <Button onClick={handleGenerateVideo} variant="secondary">Try Again</Button>
                            </div>
                        ) : (
                            <button onClick={handleGenerateVideo} className="transition-transform hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary rounded-full">
                                <PlayCircle className="h-24 w-24 drop-shadow-lg" />
                                <span className="sr-only">Generate and Play Video</span>
                            </button>
                        )}
                    </div>
                </>
              )
          )}
        </div>

        <div className="flex justify-end my-4">
            <Button variant="outline" onClick={() => setShowTranscript(!showTranscript)}>
                <Captions className="mr-2 h-4 w-4" />
                {showTranscript ? 'Hide' : 'Show'} Subtitles
            </Button>
        </div>

        {showTranscript && (
            <Card className="mb-8 animate-in fade-in-50 duration-300">
                <CardHeader>
                    <CardTitle>Transcript</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground whitespace-pre-line">
                        {currentNode.text}
                    </p>
                </CardContent>
            </Card>
        )}

        <div className="bg-card p-6 rounded-2xl shadow-lg mb-8">
            <h2 className="text-3xl font-bold font-headline mb-4 text-center">
                {story.title}
            </h2>
            <p className="text-muted-foreground text-center mb-4">{story.description}</p>
            <div className="border-t pt-4">
                <h3 className="text-md font-semibold mb-2">Characters</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                    {story.characters?.map((char) => (
                    <Badge key={char} variant="secondary" className="px-3 py-1">
                        {char}
                    </Badge>
                    ))}
                </div>
                <h3 className="text-md font-semibold mb-2">Tags</h3>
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
      </div>
    </div>
  );
}
