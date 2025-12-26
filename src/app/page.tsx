import { stories } from '@/lib/stories';
import { StoryCard } from '@/components/features/story-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Cloud, Sparkle } from 'lucide-react';
import './animations.css';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'home-hero');

  return (
    <div className="w-full">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-sky-200 via-purple-200 to-peach-200">
        <div className="stars"></div>
        <div className="twinkling"></div>
        <div className="clouds"></div>
        <div className="bubbles">
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
            <div className="bubble"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="container relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 
              className="text-6xl md:text-8xl font-bold font-headline text-white tracking-wider leading-tight animate-float"
              style={{textShadow: '0 4px 8px rgba(0,0,0,0.2)'}}
            >
              Story
              <br />
              <span className="text-yellow-300">Verse</span>
            </h1>
            <p className="mt-6 max-w-lg mx-auto md:mx-0 text-lg text-white/90 font-medium">
              Dive into magical worlds where YOU are the hero. Every choice you make creates a new story. Ready to play?
            </p>
             <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="font-bold text-lg rounded-full shadow-lg transition-transform duration-200 hover:scale-110 hover:shadow-xl hover:bg-accent/90">
                <Link href="#story-carousel">Choose a Story</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold text-lg rounded-full shadow-lg transition-transform duration-200 hover:scale-110 hover:shadow-xl">
                <Link href="/customize">Create Your Hero</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96 animate-float" style={{animationDelay: '0.5s'}}>
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* Story Carousel */}
      <section id="story-carousel" className="py-16 md:py-24 bg-white/50 backdrop-blur-sm">
        <div className="container">
           <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
              Pick Your Tale
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Which world will you jump into today?
            </p>
          </div>
          
          <Carousel 
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {stories.map((story) => (
                <CarouselItem key={story.id} className="sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="p-1">
                    <StoryCard story={story} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
