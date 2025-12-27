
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
import { Button } from '@/components/ui/button';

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

  const StorySection = ({ title, stories }: { title: string, stories: (typeof adventureAndDiscovery) }) => (
    <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold font-subheadline">{title}</h2>
            <Button variant="link" asChild>
                <Link href="#">See more</Link>
            </Button>
        </div>
        <div className="flex overflow-x-auto gap-4 -mx-4 px-4 pb-4">
            {stories.map((story, index) => (
                <div key={index} className="min-w-[150px] sm:min-w-[200px]">
                    <StoryCard story={story} />
                </div>
            ))}
        </div>
    </section>
  );

  return (
    <div className="flex flex-col gap-8 md:gap-12 py-8">
      <div className="-mx-4">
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
          <CarouselContent className="-ml-4">
            {featuredStories.map((story, index) => {
               const coverImage = PlaceHolderImages.find(
                  (img) => img.id === story.coverImageId
                );
              return (
                <CarouselItem key={index} className="pl-4 basis-4/5 md:basis-1/2 lg:basis-1/3">
                  <Link href={`/story/${story.id}`}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    {coverImage && <Image
                        src={coverImage.imageUrl}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority={index < 3}
                      />}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-4">
                          <h2 className="text-xl md:text-2xl font-bold font-headline text-white tracking-tight">
                              {story.title}
                          </h2>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <StorySection title="Adventure & Discovery" stories={adventureAndDiscovery} />
        <StorySection title="Magic & Wonder" stories={magicAndWonder} />
        <StorySection title="Making Friends" stories={makingFriends} />
        <StorySection title="Growing and Changing" stories={growingAndChanging} />
        <StorySection title="New Challenges" stories={newChallenges} />
        <StorySection title="Right & Wrong" stories={rightAndWrong} />
        <StorySection title="Friendly Competition" stories={friendlyCompetition} />
        <StorySection title="Facing Fears" stories={facingFears} />
      </div>
    </div>
  );
}
