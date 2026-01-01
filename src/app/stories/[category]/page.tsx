

'use client';

import { useParams } from 'next/navigation';
import { stories } from '@/lib/stories';
import { StoryCard } from '@/components/features/story-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Hourglass } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const categories: Record<string, { title: string; storyIds: string[] }> = {
    'explore-and-imagine': {
        title: 'Explore & Imagine',
        storyIds: ['alphabet-adventure', 'ruby-red-adventure', 'space-quest', 'magic-forest', 'lion-king-kindness'],
    },
    'wonder-and-whimsy': {
        title: 'Wonder & Whimsy',
        storyIds: ['unicorn-quest', 'a-new-years-wish', 'jahandars-flying-dreams', 'rapunzels-magical-escape', 'the-crystal-bond'],
    },
    'making-friends': {
        title: 'Making Friends',
        storyIds: ['the-fishing-friends', 'bonis-big-apple', 'daisy-and-the-giant', 'a-brave-stand', 'bunnys-forest-friends'],
    },
    'growing-and-changing': {
        title: 'Growing and Changing',
        storyIds: ['the-kind-bus-riders', 'the-little-fox-and-the-star', 'tommys-rainbow-journey', 'lunas-time-lantern', 'tiny-steps-big-fun'],
    },
    'new-challenges': {
        title: 'New Challenges',
        storyIds: ['the-little-red-detective', 'leo-and-bolt', 'peter-pan-sunken-city', 'rios-mountain-journey', 'the-whispering-woods'],
    },
    'right-and-wrong': {
        title: 'Right & Wrong',
        storyIds: ['greece-and-eges-park-adventure', 'pistachio-and-sugars-adventure', 'sparkle-and-the-midnight-mango', 'boos-big-discovery', 'the-honest-woodcutter'],
    },
    'friendly-competition': {
        title: 'Friendly Competition',
        storyIds: ['the-magic-new-year-clock', 'leos-lost-ball', 'the-dance-dreamers', 'leos-kind-race', 'turtle-ninjas-unite'],
    },
    'facing-fears': {
        title: 'Facing Fears',
        storyIds: ['the-shadow', 'the-clever-girl-and-the-fox', 'clouds-colourful-feelings', 'the-cloud-catcher', 'yanas-sweet-sleep'],
    },
};

const ComingSoonCard = () => (
    <Card className="h-full">
        <CardContent className="flex flex-col items-center justify-center h-full aspect-video bg-muted/50 rounded-2xl">
            <Hourglass className="w-10 h-10 text-muted-foreground mb-2" />
            <p className="text-sm font-semibold text-muted-foreground">Coming Soon</p>
        </CardContent>
    </Card>
)

export default function CategoryPage() {
    const params = useParams();
    const { category: categoryId } = params;

    const category = typeof categoryId === 'string' ? categories[categoryId] : undefined;
    const allStories = stories; // Get all stories

    if (!category) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold">Category not found</h1>
                <Button asChild variant="link" className="mt-4">
                    <Link href="/stories">Back to stories</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
             <div className="flex items-center mb-8">
                <Button asChild variant="ghost" size="icon">
                    <Link href="/stories">
                        <ArrowLeft />
                        <span className="sr-only">Back to stories</span>
                    </Link>
                </Button>
                <h1 className="text-3xl md:text-4xl font-bold font-headline text-foreground tracking-tight ml-2">
                    All Stories
                </h1>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {allStories.map(story => (
                    <StoryCard key={story.id} story={story} />
                ))}
                <ComingSoonCard />
            </div>
        </div>
    );
}
