"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  CharacterBody, 
  KnightOutfit, 
  AdventurerOutfit, 
  SuperheroCape, 
  WizardHat, 
  Goggles,
  PowerEffect
} from "@/components/character";
import { 
  Shield, 
  Rocket, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Palette, 
  Flame, 
  Cloud, 
  Castle, 
  Telescope,
  Smile,
  Dices,
  HandMetal,
  Sword,
  Brain,
  Leaf,
  Globe,
  Star,
  User,
  Quote
} from "lucide-react";
import { cn } from "@/lib/utils";

const personalities = [
  { id: 'brave', label: 'Brave', icon: Shield, emoji: '⚔️', tagline: "My sword is my shield, my heart is my compass." },
  { id: 'funny', label: 'Funny', icon: Smile, emoji: '😄', tagline: "A laugh is the best way to win any battle!" },
  { id: 'smart', label: 'Smart', icon: Brain, emoji: '🧠', tagline: "A clever mind solves what a sword cannot." },
  { id: 'kind', label: 'Kind', icon: Star, emoji: '💛', tagline: "Kindness is the strongest magic of all." },
  { id: 'mysterious', label: 'Mysterious', icon: Telescope, emoji: '🌙', tagline: "The moon knows secrets the sun cannot see." },
  { id: 'rebel', label: 'Rebel', icon: Flame, emoji: '🔥', tagline: "Rules were meant to be rewritten!" },
];

const colors = [
  { id: 'classic', hex: '#F5E0B7' },
  { id: 'mint', hex: '#bbf7d0' },
  { id: 'blue', hex: '#bfdbfe' },
  { id: 'purple', hex: '#e9d5ff' },
  { id: 'peach', hex: '#ffedd5' },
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
  { id: 'fantasy', label: 'Fantasy Kingdom', color: 'bg-amber-50', icon: Castle, decoration: 'forest' },
  { id: 'space', label: 'Infinite Space', color: 'bg-slate-900', icon: Telescope, decoration: 'stars' },
  { id: 'jungle', label: 'Wild Jungle', color: 'bg-emerald-50', icon: Leaf, decoration: 'vines' },
  { id: 'cyberpunk', label: 'Neon City', color: 'bg-indigo-950', icon: Zap, decoration: 'neon' },
];

const outfits = [
  { id: 'none', label: 'Classic', icon: User },
  { id: 'adventurer', label: 'Adventurer', icon: Globe },
  { id: 'knight', label: 'Knight', icon: Shield },
  { id: 'superhero', label: 'Hero Cape', icon: Zap },
];

const accessories = [
  { id: 'none', label: 'None', icon: null },
  { id: 'wizard-hat', label: 'Wizard Hat', icon: Sparkles },
  { id: 'goggles', label: 'Goggles', icon: Telescope },
];

