'use client';

import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { LoaderCircle, ChevronLeft, Volume2, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useParams, useRouter } from 'next/navigation';
import { TypingText } from '@/components/ui/typing-text';
import { useState } from 'react';
import { generateAudioAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface UserStory {
    id: string;
    title: string;
    story: string;
    imagePrompt: string;
    videoUrl?: string;
    coverImageUrl?: string;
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
    const { toast } = useToast();
    
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [isAudioLoading, setIsAudioLoading] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const storyRef = useMemoFirebase(() => {
        if (!user || typeof id !== 'string') return null;
        return doc(firestore, 'users', user.uid, 'userStories', id);
    }, [firestore, user, id]);

    const { data: story, isLoading: isStoryLoading, error } = useDoc<UserStory>(storyRef);

    const handleReadAloud = async () => {
        if (!story) return;
        setIsAudioLoading(true);
        const result = await generateAudioAction(story.story);
        if (result.success) {
            setAudioUrl(result.audioDataUri);
        } else {
            toast({ variant: "destructive", title: "Voice failed", description: result.error });
        }
        setIsAudioLoading(false);
    };

    if (isUserLoading || isStoryLoading) {
        return (
            <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
                <LoaderCircle className="animate-spin h-12 w-12 text-primary" />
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

    const coverUrl = story.coverImageUrl || `https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${story.aspectRatio === '16:9' ? 800 : 450}/${story.aspectRatio === '16:9' ? 450 : 800}`;
    const videoSrc = story.videoUrl;
    
    const isScreenPal = videoSrc?.includes('screenpal.com');
    const screenPalId = isScreenPal ? videoSrc?.split('/').pop()?.split('?')[0] : null;
    const finalVideoSrc = isScreenPal && screenPalId ? `https://screenpal.com/player/${screenPalId}?autoplay=1` : videoSrc;

    return (
        <div className="container mx-auto px-4 py-8 pt-24 pb-32 max-w-4xl">
            <header className="mb-8 flex items-center justify-between">
                <Button asChild variant="ghost" className="rounded-full">
                    <Link href="/library">
                        <ChevronLeft className="mr-2 h-5 w-5" />
                        Back to Library
                    </Link>
                </Button>
                <div className="flex gap-2">
                    <Button onClick={handleReadAloud} disabled={isAudioLoading} variant="outline" className="rounded-full">
                        {isAudioLoading ? <LoaderCircle className="animate-spin mr-2" /> : <Volume2 className="mr-2 h-5 w-5" />}
                        Read Aloud
                    </Button>
                </div>
            </header>

            <Card className="overflow-hidden rounded-[3rem] border-none shadow-2xl bg-white">
                <div className={cn("relative w-full overflow-hidden bg-black", {
                    'aspect-video': story.aspectRatio === '16:9',
                    'aspect-[9/16]': story.aspectRatio === '9:16',
                })}>
                    {isPlaying && finalVideoSrc ? (
                        isScreenPal ? (
                            <iframe
                                src={finalVideoSrc}
                                className="w-full h-full absolute inset-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        ) : (
                            <video
                                src={finalVideoSrc}
                                className="w-full h-full object-cover"
                                controls
                                autoPlay
                                loop
                            />
                        )
                    ) : (
                        <div className="absolute inset-0">
                            <Image src={coverUrl} alt={story.title} fill className={cn("object-cover", isPlaying ? "opacity-30 blur-md" : "opacity-80")} />
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 text-white p-6 text-center">
                                {finalVideoSrc && (
                                    <button 
                                        onClick={() => setIsPlaying(true)} 
                                        className="group transition-all hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary rounded-full relative"
                                    >
                                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-all"></div>
                                        <PlayCircle className="h-28 w-28 drop-shadow-2xl text-white relative z-10" />
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
                
                <CardHeader className="text-center pt-10 pb-4">
                    <CardTitle className="font-headline tracking-wide text-4xl md:text-5xl text-primary">
                        {story.title}
                    </CardTitle>
                </CardHeader>
                
                <CardContent className="px-10 pb-16">
                    <div className="prose prose-xl mx-auto text-muted-foreground font-subheadline leading-relaxed">
                        <TypingText text={story.story} speed={25} />
                    </div>
                    {audioUrl && (
                      <div className="mt-8 flex justify-center animate-in fade-in slide-in-from-bottom-3">
                        <div className="bg-secondary/30 p-4 rounded-3xl w-full max-w-md border-2 border-primary/10">
                            <audio controls src={audioUrl} className="w-full h-10" autoPlay />
                        </div>
                      </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
