import { stories } from '@/lib/stories';
import { StoryCard } from '@/components/features/story-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'home-hero');

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/10 pt-16 pb-20 md:pt-24 md:pb-28">
         <div className="absolute inset-0">
          <div className="absolute inset-0 bg-background" style={{clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)'}}></div>
        </div>
        <div className="container relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold font-headline text-primary tracking-wider leading-tight drop-shadow-lg">
              Your Next
              <br />
              <span className="text-accent">Adventure</span> Awaits!
            </h1>
            <p className="mt-6 max-w-lg mx-auto md:mx-0 text-lg text-muted-foreground">
              Dive into magical worlds where YOU are the hero. Every choice you make creates a new story. Ready to play?
            </p>
             <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="font-bold text-lg">
                <Link href="#story-carousel">Choose a Story</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
                <Link href="/customize">Create Your Hero</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 md:h-96">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-contain"
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* Story Carousel */}
      <section id="story-carousel" className="py-16 md:py-24">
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
