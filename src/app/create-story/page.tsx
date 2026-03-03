'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { generateStoryAction, generateAudioAction, generateVideoAction, generateMagicImageAction } from '@/app/actions';
import { type GenerateStoryOutput } from '@/ai/flows/generate-story';
import { useUser, useFirestore, addDocumentNonBlocking, updateDocumentNonBlocking, useDoc, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, doc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, WandSparkles, Volume2, Film, Sparkles, RefreshCcw, Star, Music, BookOpen, PlayCircle, AlertTriangle, Compass, UserCircle, Image as ImageIcon, X } from 'lucide-react';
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
import Link from 'next/link';

const plotOptions = [
    { label: 'Growing & Changing', icon: '🌱' },
    { label: 'Adventure & Discovery', icon: '🗺️' },
    { label: 'Magic & Wonder', icon: '✨' },
    { label: 'Making Friends', icon: '🤝' },
    { label: 'New Challenges', icon: '🧗' },
    { label: 'Facing Fears', icon: '🦁' },
    { label: 'Right & Wrong', icon: '⚖️' },
    { label: 'Friendly Competition', icon: '🏁' },
];

const moralOptions = [
    { label: 'Being Truthful', icon: '💎' },
    { label: 'Showing Kindness', icon: '🧡' },
    { label: 'Understanding Others', icon: '🌍' },
    { label: 'Finding Courage', icon: '🛡️' },
    { label: 'Taking Responsibility', icon: '🗝️' },
    { label: 'Giving Love', icon: '🎁' },
    { label: 'Staying Loyal', icon: '🐕' },
    { label: 'Learning Forgiveness', icon: '🕊️' },
];

const styleOptions = [
    { label: 'Cartoon', icon: '🎨' },
    { label: 'Fairy Tale', icon: '🏰' },
    { label: 'Watercolor', icon: '🖌️' },
    { label: 'Anime', icon: '🎌' },
    { label: '3D Render', icon: '🧊' },
    { label: 'Pixar', icon: '🎬' },
];

const languageOptions = [
    'English',
    'Spanish',
    'French',
    'German',
    'Italian',
    'Japanese',
];

const Section = ({ title, children, icon: Icon }: { title: string, children: React.ReactNode, icon?: any }) => (
    <div className="space-y-4 animate-in fade-in-50 slide-in-from-bottom-5 duration-700">
        <h2 className="text-2xl font-bold font-subheadline tracking-tight flex items-center gap-2 text-primary">
          {Icon && <Icon className="h-6 w-6" />}
          {title}
        </h2>
        <div className="bg-card/50 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-primary/10 shadow-inner">
            {children}
        </div>
    </div>
)

const OptionPill = ({ option, icon, isSelected, onToggle }: { option: string, icon: string, isSelected: boolean, onToggle: (option: string) => void }) => (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <button
            type="button"
            onClick={() => onToggle(option)}
            className={cn(
                'px-6 py-3 rounded-full border-2 text-sm font-bold transition-all duration-300 flex items-center gap-2 shadow-sm',
                isSelected
                    ? 'bg-primary text-primary-foreground border-primary shadow-xl scale-105 -rotate-1'
                    : 'bg-white hover:bg-muted border-primary/20 hover:border-primary/40 text-muted-foreground'
            )}
        >
            <span className="text-lg">{icon}</span>
            {option}
        </button>
    </motion.div>
);

