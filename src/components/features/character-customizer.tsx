
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useFirestore, setDocumentNonBlocking, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CharacterBody, 
  KnightOutfit, 
  AdventurerOutfit, 
  SuperheroCape, 
  Crown1, 
  Bag1,
  Cap1,
  PowerEffect,
  Hair
} from "@/components/character";
import { 
  Shield, 
  Rocket, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Palette, 
  Flame, 
  Leaf, 
  Castle, 
  Telescope,
  Smile,
  Dices,
  HandMetal,
  Sword,
  Brain,
  Globe,
  Star,
  User,
  LoaderCircle,
  WandSparkles,
  Scissors,
  Briefcase,
  Crown,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateHeroPortraitAction } from "@/app/actions";
import Image from "next/image";

const personalities = [
  { 
    id: 'brave', 
    label: 'Brave', 
    icon: Shield, 
    emoji: '⚔️', 
    tagline: "My sword is my shield, my heart is my compass.",
    themeColor: "from-orange-500/30 to-amber-500/10",
    accentColor: "border-orange-500/40",
    glowColor: "shadow-orange-500/40"
  },
  { 
    id: 'funny', 
    label: 'Funny', 
    icon: Smile, 
    emoji: '😄', 
    tagline: "Saving the world... after snacks!",
    themeColor: "from-yellow-400/30 to-pink-400/10",
    accentColor: "border-yellow-400/40",
    glowColor: "shadow-yellow-400/40"
  },
  { 
    id: 'smart', 
    label: 'Smart', 
    icon: Brain, 
    emoji: '🧠', 
    tagline: "Brains win battles.",
    themeColor: "from-blue-500/30 to-cyan-500/10",
    accentColor: "border-blue-500/40",
    glowColor: "shadow-blue-500/40"
  },
  { 
    id: 'kind', 
    label: 'Kind', 
    icon: Star, 
    emoji: '💛', 
    tagline: "Kindness is the strongest magic of all.",
    themeColor: "from-yellow-300/30 to-teal-300/10",
    accentColor: "border-yellow-300/40",
    glowColor: "shadow-yellow-300/40"
  },
  { 
    id: 'mysterious', 
    label: 'Mysterious', 
    icon: Telescope, 
    emoji: '🌙', 
    tagline: "The moon knows secrets the sun cannot see.",
    themeColor: "from-indigo-700/30 to-purple-900/15",
    accentColor: "border-indigo-500/40",
    glowColor: "shadow-indigo-500/50"
  },
  { 
    id: 'rebel', 
    label: 'Rebel', 
    icon: Flame, 
    emoji: '🔥', 
    tagline: "Rules were meant to be rewritten!",
    themeColor: "from-red-600/30 to-orange-900/15",
    accentColor: "border-red-600/40",
    glowColor: "shadow-red-600/50"
  },
];

const skinTones = [
  { id: 'tone1', hex: '#F5E0B7', label: 'Classic' },
  { id: 'tone2', hex: '#E0AC69', label: 'Tan' },
  { id: 'tone3', hex: '#C68642', label: 'Warm' },
  { id: 'tone4', hex: '#8D5524', label: 'Deep' },
];

const hairStyles = [
  { id: 'hair1', label: 'Spiky', icon: Scissors },
  { id: 'hair2', label: 'Bob', icon: Scissors },
  { id: 'hair3', label: 'Curly', icon: Scissors },
  { id: 'hair4', label: 'Beanie', icon: Scissors },
];

const poses = [
  { id: 'idle', label: 'Standing', icon: User },
  { id: 'waving', label: 'Waving', icon: Smile },
  { id: 'fighting', label: 'Fighting', icon: Sword },
  { id: 'thinking', label: 'Thinking', icon: Brain },
  { id: 'flying', label: 'Flying', icon: Rocket },
];

const powers = [
  { id: 'none', label: 'None', icon: null, color: 'text-gray-400' },
  { id: 'magic', label: 'Magic', icon: Sparkles, color: 'text-purple-500' },
  { id: 'fire', label: 'Fire', icon: Flame, color: 'text-orange-500' },
  { id: 'nature', label: 'Nature', icon: Leaf, color: 'text-green-500' },
];

