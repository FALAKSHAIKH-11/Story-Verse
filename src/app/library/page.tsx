'use client';

import { collection, query, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { LoaderCircle, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface UserStory {
    id: string;
    title: string;
    story: string;
    videoPrompt: string;
    coverImageUrl?: string;
    style: string;
    aspectRatio: '16:9' | '9:16';
    createdAt: {
        seconds: number;
        nanoseconds: number;
    };
}

function UserStoryCard({ story }: { story: UserStory }) {
    // Priority: Generated Cover -> Default Picsum
    const imageUrl = story.coverImageUrl || `https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${story.aspectRatio === '16:9' ? 800 : 450}/${story.aspectRatio === '16:9' ? 450 : 800}`;
    
    // Safety check for videoPrompt to avoid split() errors
    const imageHint = (story.videoPrompt || story.title).split(' ').slice(0, 2).join(' ');

    return (
        <Link href={`/library/${story.id}`} className="group block h-full">
            <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 bg-card rounded-2xl border-2 border-primary/5">
                <div className={cn("relative w-full overflow-hidden", {
                    'aspect-video': story.aspectRatio === '16:9',
                    'aspect-[9/16]': story.aspectRatio === '9:16',
                })}>
                    <Image
                        src={imageUrl}
                        alt={story.title}
                        data-ai-hint={imageHint}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                 <div className="p-4">
                    <h3 className="text-md font-bold text-foreground truncate font-subheadline">{story.title}</h3>
                </div>
            </Card>
        </Link>
    );
}


export default function LibraryPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userStoriesQuery = useMemoFirebase(() => {
        if (!user) return null;
        const storiesRef = collection(firestore, 'users', user.uid, 'userStories');
        return query(storiesRef, orderBy('createdAt', 'desc'));
    }, [firestore, user]);

    const { data: stories, isLoading: isStoriesLoading, error } = useCollection<UserStory>(userStoriesQuery);

    if (isUserLoading || isStoriesLoading) {
        return (
            <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
                <LoaderCircle className="animate-spin h-12 w-12" />
            </div>
        );
    }
    
    if (!user) {
        return (
            <div className="container mx-auto px-4 py-12 pt-24 pb-24 sm:px-6 lg:px-8 text-center">
                 <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-muted-foreground rounded-lg border-2 border-dashed bg-secondary/20 p-8">
                    <BookOpen className="w-16 h-16 mb-4" />
                    <h2 className="text-2xl font-bold font-headline mb-2">Your Library is Empty</h2>
                    <p className="mb-4 max-w-sm">You need to be logged in to see your saved stories. Log in or create an account to start your collection!</p>
                    <Button asChild>
                        <Link href="/signup">Log In or Sign Up</Link>
                    </Button>
                </div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center text-red-500">Error loading stories: {error.message}</div>;
    }
    
    if (!stories || stories.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 pt-24 pb-24 sm:px-6 lg:px-8 text-center">
                 <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-muted-foreground rounded-lg border-2 border-dashed bg-secondary/20 p-8">
                    <BookOpen className="w-16 h-16 mb-4" />
                    <h2 className="text-2xl font-bold font-headline mb-2">Your Library is Empty</h2>
                    <p className="mb-4 max-w-sm">You haven't created any stories yet. Let's make some magic!</p>
                    <Button asChild>
                        <Link href="/create-story">Create a New Story</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 pt-24 pb-24 sm:px-6 lg:px-8">
            <div className="text-left mb-8">
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
                    My <span className="text-accent">Library</span>
                </h1>
                <p className="mt-2 text-lg text-muted-foreground font-subheadline">All of your wonderful creations, saved in one place.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {stories.map(story => (
                    <UserStoryCard key={story.id} story={story} />
                ))}
            </div>
        </div>
    );
}