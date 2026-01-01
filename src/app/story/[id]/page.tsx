
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getStoryById, type Story } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ChevronLeft,
  CirclePlay,
  MoreHorizontal,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function StoryPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);

  useEffect(() => {
    if (typeof id === 'string') {
      const foundStory = getStoryById(id);
      if (foundStory) {
        setStory(foundStory);
      }
    }
  }, [id]);

  if (!story) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading story...
      </div>
    );
  }

  const image = PlaceHolderImages.find((img) => img.id === story.coverImageId);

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

        <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl shadow-lg mb-4">
          {image && (
            <Image
              src={image.imageUrl}
              alt={story.title}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 hover:text-white"
          >
            <CirclePlay className="h-12 w-12" />
          </Button>
        </div>

        <div className="bg-card p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">4 days ago</p>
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

        <Button size="lg" className="w-full mt-6 h-14 text-lg">
          Start Reading
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
