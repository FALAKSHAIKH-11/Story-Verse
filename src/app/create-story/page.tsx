
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

import { generateStoryAction } from '@/app/actions';
import { type GenerateStoryOutput } from '@/ai/flows/generate-story';
import { useUser } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, WandSparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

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
        <h2 className="text-xl font-bold font-subheadline tracking-wide">{title}</h2>
        {children}
    </div>
)

const OptionPill = ({ option, isSelected, onToggle }: { option: string, isSelected: boolean, onToggle: (option: string) => void }) => (
    <motion.div whileTap={{ scale: 0.95 }}>
        <button
            type="button"
            onClick={() => onToggle(option)}
            className={cn(
                'px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-200',
                isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 hover:bg-muted'
            )}
        >
            {option}
        </button>
    </motion.div>
);

export default function CreateStoryPage() {
  const [story, setStory] = useState<GenerateStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  const [prompt, setPrompt] = useState('');
  const [selectedPlot, setSelectedPlot] = useState<string[]>([]);
  const [selectedMoral, setSelectedMoral] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [age, setAge] = useState<number>(6);
  const [language, setLanguage] = useState<string>('English');
  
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

    const result = await generateStoryAction({
        userId: user.uid,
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
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  }

  if (isUserLoading) {
    return (
        <div className="flex justify-center items-center h-screen">
            <LoaderCircle className="animate-spin h-12 w-12" />
        </div>
    );
  }

  if (story) {
    return (
        <div className="container mx-auto px-4 py-8 pt-24 pb-32 sm:px-6 lg:px-8">
            <Card className="animate-in fade-in duration-500">
                <CardHeader>
                <CardTitle className="font-headline tracking-wide text-3xl">
                    {story.title}
                </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className={cn("relative w-full overflow-hidden rounded-lg", {
                    'aspect-video': aspectRatio === '16:9',
                    'aspect-[9/16]': aspectRatio === '9:16',
                })}>
                    <Image
                    src={`https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${aspectRatio === '16:9' ? 800 : 450}/${aspectRatio === '16:9' ? 450 : 800}`}
                    alt={story.title}
                    data-ai-hint={`${story.imagePrompt} ${selectedStyle}`}
                    fill
                    className="object-cover"
                    />
                </div>
                <p className="text-lg leading-relaxed whitespace-pre-line">
                    {story.story}
                </p>
                </CardContent>
            </Card>
            <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Button onClick={() => setStory(null)} variant="outline" className="w-full">Create Another Story</Button>
                <Button onClick={() => router.push('/library')} className="w-full">View My Library</Button>
            </div>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 pt-24 pb-32 sm:px-6 lg:px-8">
      <div className="text-left mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
          Create a <span className="text-accent">custom</span> story
        </h1>
      </div>

      <form
        onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
        }}
        className="space-y-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Section title="Select a Language">
                <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                        {languageOptions.map(lang => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Section>
            <Section title="Set Reader's Age">
                <Input 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(Number(e.target.value))}
                    min={2}
                    max={12}
                    className="w-full"
                />
            </Section>
        </div>
        
        <Section title="Aspect Ratio">
            <Tabs value={aspectRatio} onValueChange={(value) => setAspectRatio(value as '16:9' | '9:16')} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="16:9">Horizontal (16:9)</TabsTrigger>
                    <TabsTrigger value="9:16">Vertical (9:16)</TabsTrigger>
                </TabsList>
            </Tabs>
        </Section>

        <Section title="What's the story about?">
            <Textarea 
                placeholder="e.g., A friendly dragon who is afraid of heights."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[100px]"
            />
        </Section>
        
        <Section title="Set the plot">
            <div className="flex flex-wrap gap-2">
                {plotOptions.map(option => (
                    <OptionPill key={option} option={option} isSelected={selectedPlot.includes(option)} onToggle={() => toggleSelection(option, selectedPlot, setSelectedPlot)} />
                ))}
            </div>
        </Section>

        <Section title="Define the moral">
            <div className="flex flex-wrap gap-2">
                {moralOptions.map(option => (
                    <OptionPill key={option} option={option} isSelected={selectedMoral.includes(option)} onToggle={() => toggleSelection(option, selectedMoral, setSelectedMoral)} />
                ))}
            </div>
        </Section>
        
        <Section title="Select a visual style">
            <div className="flex flex-wrap gap-2">
                {styleOptions.map(option => (
                     <OptionPill key={option} option={option} isSelected={selectedStyle === option} onToggle={() => handleStyleSelect(option)} />
                ))}
            </div>
        </Section>

        {error && (
          <Alert variant="destructive">
            <AlertTitle>Hold on!</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="sticky bottom-24 pb-2 z-30">
            <Button type="submit" disabled={isLoading || isUserLoading} size="lg" className="w-full h-14 text-lg rounded-2xl shadow-2xl shadow-primary/30">
            {isLoading || isUserLoading ? (
                <LoaderCircle className="animate-spin" />
            ) : (
                <>
                <WandSparkles className="mr-2 h-5 w-5" />
                Generate
                </>
            )}
            </Button>
        </div>
      </form>
    </div>
  );
}