export default function CreateStoryPage() {
  const [story, setStory] = useState<GenerateStoryOutput | null>(null);
  const [currentStoryId, setCurrentStoryId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  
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

  // Fetch the current character
  const characterRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'characters', 'current');
  }, [firestore, user]);

  const { data: characterData } = useDoc(characterRef);

  const toggleSelection = (option: string, selection: string[], setSelection: React.Dispatch<React.SetStateAction<string[]>>) => {
    setSelection(prev => 
      prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
    );
  };

  const handleStyleSelect = (style: string) => {
    setSelectedStyle(prev => prev === style ? null : style);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast({ variant: "destructive", title: "Image too large", description: "Please upload an image smaller than 2MB." });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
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
    setCustomVideoUrl(null);
    setCoverImageUrl(null);
    setCurrentStoryId(null);

    const result = await generateStoryAction({
        prompt,
        plot: selectedPlot,
        moral: selectedMoral,
        style: selectedStyle,
        aspectRatio: aspectRatio,
        age: age,
        language: language,
        referenceImage: referenceImage || undefined,
        character: characterData ? {
          name: characterData.name,
          role: characterData.role,
          hair: characterData.hair,
          outfit: characterData.outfit,
          accessory: characterData.accessory,
          skinTone: characterData.skinTone,
          personality: characterData.personality,
        } : undefined
    });

    if (result.success) {
      setStory(result.data);
      
      // Immediately generate a cover image that matches the story text
      setIsImageLoading(true);
      const imageResult = await generateMagicImageAction(
        `${result.data.title}: ${result.data.videoPrompt}`,
        selectedStyle || 'Pixar-inspired 3D render'
      );
      
      let finalCoverUrl = null;
      if (imageResult.success) {
        setCoverImageUrl(imageResult.imageUrl);
        finalCoverUrl = imageResult.imageUrl;
      }
      setIsImageLoading(false);

      toast({ title: "Magic Complete!", description: "Your story and cover art are ready." });

      const storiesRef = collection(firestore, 'users', user.uid, 'userStories');
      const docRef = await addDocumentNonBlocking(storiesRef, {
        userId: user.uid,
        ...result.data,
        style: selectedStyle,
        aspectRatio: aspectRatio,
        coverImageUrl: finalCoverUrl,
        referenceImage: referenceImage || null,
        createdAt: serverTimestamp(),
        characterName: characterData?.name || "Hero"
      });
      if (docRef) {
          setCurrentStoryId(docRef.id);
      }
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

  const handleAnimateStory = async () => {
    if (!story || !currentStoryId || !user) return;
    setIsVideoLoading(true);
    
    const videoResult = await generateVideoAction({
      prompt: `Cinematic animation in ${selectedStyle} style: ${story.videoPrompt}`,
      aspectRatio: aspectRatio,
    });

    if (videoResult.success) {
      setCustomVideoUrl(videoResult.data.videoDataUri);
      
      // Update story with video URL in background
      const storyRef = doc(firestore, 'users', user.uid, 'userStories', currentStoryId);
      updateDocumentNonBlocking(storyRef, {
          videoUrl: videoResult.data.videoDataUri
      });

      toast({ title: "Magic Cinema!", description: "Your story has come to life." });
    } else {
      toast({ variant: "destructive", title: "Video magic failed", description: videoResult.error });
    }
    setIsVideoLoading(false);
  };

  if (isUserLoading) {
    return (
        <div className="flex justify-center items-center h-screen bg-background">
            <motion.div 
                animate={{ rotate: 360 }} 
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
                <Sparkles className="h-16 w-16 text-primary" />
            </motion.div>
        </div>
    );
  }

  if (story) {
    // Safety check for videoPrompt hint
    const imageHint = (story.videoPrompt || story.title).split(' ').slice(0, 2).join(' ');

    return (
        <div className="container mx-auto px-4 py-8 pt-24 pb-32 max-w-4xl">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
            >
              <Card className="overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[3rem] border-none bg-white">
                  <div className={cn("relative w-full overflow-hidden bg-black group", {
                      'aspect-video': aspectRatio === '16:9',
                      'aspect-[9/16]': aspectRatio === '9:16',
                  })}>
                      <AnimatePresence mode="wait">
                        {customVideoUrl ? (
                          <motion.div key="video" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                            <video
                              src={customVideoUrl}
                              className="w-full h-full object-cover"
                              controls
                              autoPlay
                              loop
                            />
                          </motion.div>
                        ) : (
                          <motion.div key="poster" className="absolute inset-0 flex flex-col items-center justify-center">
                             {coverImageUrl ? (
                               <Image
                                src={coverImageUrl}
                                alt={story.title}
                                fill
                                className={cn("object-cover transition-all", isVideoLoading && "blur-md scale-105 opacity-50")}
                                />
                             ) : (
                               <Image
                                src={`https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${aspectRatio === '16:9' ? 800 : 450}/${aspectRatio === '16:9' ? 450 : 800}`}
                                alt={story.title}
                                data-ai-hint={imageHint}
                                fill
                                className={cn("object-cover opacity-50 blur-[2px]", isVideoLoading && "blur-md scale-105")}
                                />
                             )}
                              <div className="z-10 text-center text-white p-6">
                                  {isVideoLoading ? (
                                      <div className="space-y-6">
                                          <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                            className="mx-auto"
                                          >
                                            <Compass className="h-20 w-20 text-primary drop-shadow-lg" />
                                          </motion.div>
                                          <div className="space-y-2">
                                            <p className="text-2xl font-headline drop-shadow-md">Weaving Motion Magic...</p>
                                            <p className="text-sm opacity-80 font-subheadline">This takes about a minute to bring your story to life! ✨</p>
                                          </div>
                                      </div>
                                  ) : isImageLoading ? (
                                     <div className="space-y-4">
                                        <LoaderCircle className="h-12 w-12 animate-spin mx-auto text-primary" />
                                        <p className="font-subheadline text-xl">Painting your story...</p>
                                     </div>
                                  ) : null}
                              </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      <div className="absolute bottom-6 right-6 flex flex-col sm:flex-row gap-3 z-20">
                        {!customVideoUrl && !isVideoLoading && !isImageLoading && (
                          <Button 
                            onClick={handleAnimateStory} 
                            disabled={isVideoLoading}
                            className="rounded-full bg-primary/90 backdrop-blur-md hover:bg-primary text-white shadow-xl h-12 px-6"
                            variant="default"
                          >
                            <Film className="mr-2 h-5 w-5" />
                            Animate My Story
                          </Button>
                        )}
                        <Button 
                          onClick={handleReadAloud} 
                          disabled={isAudioLoading}
                          className="rounded-full bg-accent/90 backdrop-blur-md hover:bg-accent text-accent-foreground shadow-xl h-12 px-6"
                          variant="default"
                        >
                          {isAudioLoading ? <LoaderCircle className="animate-spin mr-2" /> : <Volume2 className="mr-2 h-5 w-5" />}
                          Read Aloud
                        </Button>
                      </div>
                  </div>

                  <CardHeader className="text-center pt-12 pb-6">
                    <CardTitle className="font-headline tracking-wide text-5xl md:text-6xl text-primary leading-tight px-4">
                        {story.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-10 pb-16">
                    <div className="prose prose-xl mx-auto text-muted-foreground font-subheadline leading-relaxed">
                        <TypingText text={story.story} speed={30} />
                    </div>
                    
                    {audioUrl && (
                      <div className="mt-12 flex justify-center animate-in fade-in slide-in-from-bottom-5 duration-700">
                        <div className="bg-secondary/30 p-4 rounded-3xl w-full max-w-md border-2 border-primary/10">
                            <audio ref={audioRef} controls src={audioUrl} className="w-full h-10" autoPlay />
                        </div>
                      </div>
                    )}
                  </CardContent>
              </Card>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Button onClick={() => setStory(null)} variant="outline" size="lg" className="rounded-3xl h-16 text-lg border-2 hover:bg-muted font-bold">
                  <RefreshCcw className="mr-2 h-6 w-6" /> Create Another Story
                </Button>
                <Button onClick={() => router.push('/library')} size="lg" className="rounded-3xl h-16 text-lg shadow-2xl bg-primary hover:scale-[1.02] transition-transform font-bold">
                  <BookOpen className="mr-2 h-6 w-6" /> My Treasure Library
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 py-8 pt-24 pb-32 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/20 text-primary rounded-full text-sm font-black tracking-widest shadow-sm"
            >
              <WandSparkles size={20} className="animate-pulse" />
              MAGIC CINEMA STUDIO
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-bold font-headline text-foreground tracking-tight leading-tight">
              Let's Make <span className="text-accent drop-shadow-sm">Magic!</span>
            </h1>
            <p className="mt-4 text-2xl text-muted-foreground font-subheadline max-w-2xl mx-auto">
              Choose your ingredients and let the AI weave a magical animated adventure just for you!
            </p>
          </div>

          {!characterData && (
            <Alert className="mb-10 bg-accent/10 border-accent/20 rounded-3xl p-6">
              <UserCircle className="h-6 w-6 text-accent" />
              <AlertTitle className="font-bold text-lg">No Hero Found!</AlertTitle>
              <AlertDescription className="text-md">
                You haven't customized your hero yet. Create your hero first to see them in your stories! 
                <Button asChild variant="link" className="px-2 font-black text-accent h-auto">
                  <Link href="/customize">Go to Hero Studio</Link>
                </Button>
              </AlertDescription>
            </Alert>
          )}

          <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Section title="Story Language" icon={Music}>
                    <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger className="h-14 rounded-2xl text-lg font-bold border-2 border-primary/20">
                            <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl">
                            {languageOptions.map(lang => (
                                <SelectItem key={lang} value={lang} className="text-lg font-bold py-3">{lang}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Section>
                <Section title="Reader's Age" icon={Star}>
                    <div className="flex items-center gap-4">
                        <Input 
                            type="number" 
                            value={age} 
                            onChange={(e) => setAge(Number(e.target.value))}
                            min={2}
                            max={12}
                            className="h-14 rounded-2xl text-2xl font-black text-center border-2 border-primary/20 focus:ring-primary"
                        />
                        <span className="text-xl font-bold text-muted-foreground">Years Old</span>
                    </div>
                </Section>
            </div>
            
            <Section title="Page Format" icon={BookOpen}>
                <Tabs value={aspectRatio} onValueChange={(value) => setAspectRatio(value as '16:9' | '9:16')} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 h-14 bg-muted/30 p-1.5 rounded-2xl border-2 border-primary/10">
                        <TabsTrigger value="16:9" className="rounded-xl font-bold text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Horizontal</TabsTrigger>
                        <TabsTrigger value="9:16" className="rounded-xl font-bold text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Vertical</TabsTrigger>
                    </TabsList>
                </Tabs>
            </Section>

            <Section title="What's the adventure about?" icon={Sparkles}>
                <Textarea 
                    placeholder="e.g., A brave little bear who finds a talking moon..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[160px] rounded-3xl p-6 text-xl font-subheadline border-2 border-primary/20 focus:ring-primary shadow-inner bg-white"
                />
            </Section>

            <Section title="Add an Inspiration Image (Optional)" icon={ImageIcon}>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground font-subheadline">Upload a photo or drawing to show the AI who or what the story is about! ✨</p>
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <div className="relative">
                      <Input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload}
                        className="hidden" 
                        id="inspiration-upload"
                      />
                      <label 
                        htmlFor="inspiration-upload" 
                        className="flex items-center justify-center w-40 h-40 border-4 border-dashed border-primary/20 rounded-3xl cursor-pointer hover:bg-primary/5 hover:border-primary/40 transition-all group"
                      >
                        <div className="text-center">
                          <ImageIcon className="h-10 w-10 mx-auto text-primary/40 group-hover:text-primary transition-colors" />
                          <span className="text-xs font-bold text-primary/60">Choose File</span>
                        </div>
                      </label>
                    </div>

                    {referenceImage && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative w-40 h-40 rounded-3xl overflow-hidden border-4 border-primary group shadow-xl"
                      >
                        <Image src={referenceImage} alt="Inspiration" fill className="object-cover" />
                        <button 
                          type="button"
                          onClick={() => setReferenceImage(null)}
                          className="absolute top-2 right-2 bg-destructive text-destructive-foreground p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>
            </Section>
            
            <Section title="Choose Plot Ingredients" icon={Star}>
                <div className="flex flex-wrap gap-3">
                    {plotOptions.map(opt => (
                        <OptionPill key={opt.label} option={opt.label} icon={opt.icon} isSelected={selectedPlot.includes(opt.label)} onToggle={() => toggleSelection(opt.label, selectedPlot, setSelectedPlot)} />
                    ))}
                </div>
            </Section>

            <Section title="Pick a Moral Lesson" icon={Star}>
                <div className="flex flex-wrap gap-3">
                    {moralOptions.map(opt => (
                        <OptionPill key={opt.label} option={opt.label} icon={opt.icon} isSelected={selectedMoral.includes(opt.label)} onToggle={() => toggleSelection(opt.label, selectedMoral, setSelectedMoral)} />
                    ))}
                </div>
            </Section>
            
            <Section title="Art Style" icon={Film}>
                <div className="flex flex-wrap gap-3">
                    {styleOptions.map(opt => (
                         <OptionPill key={opt.label} option={opt.label} icon={opt.icon} isSelected={selectedStyle === opt.label} onToggle={() => handleStyleSelect(opt.label)} />
                    ))}
                </div>
            </Section>

            {error && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <Alert variant="destructive" className="rounded-3xl border-2 shadow-lg p-6">
                    <AlertTitle className="text-xl font-black mb-2">The Magic Faded...</AlertTitle>
                    <AlertDescription className="text-lg">{error}</AlertDescription>
                </Alert>
              </motion.div>
            )}

            <div className="sticky bottom-10 z-30 pb-10">
                <Button 
                    type="submit" 
                    disabled={isLoading || isUserLoading} 
                    size="lg" 
                    className="w-full h-20 text-2xl font-black rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.2)] bg-primary hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all"
                >
                {isLoading || isUserLoading ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                        <Sparkles className="h-10 w-10" />
                    </motion.div>
                ) : (
                    <>
                    <WandSparkles className="mr-3 h-8 w-8 animate-bounce" />
                    WEAVE MY MAGIC STORY
                    </>
                )}
                </Button>
            </div>
          </form>
        </div>
    </div>
  );
}
