
'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { generateStoryAction, generateAudioAction, generateMagicImageAction } from '@/app/actions';
import { type GenerateStoryOutput } from '@/ai/flows/generate-story';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, WandSparkles, Volume2, Image as ImageIcon, Sparkles, RefreshCcw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { TypingText } from '@/components/ui/typing-text';
import { useToast } from '@/hooks/use-toast';

const plotOptions = [
    'Growing & Changing',
    'Adventure & Discovery',
    'Magic & Wonder',
    'Making Friends',
    'New Challenges',
    'Facing Fears',
    'Right & Wrong',
    'Friendly Competition',
];

const moralOptions = [
    'Being Truthful',
    'Showing Kindness',
    'Understanding Others',
    'Finding Courage',
    'Taking Responsibility',
    'Giving Love',
    'Staying Loyal',
    'Learning Forgiveness',
];

const styleOptions = [
    'Cartoon',
    'Fairy Tale',
    'Watercolor',
    'Anime',
    '3D Render',
    'Pixar',
];

const languageOptions = [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Japanese',
];

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-3 animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
        <h2 className="text-xl font-bold font-subheadline tracking-wide flex items-center gap-2">
          {title}
        </h2>
        {children}
    </div>
)

const OptionPill = ({ option, isSelected, onToggle }: { option: string, isSelected: boolean, onToggle: (option: string) => void }) => (
    <motion.div whileTap={{ scale: 0.95 }}>
        <button
            type="button"
            onClick={() => onToggle(option)}
            className={cn(
                'px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200',
                isSelected
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105'
                    : 'bg-muted/50 hover:bg-muted border-transparent'
            )}
        >
            {option}
        </button>
    </motion.div>
);

