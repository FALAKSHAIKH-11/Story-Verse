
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
  const growingAndChanging = stories.filter(s => ['the-kind-bus-riders', 'the-little-fox-and-the-star', 'tommys-rainbow-journey', 'the-sleepless-child-and-the-dream-train', 'tiny-steps-big-fun'].includes(s.id));
  const makingFriends = stories.filter(s => ['the-fishing-friends', 'bonis-big-apple', 'daisy-and-the-giant', 'a-brave-stand', 'bunnys-forest-friends'].includes(s.id));
  const newChallenges = stories.filter(s => ['the-little-red-detective', 'leo-and-bolt', 'peter-pan-sunken-city', 'rios-mountain-journey', 'the-whispering-woods'].includes(s.id));
  const rightAndWrong = stories.filter(s => ['greece-and-eges-park-adventure', 'pistachio-and-sugars-adventure', 'sparkle-and-the-midnight-mango', 'boos-big-discovery', 'the-honest-woodcutter'].includes(s.id));
  const friendlyCompetition = stories.filter(s => ['the-magic-new-year-clock', 'leos-lost-ball', 'the-dance-dreamers', 'leos-kind-race', 'turtle-ninjas-unite'].includes(s.id));
  const facingFears = stories.filter(s => ['the-shadow', 'the-clever-girl-and-the-fox', 'clouds-colourful-feelings', 'the-cloud-catcher', 'yanas-sweet-sleep'].includes(s.id));
  const exploreAndImagine = stories.filter(s => ['alphabet-adventure', 'little-red-riding-hood', 'space-quest', 'magic-forest', 'lion-king-kindness'].includes(s.id));
  const wonderAndWhimsy = stories.filter(s => ['unicorn-quest', 'a-new-years-wish', 'jahandars-flying-dreams', 'rapunzels-magical-escape', 'the-crystal-bond'].includes(s.id));


  const mainCarouselPlugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  const StorySection = ({ title, stories, categoryId }: { title: string, stories: (typeof stories), categoryId: string }) => (
    <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold font-subheadline">{title}</h2>
            <Button asChild variant="link" className="text-muted-foreground">
                <Link href={`/stories/${categoryId}`}>See more</Link>
            </Button>
        </div>
        <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
        >
            <CarouselContent className="-ml-2 md:-ml-4">
                {stories.map((story, index) => (
                    <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
                        <StoryCard story={story} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
        </Carousel>
    </section>
  );

  return (
    <div className="flex flex-col gap-8 md:gap-12 py-8">
      <div className="-mx-4">
        <Carousel
          plugins={[mainCarouselPlugin.current]}
          opts={{
            loop: true,
            align: "start",
          }}
          className="w-full embla-fade"
          onMouseEnter={mainCarouselPlugin.current.stop}
          onMouseLeave={mainCarouselPlugin.current.reset}
        >
          <CarouselContent className="-ml-4">
            {featuredStories.map((story, index) => {
               const coverImage = PlaceHolderImages.find(
                  (img) => img.id === story.coverImageId
                );
              return (
                <CarouselItem key={index} className="pl-4 basis-4/5 md:basis-1/2 lg:basis-1/3">
                  <Link href={`/story/${story.id}`}>
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                    {coverImage && <Image
                        src={coverImage.imageUrl}
                        alt={story.title}
                        fill
                        className="object-cover"
                        priority={index < 3}
                      />}
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <StorySection title="Explore &amp; Imagine" stories={exploreAndImagine} categoryId="explore-and-imagine" />
        <StorySection title="Wonder &amp; Whimsy" stories={wonderAndWhimsy} categoryId="wonder-and-whimsy" />
        <StorySection title="Making Friends" stories={makingFriends} categoryId="making-friends" />
        <StorySection title="Growing and Changing" stories={growingAndChanging} categoryId="growing-and-changing" />
        <StorySection title="New Challenges" stories={newChallenges} categoryId="new-challenges" />
        <StorySection title="Right &amp; Wrong" stories={rightAndWrong} categoryId="right-and-wrong" />
        <StorySection title="Friendly Competition" stories={friendlyCompetition} categoryId="friendly-competition" />
        <StorySection title="Facing Fears" stories={facingFears} categoryId="facing-fears" />
      </div>
    </div>
  );
}
