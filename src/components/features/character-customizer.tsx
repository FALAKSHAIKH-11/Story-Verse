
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
  Sparkles, 
  CheckCircle2, 
  Palette, 
  Flame, 
  Leaf, 
  Telescope,
  Smile,
  Dices,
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
  Info,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateHeroPortraitAction } from "@/app/actions";
import Image from "next/image";

const personalities = [
  { id: 'brave', label: 'Brave', emoji: '⚔️', themeColor: "from-orange-500/30 to-amber-500/10", glowColor: "shadow-orange-500/40" },
  { id: 'funny', label: 'Funny', emoji: '😄', themeColor: "from-yellow-400/30 to-pink-400/10", glowColor: "shadow-yellow-400/40" },
  { id: 'smart', label: 'Smart', emoji: '🧠', themeColor: "from-blue-500/30 to-cyan-500/10", glowColor: "shadow-blue-500/40" },
  { id: 'kind', label: 'Kind', emoji: '💛', themeColor: "from-yellow-300/30 to-teal-300/10", glowColor: "shadow-yellow-300/40" },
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

const outfits = [
  { id: 'outfit1', label: 'Classic', icon: User },
  { id: 'outfit2', label: 'Adventurer', icon: Globe },
  { id: 'outfit3', label: 'Knight', icon: Shield },
  { id: 'outfit4', label: 'Hero Cape', icon: Sparkles },
];

const accessories = [
  { id: 'none', label: 'None', icon: null },
  { id: 'crown1', label: 'Magic Crown', icon: Crown },
  { id: 'bag1', label: 'Adventurer Bag', icon: Briefcase },
  { id: 'cap1', label: 'Cool Cap', icon: User },
];

export function CharacterCustomizer() {
  const [activeCategory, setActiveCategory] = useState<'basics' | 'hair' | 'outfit' | 'accessory' | 'skin'>('basics');
  
  const [heroName, setHeroName] = useState("Hero");
  const [personality, setPersonality] = useState(personalities[0]);
  const [hairStyle, setHairStyle] = useState("hair1");
  const [outfit, setOutfit] = useState("outfit1");
  const [accessory, setAccessory] = useState("none");
  const [skinTone, setSkinTone] = useState("tone1");
  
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
      if (savedCharacter.aiPortrait) setAiPortrait(savedCharacter.aiPortrait);
    }
  }, [savedCharacter]);

  const currentSkinHex = skinTones.find(t => t.id === skinTone)?.hex || skinTones[0].hex;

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
      aiPortrait,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    setTimeout(() => {
      setIsSaving(false);
      toast({ title: "Hero Saved!", description: `${heroName} is saved to your legend.` });
    }, 600);
  };

  const handleGeneratePortrait = async () => {
    setIsGeneratingPortrait(true);
    const result = await generateHeroPortraitAction({
      name: heroName,
      personality: personality.label,
      outfit: outfits.find(o => o.id === outfit)?.label || outfit,
      accessory: accessories.find(a => a.id === accessory)?.label || accessory,
      color: currentSkinHex,
      power: "magic",
      world: "Magical Studio",
    });

    if (result.success) {
      setAiPortrait(result.data.imageUrl);
      toast({ title: "Magic Manifested!", description: `${heroName} has been brought to life!` });
    } else {
      toast({ variant: "destructive", title: "Magic Failed", description: result.error });
    }
    setIsGeneratingPortrait(false);
  };

  if (isCharLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
        <p className="font-subheadline text-muted-foreground animate-pulse">Opening your Hero's Chest...</p>
      </div>
    );
  }

  const categories = [
    { id: 'basics', label: 'Identity', icon: User },
    { id: 'hair', label: 'Hair Style', icon: Scissors },
    { id: 'outfit', label: 'Outfit', icon: Shield },
    { id: 'accessory', label: 'Accessory', icon: Crown },
    { id: 'skin', label: 'Skin Tone', icon: Palette },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center p-4 max-w-7xl mx-auto">
      
      {/* Left Column: Fixed Character Preview */}
      <div className="w-full lg:w-1/2 lg:sticky lg:top-24 space-y-6">
        <motion.div 
          layout
          className={cn(
            "relative w-full aspect-square rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden transition-all duration-700 bg-white",
            personality.glowColor
          )}
        >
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

          <div className="absolute top-8 text-center z-20 w-full px-4">
            <motion.h3 className={cn("text-3xl font-headline drop-shadow-sm transition-colors", aiPortrait ? "text-white" : "text-foreground")}>
              Meet {heroName}
            </motion.h3>
          </div>

          {!aiPortrait && (
            <motion.div className="relative w-72 h-80 z-10">
              <AnimatePresence mode="popLayout">
                {outfit === 'outfit4' && <SuperheroCape key="cape" />}
                <CharacterBody key="body" color={currentSkinHex} pose="idle" />
                <Hair key="hair" style={hairStyle} />
                {outfit === 'outfit3' && <KnightOutfit key="knight" />}
                {outfit === 'outfit2' && <AdventurerOutfit key="adventurer" />}
                {accessory === 'crown1' && <Crown1 key="crown" />}
                {accessory === 'bag1' && <Bag1 key="bag" />}
                {accessory === 'cap1' && <Cap1 key="cap" />}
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
              {aiPortrait ? "Regenerate Art" : "Magic Art"}
            </Button>
          </div>
        </motion.div>

        {/* Live Profile Card */}
        <Card className="rounded-[2rem] border-2 border-primary/20 shadow-lg overflow-hidden bg-white/50 backdrop-blur-sm">
          <CardHeader className="bg-primary/5 py-3">
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />
              Hero Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 grid grid-cols-2 gap-y-3 gap-x-4">
            <StatItem label="Name" value={heroName} />
            <StatItem label="Role" value="Hero" />
            <StatItem label="Hair" value={hairStyle} isTechnical />
            <StatItem label="Outfit" value={outfit} isTechnical />
            <StatItem label="Accessory" value={accessory} isTechnical />
            <StatItem label="Skin Tone" value={skinTone} isTechnical />
          </CardContent>
        </Card>

        <Button onClick={handleSave} disabled={isSaving} className="w-full h-14 text-xl rounded-2xl shadow-xl bg-primary">
          {isSaving ? <LoaderCircle className="animate-spin" /> : <><CheckCircle2 className="mr-2" /> Save Legend</>}
        </Button>
      </div>

      {/* Right Column: Customization Controls */}
      <div className="w-full lg:w-1/2 space-y-6">
        
        {/* Category Navigation */}
        <div className="flex overflow-x-auto pb-2 gap-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all border-2",
                activeCategory === cat.id 
                  ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105" 
                  : "bg-white border-primary/10 text-muted-foreground hover:border-primary/30"
              )}
            >
              <cat.icon size={18} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Selection Area */}
        <Card className="rounded-[3rem] p-8 shadow-xl border-2 border-primary/10 bg-white/80 backdrop-blur-md min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {activeCategory === 'basics' && (
              <motion.div key="basics" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-headline flex items-center gap-2 text-primary">
                    <User /> Who are you?
                  </h2>
                  <Input 
                    value={heroName} 
                    onChange={(e) => setHeroName(e.target.value)} 
                    placeholder="Hero Name"
                    className="h-14 text-xl rounded-2xl border-2 focus:ring-primary font-bold"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Pick a Personality</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {personalities.map((p) => (
                      <SelectionTile 
                        key={p.id} 
                        label={p.label} 
                        isSelected={personality.id === p.id} 
                        onClick={() => setPersonality(p)}
                        icon={() => <span className="text-3xl">{p.emoji}</span>}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeCategory === 'hair' && (
              <motion.div key="hair" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-headline flex items-center gap-2 text-primary">
                  <Scissors /> Hair Selection
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {hairStyles.map((h) => (
                    <SelectionTile 
                      key={h.id} 
                      label={h.label} 
                      isSelected={hairStyle === h.id} 
                      onClick={() => { setHairStyle(h.id); setAiPortrait(null); }}
                      icon={h.icon}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'outfit' && (
              <motion.div key="outfit" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-headline flex items-center gap-2 text-primary">
                  <Shield /> Outfit Selection
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {outfits.map((o) => (
                    <SelectionTile 
                      key={o.id} 
                      label={o.label} 
                      isSelected={outfit === o.id} 
                      onClick={() => { setOutfit(o.id); setAiPortrait(null); }}
                      icon={o.icon}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'accessory' && (
              <motion.div key="accessory" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-headline flex items-center gap-2 text-primary">
                  <Crown /> Accessory Selection
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {accessories.map((a) => (
                    <SelectionTile 
                      key={a.id} 
                      label={a.label} 
                      isSelected={accessory === a.id} 
                      onClick={() => { setAccessory(a.id); setAiPortrait(null); }}
                      icon={a.icon || User}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'skin' && (
              <motion.div key="skin" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-2xl font-headline flex items-center gap-2 text-primary">
                  <Palette /> Skin Tone Selection
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {skinTones.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setSkinTone(s.id); setAiPortrait(null); }}
                      className={cn(
                        "flex items-center gap-4 p-5 rounded-3xl border-2 transition-all",
                        skinTone === s.id 
                          ? "bg-primary/5 border-primary shadow-md scale-105" 
                          : "bg-background border-muted hover:border-primary/20"
                      )}
                    >
                      <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: s.hex }} />
                      <span className="font-bold">{s.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </Card>

        {/* Navigation Footer */}
        <div className="flex justify-between items-center px-4">
          <Button variant="ghost" className="rounded-full" onClick={() => handleCatNav(-1)}>
            <ChevronLeft /> Back
          </Button>
          <Button variant="ghost" className="rounded-full" onClick={() => handleCatNav(1)}>
            Next <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );

  function handleCatNav(dir: number) {
    const idx = categories.findIndex(c => c.id === activeCategory);
    const nextIdx = (idx + dir + categories.length) % categories.length;
    setActiveCategory(categories[nextIdx].id as any);
  }
}

function SelectionTile({ label, isSelected, onClick, icon: Icon }: { label: string, isSelected: boolean, onClick: () => void, icon: any }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all gap-2",
        isSelected 
          ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105" 
          : "bg-background border-muted hover:border-primary/20"
      )}
    >
      <Icon size={32} />
      <span className="font-bold text-sm">{label}</span>
    </button>
  );
}

function StatItem({ label, value, isTechnical }: { label: string, value: string, isTechnical?: boolean }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={cn(
        "font-bold text-foreground",
        isTechnical && "font-mono text-xs bg-muted/50 px-2 py-0.5 rounded inline-block"
      )}>
        {value}
      </p>
    </div>
  );
}
