
'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { LoaderCircle } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useParams, useRouter } from 'next/navigation';

interface UserStory {
    id: string;
    title: string;
    story: string;
    imagePrompt: string;
    style: string;
    aspectRatio: '16:9' | '9:16';
    createdAt: {
        seconds: number;
        nanoseconds: number;
    };
}

export default function UserStoryPage() {
    const params = useParams();
    const router = useRouter();
    const { id } = params;
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const storyRef = useMemoFirebase(() => {
        if (!user || typeof id !== 'string') return null;
        return doc(firestore, 'users', user.uid, 'userStories', id);
    }, [firestore, user, id]);

    const { data: story, isLoading: isStoryLoading, error } = useDoc<UserStory>(storyRef);

    if (isUserLoading || isStoryLoading) {
        return (
            <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
                <LoaderCircle className="animate-spin h-12 w-11" />
            </div>
        );
    }
    
    if (!user) {
        router.push('/login');
        return null;
    }

    if (error) {
        return <div className="text-center text-red-500">Error: {error.message}</div>;
    }
    
    if (!story) {
        return <div className="text-center">Story not found.</div>;
    }

    const imageUrl = `https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${story.aspectRatio === '16:9' ? 800 : 450}/${story.aspectRatio === '16:9' ? 450 : 800}`;

    return (
        <div className="container mx-auto px-4 py-8 pt-24 sm:px-6 lg:px-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline tracking-wide text-3xl">
                        {story.title}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className={cn("relative w-full overflow-hidden rounded-lg", {
                        'aspect-video': story.aspectRatio === '16:9',
                        'aspect-[9/16]': story.aspectRatio === '9:16',
                    })}>
                        <Image
                            src={imageUrl}
                            alt={story.title}
                            data-ai-hint={`${story.imagePrompt} ${story.style}`}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <p className="text-lg leading-relaxed whitespace-pre-line">
                        {story.story}
                    </p>
                </CardContent>
            </Card>
            <Button asChild variant="outline" className="mt-4 w-full">
                <Link href="/library">Back to Library</Link>
            </Button>
        </div>
    );
}