const worlds = [
  { id: 'fantasy', label: 'Fantasy Kingdom', color: "bg-amber-50", icon: Castle, decoration: 'forest' },
  { id: 'space', label: 'Infinite Space', color: "bg-slate-900", icon: Telescope, decoration: 'stars' },
  { id: 'jungle', label: 'Wild Jungle', color: "bg-emerald-50", icon: Leaf, decoration: 'vines' },
  { id: 'cyberpunk', label: 'Neon City', color: "bg-indigo-950", icon: Zap, decoration: 'neon' },
];

const outfits = [
  { id: 'outfit1', label: 'Classic', icon: User },
  { id: 'outfit2', label: 'Adventurer', icon: Globe },
  { id: 'outfit3', label: 'Knight', icon: Shield },
  { id: 'outfit4', label: 'Hero Cape', icon: Zap },
];

const accessories = [
  { id: 'none', label: 'None', icon: null },
  { id: 'crown1', label: 'Magic Crown', icon: Crown },
  { id: 'bag1', label: 'Adventurer Bag', icon: Briefcase },
  { id: 'cap1', label: 'Cool Cap', icon: User },
];

export function CharacterCustomizer() {
  const [step, setStep] = useState(1);
  const [heroName, setHeroName] = useState("Hero");
  const [personality, setPersonality] = useState(personalities[0]);
  const [hairStyle, setHairStyle] = useState("hair1");
  const [outfit, setOutfit] = useState("outfit1");
  const [accessory, setAccessory] = useState("none");
  const [skinTone, setSkinTone] = useState("tone1");
  const [pose, setPose] = useState("idle");
  const [power, setPower] = useState("none");
  const [world, setWorld] = useState(worlds[0]);
  const [backstory, setBackstory] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingPortrait, setIsGeneratingPortrait] = useState(false);
  const [aiPortrait, setAiPortrait] = useState<string | null>(null);

  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const characterRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'characters', 'current');
  }, [firestore, user]);

  const { data: savedCharacter, isLoading: isCharLoading } = useDoc(characterRef);

  // Sync saved Firestore data to local state on initial load
  useEffect(() => {
    if (savedCharacter) {
      setHeroName(savedCharacter.name || "Hero");
      setHairStyle(savedCharacter.hair || "hair1");
      setOutfit(savedCharacter.outfit || "outfit1");
      setAccessory(savedCharacter.accessory || "none");
      setSkinTone(savedCharacter.skinTone || "tone1");
      if (savedCharacter.personality) {
        const p = personalities.find(pers => pers.id === savedCharacter.personality);
        if (p) setPersonality(p);
      }
      if (savedCharacter.pose) setPose(savedCharacter.pose);
      if (savedCharacter.power) setPower(savedCharacter.power);
      if (savedCharacter.world) {
          const w = worlds.find(wor => wor.id === savedCharacter.world);
          if (w) setWorld(w);
      }
      if (savedCharacter.backstory) setBackstory(savedCharacter.backstory);
      if (savedCharacter.aiPortrait) setAiPortrait(savedCharacter.aiPortrait);
    }
  }, [savedCharacter]);

  const currentSkinHex = skinTones.find(t => t.id === skinTone)?.hex || skinTones[0].hex;

  const handleRandomize = () => {
    const names = ["Zane", "Nova", "Aria", "Leo", "Luna", "Kai", "Milo", "Sora", "Elara"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomPersonality = personalities[Math.floor(Math.random() * personalities.length)];
    
    setHeroName(randomName);
    setPersonality(randomPersonality);
    setHairStyle(hairStyles[Math.floor(Math.random() * hairStyles.length)].id);
    setOutfit(outfits[Math.floor(Math.random() * outfits.length)].id);
    setAccessory(accessories[Math.floor(Math.random() * accessories.length)].id);
    setSkinTone(skinTones[Math.floor(Math.random() * skinTones.length)].id);
    setPose(poses[Math.floor(Math.random() * poses.length)].id);
    setPower(powers[Math.floor(Math.random() * powers.length)].id);
    setWorld(worlds[Math.floor(Math.random() * worlds.length)]);
    setAiPortrait(null);
    toast({ title: "Magic Roll!", description: "A new hero has appeared!" });
  };

  const handleGeneratePortrait = async () => {
    setIsGeneratingPortrait(true);
    const result = await generateHeroPortraitAction({
      name: heroName,
      personality: personality.label,
      outfit: outfits.find(o => o.id === outfit)?.label || outfit,
      accessory: accessories.find(a => a.id === accessory)?.label || accessory,
      color: currentSkinHex,
      power: powers.find(p => p.id === power)?.label || power,
      world: world.label,
    });

    if (result.success) {
      setAiPortrait(result.data.imageUrl);
      toast({ title: "Magic Manifested!", description: `${heroName} has been brought to life!` });
    } else {
      toast({ variant: "destructive", title: "Magic Failed", description: result.error });
    }
    setIsGeneratingPortrait(false);
  };

  const handleSave = () => {
    if (!user) return;
    setIsSaving(true);
    const charRef = doc(firestore, 'users', user.uid, 'characters', 'current');
    
    setDocumentNonBlocking(charRef, {
      id: 'current',
      userId: user.uid,
      name: heroName,
      role: 'Hero',
      hair: hairStyle,
      outfit: outfit,
      accessory: accessory,
      skinTone: skinTone,
      personality: personality.id,
      pose: pose,
      power: power,
      world: world.id,
      backstory,
      aiPortrait,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    setTimeout(() => {
      setIsSaving(false);
      toast({ title: "Hero Saved!", description: `${heroName} is saved to your legend.` });
    }, 600);
  };

  if (isCharLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
        <p className="font-subheadline text-muted-foreground animate-pulse">Opening your Hero's Chest...</p>
      </div>
    );
  }

  const progress = (step / 4) * 100;

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center p-4 max-w-7xl mx-auto">
      {/* Hero Preview Panel (Left) */}
      <div className="w-full lg:w-1/2 flex flex-col items-center gap-6">
        <div className="w-full space-y-2">
           <div className="flex justify-between items-end mb-1">
             <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Creation Progress</span>
             <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
           </div>
           <Progress value={progress} className="h-3 rounded-full" />
        </div>

        <motion.div 
          layout
          className={cn(
            "relative w-full aspect-square rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden transition-all duration-700",
            world.color,
            personality.glowColor
          )}
        >
          {/* Personality Theme Overlay */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br transition-all duration-1000 opacity-60",
            personality.themeColor
          )} />

          {/* AI Portrait Overlay */}
          <AnimatePresence>
            {aiPortrait && (
              <motion.div 
                initial={{ opacity: 0, scale: 1.1 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30"
              >
                <Image src={aiPortrait} alt="AI Portrait" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="absolute top-6 right-6 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur"
                  onClick={() => setAiPortrait(null)}
                >
                  Edit Hero
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Background Decorations */}
          <AnimatePresence>
            {!aiPortrait && world.decoration === 'stars' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none">
                {[...Array(30)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="absolute bg-white rounded-full" 
                    style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: Math.random() * 3, height: Math.random() * 3 }} 
                    animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }} 
                    transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }} 
                  />
                ))}
              </motion.div>
            )}
            {!aiPortrait && world.decoration === 'forest' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(8)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="absolute text-emerald-800/20" 
                    style={{ left: `${12.5 * i}%`, bottom: '-5%' }} 
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
                    transition={{ duration: 5 + Math.random() * 2, repeat: Infinity, delay: i * 0.5 }}
                  >
                    <Leaf size={120 + Math.random() * 40} />
                  </motion.div>
                ))}
              </motion.div>
            )}
            {!aiPortrait && world.decoration === 'neon' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="absolute bg-cyan-400/20 blur-xl rounded-full" 
                    style={{ left: `${Math.random() * 80}%`, top: `${Math.random() * 80}%`, width: '100px', height: '100px' }} 
                    animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.2, 1] }} 
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.7 }} 
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Content */}
          <div className="absolute top-8 text-center z-20 w-full px-4">
            <motion.h3 
              key={heroName + personality.label} 
              initial={{ y: -10, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              className={cn("text-3xl font-headline drop-shadow-sm transition-colors", aiPortrait ? "text-white" : "text-foreground")}
            >
              Meet {heroName}
            </motion.h3>
            <motion.p 
              key={personality.tagline} 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className={cn("text-sm font-subheadline mt-1 italic transition-colors", aiPortrait ? "text-white/80" : "text-muted-foreground")}
            >
              "{personality.tagline}"
            </motion.p>
          </div>

          {!aiPortrait && (
            <motion.div 
              key={`${outfit}-${accessory}-${skinTone}-${pose}-${power}-${hairStyle}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-72 h-80 z-10"
            >
              <AnimatePresence mode="popLayout">
                {outfit === 'outfit4' && <SuperheroCape key="cape" />}
                <CharacterBody key="body" color={currentSkinHex} pose={pose} />
                <Hair key="hair" style={hairStyle} />
                {outfit === 'outfit3' && <KnightOutfit key="knight" />}
                {outfit === 'outfit2' && <AdventurerOutfit key="adventurer" />}
                {accessory === 'crown1' && <Crown1 key="crown" />}
                {accessory === 'bag1' && <Bag1 key="bag" />}
                {accessory === 'cap1' && <Cap1 key="cap" />}
                <PowerEffect key="power" type={power} />
              </AnimatePresence>
            </motion.div>
          )}

          <div className="absolute bottom-6 left-6 flex gap-2 z-40">
            <Button 
              variant="secondary" 
              className="rounded-full h-12 px-6 shadow-xl bg-accent hover:bg-accent/90 text-accent-foreground font-bold"
              onClick={handleGeneratePortrait}
              disabled={isGeneratingPortrait}
            >
              {isGeneratingPortrait ? <LoaderCircle className="animate-spin mr-2" /> : <WandSparkles className="mr-2 h-5 w-5" />}
              {aiPortrait ? "Regenerate Art" : "Bring to Life"}
            </Button>
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute bottom-6 right-6 bg-white/20 hover:bg-white/40 rounded-full h-12 w-12 z-40"
            onClick={handleRandomize}
          >
            <Dices size={24} />
          </Button>
        </motion.div>

        {/* Structured Character Profile Card */}
        <Card className="w-full rounded-[2rem] border-2 border-primary/20 shadow-lg overflow-hidden">
          <CardHeader className="bg-primary/5 pb-3">
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              Character Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-y-3 gap-x-6">
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Name</p>
              <p className="font-bold text-foreground">{heroName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Role</p>
              <p className="font-bold text-foreground">Hero</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Hair</p>
              <p className="font-mono text-sm bg-muted px-2 py-1 rounded inline-block">{hairStyle}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Outfit</p>
              <p className="font-mono text-sm bg-muted px-2 py-1 rounded inline-block">{outfit}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Accessory</p>
              <p className="font-mono text-sm bg-muted px-2 py-1 rounded inline-block">{accessory}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Skin Tone</p>
              <p className="font-mono text-sm bg-muted px-2 py-1 rounded inline-block">{skinTone}</p>
            </div>
          </CardContent>
        </Card>

        <div className="w-full grid grid-cols-2 gap-4">
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            variant="default"
            className="h-14 text-lg rounded-2xl shadow-xl bg-primary hover:bg-primary/90"
          >
            {isSaving ? <LoaderCircle className="animate-spin" /> : <><CheckCircle2 className="mr-2" /> Save Hero</>}
          </Button>
          <Button variant="outline" className="h-14 text-lg rounded-2xl">
            <HandMetal className="mr-2" /> Share
          </Button>
        </div>
      </div>

      {/* Control Panel (Right) */}
      <motion.div 
        layout
        className={cn(
          "w-full lg:w-1/2 rounded-[3rem] p-8 shadow-xl border relative overflow-hidden flex flex-col transition-all duration-700 bg-card",
          personality.accentColor
        )}
      >
        {/* Subtle interior personality glow */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-tr opacity-10 pointer-events-none transition-all duration-1000",
          personality.themeColor
        )} />

        <div className="justify-between items-center mb-8 relative z-10 hidden lg:flex">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <button 
                key={i} 
                onClick={() => setStep(i)}
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center font-bold transition-all",
                  step === i ? "bg-primary text-primary-foreground scale-110 shadow-lg" : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {i === 1 && <User size={18} />}
                {i === 2 && <Palette size={18} />}
                {i === 3 && <Zap size={18} />}
                {i === 4 && <Globe size={18} />}
              </button>
            ))}
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Step {step} of 4</span>
        </div>

        <div className="flex-1 relative z-10 min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1" 
                initial={{ x: 30, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                exit={{ x: -30, opacity: 0 }} 
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-lg font-bold flex items-center gap-2">Hero Name <span className="text-primary">*</span></label>
                  <Input 
                    value={heroName} 
                    onChange={(e) => setHeroName(e.target.value)} 
                    placeholder="Enter your hero's name..."
                    className="h-14 text-xl rounded-2xl border-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Select Personality</label>
                  <div className="grid grid-cols-3 gap-3">
                    {personalities.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setPersonality(p);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-1",
                          personality.id === p.id 
                            ? "bg-primary text-primary-foreground border-primary scale-105 shadow-lg" 
                            : "bg-background border-muted hover:border-primary/50"
                        )}
                      >
                        <span className="text-2xl">{p.emoji}</span>
                        <span className="font-bold text-xs">{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2" 
                initial={{ x: 30, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                exit={{ x: -30, opacity: 0 }} 
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-lg font-bold">Hair Styles</label>
                  <div className="grid grid-cols-2 gap-3">
                    {hairStyles.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => {
                          setHairStyle(h.id);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                          hairStyle === h.id ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-background border-muted"
                        )}
                      >
                        <h.icon size={24} />
                        <span className="font-bold">{h.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Outfits & Armor</label>
                  <div className="grid grid-cols-2 gap-3">
                    {outfits.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => {
                          setOutfit(o.id);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                          outfit === o.id ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-background border-muted"
                        )}
                      >
                        <o.icon size={24} />
                        <span className="font-bold">{o.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Body Tone</label>
                  <div className="flex gap-4">
                    {skinTones.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          setSkinTone(c.id);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "h-12 w-12 rounded-full border-4 transition-all hover:scale-110",
                          skinTone === c.id ? "border-primary shadow-md" : "border-transparent"
                        )}
                        style={{ backgroundColor: c.hex }}
                        title={c.label}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3" 
                initial={{ x: 30, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                exit={{ x: -30, opacity: 0 }} 
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-lg font-bold">Accessories</label>
                  <div className="grid grid-cols-2 gap-3">
                    {accessories.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => {
                          setAccessory(a.id);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                          accessory === a.id ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-background border-muted"
                        )}
                      >
                        {a.icon ? <a.icon size={24} /> : <div className="h-6 w-6 rounded-full border-2 flex items-center justify-center">X</div>}
                        <span className="font-bold">{a.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Master a Power</label>
                  <div className="grid grid-cols-2 gap-4">
                    {powers.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setPower(p.id);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all",
                          power === p.id ? "bg-muted border-primary shadow-md" : "bg-background border-muted"
                        )}
                      >
                        {p.icon ? <p.icon className={cn("h-8 w-8", p.color)} /> : <div className="h-8 w-8 rounded-full border-2 flex items-center justify-center">X</div>}
                        <span className="font-bold">{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Choose Pose</label>
                  <div className="flex flex-wrap gap-3">
                    {poses.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPose(p.id)}
                        className={cn(
                          "flex items-center gap-2 px-5 py-3 rounded-full border-2 transition-all text-sm font-bold",
                          pose === p.id ? "bg-primary text-primary-foreground border-primary shadow-md" : "bg-background border-muted"
                        )}
                      >
                        <p.icon size={16} />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4" 
                initial={{ x: 30, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                exit={{ x: -30, opacity: 0 }} 
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-lg font-bold">The Home World</label>
                  <div className="grid grid-cols-2 gap-4">
                    {worlds.map((w) => (
                      <button
                        key={w.id}
                        onClick={() => {
                          setWorld(w);
                          setAiPortrait(null);
                        }}
                        className={cn(
                          "flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all gap-2",
                          world.id === w.id ? "bg-muted border-primary scale-105 shadow-lg" : "bg-background border-muted"
                        )}
                      >
                        <w.icon size={32} />
                        <span className="font-bold">{w.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                   <label className="text-lg font-bold">Hero's Origin</label>
                   <textarea 
                    value={backstory}
                    onChange={(e) => setBackstory(e.target.value)}
                    placeholder="Tell us where your hero came from..."
                    className="w-full h-24 p-4 rounded-2xl bg-muted/50 border-2 focus:ring-primary text-sm italic"
                   />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-8 flex justify-between relative z-10">
           <Button 
             variant="ghost" 
             disabled={step === 1} 
             onClick={() => setStep(step - 1)}
             className="rounded-xl font-bold"
           >
             Back
           </Button>
           {step < 4 ? (
             <Button 
               onClick={() => setStep(step + 1)}
               className="rounded-xl font-bold px-8 bg-primary shadow-lg"
             >
               Next Section
             </Button>
           ) : (
             <Button 
               onClick={handleSave}
               className="rounded-xl font-bold px-8 bg-primary animate-pulse shadow-lg"
             >
               Finalize Legend
             </Button>
           )}
        </div>
      </motion.div>
    </div>
  );
}
