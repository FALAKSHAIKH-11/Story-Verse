
'use client';

import { StoryCard } from '@/components/features/story-card';
import { stories } from '@/lib/stories';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function HomePage() {
  const featuredStories = stories.slice(0, 3);
  const newAdventures = stories.slice(3);
  const forYoungerReaders = stories.filter(s => s.ageRange.startsWith('4') || s.ageRange.startsWith('5'));
  const mysteries = stories.filter(s => s.id.includes('mystery'));

  return (
    <div className="flex flex-col gap-8 md:gap-12 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Carousel
          opts={{
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {featuredStories.map((story, index) => {
               const coverImage = PlaceHolderImages.find(
                  (img) => img.id === story.coverImageId
                );
              return (
                <CarouselItem key={index}>
                  <Link href={`/story/${story.id}`}>
                    <div className="relative aspect-[16/9] w-full h-64 md:h-96 overflow-hidden rounded-lg">
                    {coverImage && <Image
                        src={coverImage.imageUrl}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-8">
                          <h2 className="text-3xl md:text-5xl font-bold font-headline text-white tracking-tight">
                              {story.title}
                          </h2>
                          <p className="mt-2 max-w-xl text-lg text-white/90">
                              {story.description}
                          </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        </Carousel>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <section>
          <h2 className="text-3xl font-bold font-headline mb-6">New Adventures</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newAdventures.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-6">For Younger Readers</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {forYoungerReaders.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-6">Mysteries &amp; Puzzles</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mysteries.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>
        
        <section>
          <h2 className="text-3xl font-bold font-headline mb-6">All Stories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {stories.map(story => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
        </section>
      </div>
    </div>
  );
}