export default function CreateStoryPage() {
  const [story, setStory] = useState<GenerateStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [prompt, setPrompt] = useState('');
  const [selectedPlot, setSelectedPlot] = useState<string[]>([]);
  const [selectedMoral, setSelectedMoral] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string | null>('3D Render');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [age, setAge] = useState<number>(6);
  const [language, setLanguage] = useState<string>('English');
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleSelection = (option: string, selection: string[], setSelection: React.Dispatch<React.SetStateAction<string[]>>) => {
    setSelection(prev => 
      prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
    );
  };

  const handleStyleSelect = (style: string) => {
    setSelectedStyle(prev => prev === style ? null : style);
  };

  async function onSubmit() {
    if (!user) {
        setError("You must be logged in to create a story. Please sign up or log in.");
        return;
    }
    if (selectedPlot.length === 0 || selectedMoral.length === 0 || !selectedStyle) {
        setError("Please make a selection for plot, moral, and style.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setStory(null);
    setAudioUrl(null);
    setCustomImageUrl(null);

    // Call server action for AI generation
    const result = await generateStoryAction({
        prompt,
        plot: selectedPlot,
        moral: selectedMoral,
        style: selectedStyle,
        aspectRatio: aspectRatio,
        age: age,
        language: language,
    });

    if (result.success) {
      setStory(result.data);
      toast({ title: "Magic Complete!", description: "Your story has been written." });

      // Save to Firestore on the client side
      const storiesRef = collection(firestore, 'users', user.uid, 'userStories');
      addDocumentNonBlocking(storiesRef, {
        userId: user.uid,
        ...result.data,
        style: selectedStyle,
        aspectRatio: aspectRatio,
        createdAt: serverTimestamp(),
      });
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  }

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

  const handleGenerateMagicImage = async () => {
    if (!story) return;
    setIsImageLoading(true);
    const result = await generateMagicImageAction(story.imagePrompt, selectedStyle || 'Pixar 3D');
    if (result.success) {
      setCustomImageUrl(result.imageUrl);
      toast({ title: "Illustration Painted!", description: "A unique cover was created for you." });
    } else {
      toast({ variant: "destructive", title: "Magic Illustration failed", description: result.error });
    }
    setIsImageLoading(false);
  };

  if (isUserLoading) {
    return (
        <div className="flex justify-center items-center h-screen">
            <LoaderCircle className="animate-spin h-12 w-12 text-primary" />
        </div>
    );
  }

  if (story) {
    return (
        <div className="container mx-auto px-4 py-8 pt-24 pb-32 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="overflow-hidden shadow-2xl rounded-3xl border-none">
                  <div className={cn("relative w-full overflow-hidden bg-muted", {
                      'aspect-video': aspectRatio === '16:9',
                      'aspect-[9/16]': aspectRatio === '9:16',
                  })}>
                      <AnimatePresence mode="wait">
                        {customImageUrl ? (
                          <motion.div key="custom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                            <Image
                              src={customImageUrl}
                              alt={story.title}
                              fill
                              className="object-cover"
                            />
                          </motion.div>
                        ) : (
                          <motion.div key="placeholder" className="absolute inset-0">
                             <Image
                              src={`https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${aspectRatio === '16:9' ? 800 : 450}/${aspectRatio === '16:9' ? 450 : 800}`}
                              alt={story.title}
                              data-ai-hint={`${story.imagePrompt} ${selectedStyle}`}
                              fill
                              className={cn("object-cover", isImageLoading && "blur-md scale-105")}
                              />
                              {isImageLoading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                  <LoaderCircle className="animate-spin h-12 w-12 text-white" />
                                </div>
                              )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      <div className="absolute bottom-4 right-4 flex gap-2">
                        {!customImageUrl && (
                          <Button 
                            onClick={handleGenerateMagicImage} 
                            disabled={isImageLoading}
                            className="rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white border-white/20"
                            variant="outline"
                            size="sm"
                          >
                            {isImageLoading ? <LoaderCircle className="animate-spin mr-2" /> : <ImageIcon className="mr-2 h-4 w-4" />}
                            Magic Illustration
                          </Button>
                        )}
                        <Button 
                          onClick={handleReadAloud} 
                          disabled={isAudioLoading}
                          className="rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white border-white/20"
                          variant="outline"
                          size="sm"
                        >
                          {isAudioLoading ? <LoaderCircle className="animate-spin mr-2" /> : <Volume2 className="mr-2 h-4 w-4" />}
                          Read Aloud
                        </Button>
                      </div>
                  </div>

                  <CardHeader className="text-center pt-8">
                    <CardTitle className="font-headline tracking-wide text-4xl text-primary">
                        {story.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-12">
                    <TypingText text={story.story} />
                    
                    {audioUrl && (
                      <div className="mt-8 flex justify-center animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <audio ref={audioRef} controls src={audioUrl} className="w-full max-w-md h-12" autoPlay />
                      </div>
                    )}
                  </CardContent>
              </Card>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button onClick={() => setStory(null)} variant="outline" size="lg" className="rounded-2xl h-14">
                  <RefreshCcw className="mr-2" /> Create Another Story
                </Button>
                <Button onClick={() => router.push('/library')} size="lg" className="rounded-2xl h-14 shadow-lg">
                  View My Library
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 pt-24 pb-32 sm:px-6 lg:px-8">
      <div className="text-left mb-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4"
        >
          <Sparkles size={16} />
          STORY STUDIO
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-foreground tracking-tight">
          Create a <span className="text-accent">Custom</span> Story
        </h1>
        <p className="mt-4 text-xl text-muted-foreground font-subheadline">
          Fill in the magical details and watch your adventure come to life!
        </p>
      </div>

      <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
        }}
        className="space-y-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Section title="Story Language">
                <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                        {languageOptions.map(lang => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Section>
            <Section title="Reader's Age">
                <Input 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(Number(e.target.value))}
                    min={2}
                    max={12}
                    className="h-12 rounded-xl"
                />
            </Section>
        </div>
        
        <Section title="Format">
            <Tabs value={aspectRatio} onValueChange={(value) => setAspectRatio(value as '16:9' | '9:16')} className="w-full">
                <TabsList className="grid w-full grid-cols-2 h-12 bg-muted p-1 rounded-xl">
                    <TabsTrigger value="16:9" className="rounded-lg">Horizontal (16:9)</TabsTrigger>
                    <TabsTrigger value="9:16" className="rounded-lg">Vertical (9:16)</TabsTrigger>
                </TabsList>
            </Tabs>
        </Section>

        <Section title="What's the adventure about?">
            <Textarea 
                placeholder="e.g., A brave mouse searching for the cheese moon."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] rounded-2xl p-4 text-lg border-2 focus:ring-primary"
            />
        </Section>
        
        <Section title="Choose Plot Themes">
            <div className="flex flex-wrap gap-2">
                {plotOptions.map(option => (
                    <OptionPill key={option} option={option} isSelected={selectedPlot.includes(option)} onToggle={() => toggleSelection(option, selectedPlot, setSelectedPlot)} />
                ))}
            </div>
        </Section>

        <Section title="Pick a Moral Lesson">
            <div className="flex flex-wrap gap-2">
                {moralOptions.map(option => (
                    <OptionPill key={option} option={option} isSelected={selectedMoral.includes(option)} onToggle={() => toggleSelection(option, selectedMoral, setSelectedMoral)} />
                ))}
            </div>
        </Section>
        
        <Section title="Art Style">
            <div className="flex flex-wrap gap-2">
                {styleOptions.map(option => (
                     <OptionPill key={option} option={option} isSelected={selectedStyle === option} onToggle={() => handleStyleSelect(option)} />
                ))}
            </div>
        </Section>

        {error && (
          <Alert variant="destructive" className="rounded-2xl">
            <AlertTitle>Magic Fizzled Out</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="sticky bottom-24 pb-4 z-30">
            <Button type="submit" disabled={isLoading || isUserLoading} size="lg" className="w-full h-16 text-xl rounded-2xl shadow-2xl shadow-primary/40 bg-primary hover:scale-[1.02] transition-transform">
            {isLoading || isUserLoading ? (
                <LoaderCircle className="animate-spin h-8 w-8" />
            ) : (
                <>
                <WandSparkles className="mr-2 h-6 w-6" />
                Generate My Story
                </>
            )}
            </Button>
        </div>
      </form>
    </div>
  );
}
