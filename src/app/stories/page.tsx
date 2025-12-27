
'use client';

import React from 'react';
import { StoryCard } from '@/components/features/story-card';
import { stories } from '@/lib/stories';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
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
                    <div className="relative aspect-[16/9] w-full h-64 md:h-80 overflow-hidden rounded-lg">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {adventureAndDiscovery.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Magic &amp; Wonder</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {magicAndWonder.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>
        
        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Making Friends</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {makingFriends.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Growing and Changing</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {growingAndChanging.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">New Challenges</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newChallenges.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Right &amp; Wrong</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {rightAndWrong.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Friendly Competition</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {friendlyCompetition.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-subheadline mb-6">Facing Fears</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {facingFears.map(story => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>
        
      </div>
    </div>
  );
}
