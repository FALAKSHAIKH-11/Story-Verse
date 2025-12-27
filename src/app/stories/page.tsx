
'use client';

import React from 'react';
import { StoryCard } from '@/components/features/story-card';
import { stories } from '@/lib/stories';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  const featuredStories = stories.slice(0, 4);
  const adventureAndDiscovery = stories.filter(s => ['pirate-treasure', 'deep-sea-mystery', 'space-quest', 'dragon-adventure'].includes(s.id));
  const magicAndWonder = stories.filter(s => ['unicorn-quest', 'magic-forest', 'lost-star', 'castle-mystery'].includes(s.id));
  const growingAndChanging = stories.filter(s => ['talking-squirrel', 'ghost-friend', 'mermaid-pearl', 'dragon-adventure'].includes(s.id));
  const makingFriends = stories.filter(s => ['dragon-adventure', 'ghost-friend', 'talking-squirrel', 'mermaid-pearl'].includes(s.id));
  const newChallenges = stories.filter(s => ['robot-race', 'pirate-treasure', 'deep-sea-mystery', 'castle-mystery'].includes(s.id));
  const rightAndWrong = stories.filter(s => ['pirate-treasure', 'castle-mystery', 'talking-squirrel', 'unicorn-quest'].includes(s.id));
  const friendlyCompetition = stories.filter(s => ['robot-race', 'space-quest', 'pirate-treasure', 'talking-squirrel'].includes(s.id));
  const facingFears = stories.filter(s => ['dragon-adventure', 'deep-sea-mystery', 'ghost-friend', 'lost-star'].includes(s.id));


  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  const StorySection = ({ stories }: { stories: (typeof adventureAndDiscovery) }) => (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {stories.map((story, index) => (
          <CarouselItem key={index} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
             <div className="p-1 h-full">
                <StoryCard story={story} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );

  return (
    <div className="flex flex-col gap-8 md:gap-12 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Carousel
          plugins={[plugin.current]}
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full embla-fade"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="-ml-0">
            {featuredStories.map((story, index) => {
               const coverImage = PlaceHolderImages.find(
                  (img) => img.id === story.coverImageId
                );
              return (
                <CarouselItem key={index} className="pl-0">
                  <Link href={`/story/${story.id}`}>
                    <div className="relative aspect-w-16 aspect-h-9 w-full h-64 md:h-80 overflow-hidden rounded-lg">
                    {coverImage && <Image
                        src={coverImage.imageUrl}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority={index < 3}
                      />}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-6">
                          <h2 className="text-2xl md:text-3xl font-bold font-headline text-white tracking-tight">
                              {story.title}
                          </h2>
                          <p className="mt-1 max-w-xl text-md text-white/90 line-clamp-2">
                              {story.description}
                          </p>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Adventure &amp; Discovery</h2>
          <StorySection stories={adventureAndDiscovery} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Magic &amp; Wonder</h2>
          <StorySection stories={magicAndWonder} />
        </section>
        
        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Making Friends</h2>
          <StorySection stories={makingFriends} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Growing and Changing</h2>
          <StorySection stories={growingAndChanging} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">New Challenges</h2>
          <StorySection stories={newChallenges} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Right &amp; Wrong</h2>
          <StorySection stories={rightAndWrong} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Friendly Competition</h2>
          <StorySection stories={friendlyCompetition} />
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Facing Fears</h2>
          <StorySection stories={facingFears} />
        </section>
        
      </div>
    </div>
  );
}