export function CharacterCustomizer() {
  const [step, setStep] = useState(1);
  const [heroName, setHeroName] = useState("Hero");
  const [personality, setPersonality] = useState(personalities[0]);
  const [outfit, setOutfit] = useState("none");
  const [accessory, setAccessory] = useState("none");
  const [bodyColor, setBodyColor] = useState(colors[0].hex);
  const [outfitColor, setOutfitColor] = useState("#C0C0C0");
  const [pose, setPose] = useState("idle");
  const [power, setPower] = useState("none");
  const [world, setWorld] = useState(worlds[0]);
  const [backstory, setBackstory] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleRandomize = () => {
    const randomName = ["Zane", "Nova", "Aria", "Leo", "Luna", "Kai", "Milo"][Math.floor(Math.random() * 7)];
    setHeroName(randomName);
    setPersonality(personalities[Math.floor(Math.random() * personalities.length)]);
    setOutfit(outfits[Math.floor(Math.random() * outfits.length)].id);
    setAccessory(accessories[Math.floor(Math.random() * accessories.length)].id);
    setBodyColor(colors[Math.floor(Math.random() * colors.length)].hex);
    setPose(poses[Math.floor(Math.random() * poses.length)].id);
    setPower(powers[Math.floor(Math.random() * powers.length)].id);
    setWorld(worlds[Math.floor(Math.random() * worlds.length)]);
    toast({ title: "Magic Roll!", description: "A random hero has appeared!" });
  };

  const handleGenerateBackstory = () => {
    setIsGenerating(true);
    const origins = [
      "Once a humble explorer from the edge of the world, now a protector of ancient realms.",
      "Gifted with mysterious powers during a solar eclipse, they now seek to bring balance to the kingdom.",
      "After discovering a lost artifact in the depths of the library, their life was changed forever.",
      "Raised by mountain spirits, they carry the wisdom of the earth in every step they take."
    ];
    setTimeout(() => {
      setBackstory(origins[Math.floor(Math.random() * origins.length)]);
      setIsGenerating(false);
    }, 800);
  };

  const handleSave = () => {
    if (!user) return;
    setIsSaving(true);
    const customizationRef = doc(firestore, 'users', user.uid, 'characterCustomizations', 'current');
    setDocumentNonBlocking(customizationRef, {
      id: 'current',
      userId: user.uid,
      name: heroName,
      personality: personality.id,
      outfit,
      accessories: accessory,
      bodyColor,
      pose,
      power,
      world: world.id,
      backstory,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    setTimeout(() => {
      setIsSaving(false);
      toast({ title: "Hero Saved!", description: `${heroName} is ready for adventure.` });
    }, 600);
  };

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
            "relative w-full aspect-square rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden transition-colors duration-700",
            world.color
          )}
        >
          {/* Dynamic Backgrounds */}
          <AnimatePresence>
            {world.decoration === 'stars' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                  <motion.div key={i} className="absolute bg-white rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: Math.random() * 3, height: Math.random() * 3 }} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }} />
                ))}
              </motion.div>
            )}
            {world.decoration === 'forest' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                {[...Array(6)].map((_, i) => (
                  <motion.div key={i} className="absolute text-emerald-800/20" style={{ left: `${15 * i}%`, bottom: '-10%' }} animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}>
                    <Leaf size={100 + i * 20} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hero Content */}
          <div className="absolute top-8 text-center z-20">
            <motion.h3 key={heroName + personality.label} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-3xl font-headline text-foreground drop-shadow-sm">
              Meet {heroName} – The {personality.label} {outfit === 'none' ? 'Adventurer' : outfit.charAt(0).toUpperCase() + outfit.slice(1)}
            </motion.h3>
            <motion.p key={personality.tagline} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-subheadline text-muted-foreground mt-1 italic">
              "{personality.tagline}"
            </motion.p>
          </div>

          <motion.div 
            key={`${outfit}-${accessory}-${bodyColor}-${pose}-${power}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-72 h-80 z-10"
          >
            <AnimatePresence mode="popLayout">
              {outfit === 'superhero' && <SuperheroCape key="cape" />}
              <CharacterBody key="body" color={bodyColor} pose={pose} />
              {outfit === 'knight' && <KnightOutfit key="knight" />}
              {outfit === 'adventurer' && <AdventurerOutfit key="adventurer" />}
              {accessory === 'wizard-hat' && <WizardHat key="wizard" />}
              {accessory === 'goggles' && <Goggles key="goggles" />}
              <PowerEffect key="power" type={power} />
            </AnimatePresence>
          </motion.div>

          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute bottom-6 right-6 bg-white/20 hover:bg-white/40 rounded-full h-12 w-12"
            onClick={handleRandomize}
          >
            <Dices size={24} />
          </Button>
        </motion.div>

        <div className="w-full grid grid-cols-2 gap-4">
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            variant="default"
            className="h-14 text-lg rounded-2xl shadow-xl bg-primary hover:bg-primary/90"
          >
            {isSaving ? <Sparkles className="animate-spin" /> : <><CheckCircle2 className="mr-2" /> Save Hero</>}
          </Button>
          <Button variant="outline" className="h-14 text-lg rounded-2xl">
            <HandMetal className="mr-2" /> Share
          </Button>
        </div>
      </div>

      {/* Control Panel (Right) */}
      <div className="w-full lg:w-1/2 bg-card rounded-[3rem] p-8 shadow-xl border relative overflow-hidden flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <button 
                key={i} 
                onClick={() => setStep(i)}
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center font-bold transition-all",
                  step === i ? "bg-primary text-primary-foreground scale-110" : "bg-muted text-muted-foreground hover:bg-muted/80"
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

        <div className="flex-1">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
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
                        onClick={() => setPersonality(p)}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-1",
                          personality.id === p.id ? "bg-primary text-primary-foreground border-primary scale-105" : "bg-background border-muted hover:border-primary/50"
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
              <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                <div className="space-y-4">
                  <label className="text-lg font-bold">Outfits & Armor</label>
                  <div className="grid grid-cols-2 gap-3">
                    {outfits.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setOutfit(o.id)}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                          outfit === o.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-muted"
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
                    {colors.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setBodyColor(c.hex)}
                        className={cn(
                          "h-12 w-12 rounded-full border-4 transition-all hover:scale-110",
                          bodyColor === c.hex ? "border-primary" : "border-transparent"
                        )}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-lg font-bold">Accessories</label>
                  <div className="grid grid-cols-3 gap-3">
                    {accessories.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setAccessory(a.id)}
                        className={cn(
                          "p-3 rounded-xl border-2 transition-all text-xs font-bold",
                          accessory === a.id ? "bg-accent text-accent-foreground border-accent" : "bg-background border-muted"
                        )}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                <div className="space-y-4">
                  <label className="text-lg font-bold">Master a Power</label>
                  <div className="grid grid-cols-2 gap-4">
                    {powers.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPower(p.id)}
                        className={cn(
                          "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all",
                          power === p.id ? "bg-muted border-primary" : "bg-background border-muted"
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
                          pose === p.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-muted"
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
              <motion.div key="step4" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-8">
                <div className="space-y-4">
                  <label className="text-lg font-bold">The Home World</label>
                  <div className="grid grid-cols-2 gap-4">
                    {worlds.map((w) => (
                      <button
                        key={w.id}
                        onClick={() => setWorld(w)}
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
                  <div className="flex justify-between items-center">
                    <label className="text-lg font-bold">Mini Backstory</label>
                    <Button variant="ghost" size="sm" onClick={handleGenerateBackstory} disabled={isGenerating}>
                      <Sparkles size={14} className="mr-1" /> Re-roll
                    </Button>
                  </div>
                  <div className="p-6 rounded-3xl bg-muted/50 border-2 border-dashed border-muted min-h-[100px] flex items-center justify-center text-center">
                    {isGenerating ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Sparkles /></motion.div>
                    ) : backstory ? (
                      <p className="text-sm font-subheadline italic leading-relaxed text-muted-foreground">
                        {backstory}
                      </p>
                    ) : (
                      <Button variant="secondary" onClick={handleGenerateBackstory}>✨ Generate Origin Story</Button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-8 flex justify-between">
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
               className="rounded-xl font-bold px-8 bg-primary"
             >
               Next Section
             </Button>
           ) : (
             <Button 
               onClick={handleSave}
               className="rounded-xl font-bold px-8 bg-primary animate-pulse"
             >
               Finalize Hero
             </Button>
           )}
        </div>
      </div>
    </div>
  );
}
