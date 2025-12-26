'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getStoryById, type Story, type StoryNode, type StoryChoice, type MiniGame } from '@/lib/stories';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CornerUpLeft } from 'lucide-react';
import Link from 'next/link';
import { DrawingCanvas } from '@/components/features/drawing-canvas';
import { useToast } from '@/hooks/use-toast';

function MiniGamePuzzle({ minigame, onComplete }: { minigame: MiniGame, onComplete: () => void }) {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const answer = new FormData(e.currentTarget).get('answer') as string;
        if (answer.toLowerCase().includes('map')) {
            toast({
                title: "Correct!",
                description: "You solved the riddle!",
            });
            onComplete();
        } else {
            toast({
                variant: 'destructive',
                title: "Not quite...",
                description: "That's not the right answer. Try again!",
            });
        }
    }

    return (
        <Card className="mt-4 bg-secondary/50">
            <CardHeader>
                <CardTitle>Puzzle Time!</CardTitle>
                <CardDescription>{minigame.prompt}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input name="answer" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Your answer..." />
                    <Button type="submit">Submit</Button>
                </form>
            </CardContent>
        </Card>
    )
}

export default function StoryPage() {
  const params = useParams();
  const { id } = params;
  const [story, setStory] = useState<Story | null>(null);
  const [currentNode, setCurrentNode] = useState<StoryNode | null>(null);
  const [key, setKey] = useState(0); // Used to re-render components

  useEffect(() => {
    if (typeof id === 'string') {
      const foundStory = getStoryById(id);
      if (foundStory) {
        setStory(foundStory);
        setCurrentNode(foundStory.nodes[foundStory.startNodeId]);
      }
    }
  }, [id]);
  
  const handleChoice = (choice: StoryChoice) => {
    if (story) {
      const nextNode = story.nodes[choice.nextNodeId];
      setCurrentNode(nextNode);
      setKey(prev => prev + 1); // Force re-render of scene
    }
  };

  const handleMinigameComplete = (nodeId: number) => {
     if (story) {
      const nextNode = story.nodes[nodeId];
      setCurrentNode(nextNode);
      setKey(prev => prev + 1);
    }
  }

  if (!story || !currentNode) {
    return <div className="flex justify-center items-center h-screen">Loading story...</div>;
  }

  const image = PlaceHolderImages.find((img) => img.id === currentNode.imageId);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card key={key} className="overflow-hidden animate-in fade-in duration-500">
        <CardHeader className="p-0">
          {image && (
            <div className="relative h-64 md:h-96 w-full">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-lg md:text-xl leading-relaxed text-foreground/90">{currentNode.text}</p>
          {currentNode.minigame && currentNode.minigame.type === 'puzzle' && (
            <MiniGamePuzzle minigame={currentNode.minigame} onComplete={() => handleMinigameComplete(currentNode.minigame!.onCompleteNextNodeId)} />
          )}
           {currentNode.minigame && currentNode.minigame.type === 'drawing' && (
            <DrawingCanvas prompt={currentNode.minigame.prompt} onComplete={() => handleMinigameComplete(currentNode.minigame!.onCompleteNextNodeId)} />
          )}

        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-col sm:flex-row gap-4">
          {currentNode.isEnd ? (
            <Button asChild className="w-full sm:w-auto">
              <Link href="/">
                <CornerUpLeft className="mr-2 h-4 w-4" />
                Back to Stories
              </Link>
            </Button>
          ) : (
            currentNode.choices?.map((choice, index) => (
              <Button key={index} onClick={() => handleChoice(choice)} className="w-full sm:w-auto" variant={index > 0 ? 'secondary' : 'default'}>
                {choice.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ))
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
