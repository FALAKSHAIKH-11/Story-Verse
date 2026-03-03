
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
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { generateVideoAction } from '@/app/actions';
import { cn } from '@/lib/utils';


export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [generatedVideoUri, setGeneratedVideoUri] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);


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
      setIsPlaying(true);
    } else {
      setError(result.error);
    }
    setIsGenerating(false);
  };

  const handleStartPlayback = () => {
    if (videoSrc) {
      setIsPlaying(true);
    } else {
      handleGenerateVideo();
    }
  };


  if (!story || !currentNode) {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === currentNode.imageId);
  const videoSrc = currentNode.videoUrl || generatedVideoUri;
  
  const isScreenPal = videoSrc?.includes('screenpal.com');
  const screenPalId = isScreenPal ? videoSrc?.split('/').pop()?.split('?')[0] : null;
  // Add autoplay=1 to make the transition seamless
  const screenPalUrl = screenPalId ? `https://screenpal.com/player/${screenPalId}?autoplay=1` : null;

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
           {isPlaying && videoSrc ? (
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
                      className={cn("object-cover transition-all", (isGenerating || isPlaying) ? "blur-sm opacity-30" : "opacity-80")}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white p-4">
                        {isGenerating ? (
                            <div className="text-center">
                                <LoaderCircle className="h-16 w-16 animate-spin mx-auto mb-4 text-primary" />
                                <p className="font-headline text-2xl drop-shadow-md">Weaving your animation...</p>
                                <p className="text-sm font-subheadline opacity-80">This takes a minute of magic! ✨</p>
                            </div>
                        ) : error ? (
                             <div className="text-center bg-destructive/90 rounded-3xl p-8 max-w-sm shadow-2xl">
                                <AlertTriangle className="h-16 w-16 mx-auto mb-4" />
                                <p className="font-headline text-2xl mb-2">Magic Faded!</p>
                                <p className="text-sm font-subheadline mb-6 opacity-90">{error}</p>
                                <Button onClick={handleGenerateVideo} variant="secondary" className="rounded-full font-bold">Try Again</Button>
                            </div>
                        ) : (
                            <button 
                              onClick={handleStartPlayback} 
                              className="group transition-all hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary rounded-full relative"
                            >
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-all"></div>
                                <PlayCircle className="h-28 w-28 drop-shadow-2xl text-white relative z-10" />
                                <span className="sr-only">{videoSrc ? "Play Video" : "Generate and Play Video"}</span>
                            </button>
                        )}
                    </div>
                </>
              )
          )}
        </div>

        <div className="bg-card p-6 rounded-3xl shadow-xl mt-8 mb-8 border-2 border-primary/5">
            <h2 className="text-3xl font-bold font-headline mb-4 text-center text-primary">
                {story.title}
            </h2>
            <p className="text-muted-foreground text-center mb-6 font-subheadline text-lg">{story.description}</p>
            <div className="border-t pt-6 space-y-6">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-3">Starring</h3>
                  <div className="flex flex-wrap gap-2">
                      {story.characters?.map((char) => (
                      <Badge key={char} variant="secondary" className="px-4 py-1.5 rounded-full font-bold">
                          {char}
                      </Badge>
                      ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-3">Magic Tags</h3>
                  <div className="flex flex-wrap gap-2">
                      {story.tags?.map((tag) => (
                      <Badge key={tag} variant="outline" className="px-4 py-1.5 rounded-full font-bold border-primary/20">
                          {tag}
                      </Badge>
                      ))}
                      <Badge variant="outline" className="px-4 py-1.5 rounded-full font-bold bg-accent/10 border-accent/20 text-accent-foreground">
                        Age: {story.ageRange}
                      </Badge>
                  </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
