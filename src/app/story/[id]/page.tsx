

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getStoryById, type Story, type StoryNode } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';


export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);

  useEffect(() => {
    if (typeof id === 'string') {
      const foundStory = getStoryById(id);
      if (foundStory) {
        setStory(foundStory);
        setCurrentNode(foundStory.nodes[foundStory.startNodeId]);
      }
    }
  }, [id]);

  if (!story || !currentNode) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading story...
      </div>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === currentNode.imageId);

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
           {currentNode.videoUrl ? (
            <video
              src={currentNode.videoUrl}
              controls
              autoPlay
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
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
          ) : (
            image && (
                <Image
                  src={image.imageUrl}
                  alt={story.title}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover"
                />
              )
          )}
        </div>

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
