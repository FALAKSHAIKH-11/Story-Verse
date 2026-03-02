
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useFirestore, setDocumentNonBlocking, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { 
  CharacterBody, 
  KnightOutfit, 
  AdventurerOutfit, 
  SuperheroCape, 
  Crown1, 
  Bag1,
  Cap1,
  Hair
} from "@/components/character";
import { 
  Shield, 
  Sparkles, 
  CheckCircle2, 
  Palette, 
  User, 
  LoaderCircle, 
  WandSparkles, 
  Scissors, 
  Crown, 
  ChevronRight, 
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateHeroPortraitAction } from "@/app/actions";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
  { id: 'hair1', label: 'Anime Spiky', preview: () => <div className="w-20 h-20 relative"><Image src={PlaceHolderImages.find(i => i.id === 'hair1')?.imageUrl || ''} alt="Anime" fill className="object-contain" /></div> },
  { id: 'hair2', label: 'Magical Flow', preview: () => <div className="w-20 h-20 relative"><Image src={PlaceHolderImages.find(i => i.id === 'hair2')?.imageUrl || ''} alt="Flow" fill className="object-contain" /></div> },
  { id: 'hair3', label: 'Curly', preview: () => <div className="w-20 h-20 relative"><Image src={PlaceHolderImages.find(i => i.id === 'hair3')?.imageUrl || ''} alt="Curly" fill className="object-contain" /></div> },
  { id: 'hair4', label: 'Beanie', preview: () => <div className="w-20 h-20 relative"><Image src={PlaceHolderImages.find(i => i.id === 'hair4')?.imageUrl || ''} alt="Beanie" fill className="object-contain" /></div> },
  { id: 'hair5', label: 'Bandana Hero', preview: () => <div className="w-20 h-20 relative"><Image src={PlaceHolderImages.find(i => i.id === 'hair5')?.imageUrl || ''} alt="Bandana" fill className="object-contain" /></div> },
];

const outfits = [
  { id: 'outfit1', label: 'Classic', preview: () => <div className="w-20 h-20 relative"><CharacterBody color="#e5e7eb" pose="idle" /></div> },
  { id: 'outfit2', label: 'Adventurer', preview: () => <div className="w-20 h-20 relative overflow-hidden"><AdventurerOutfit color="#92400e" /></div> },
  { id: 'outfit3', label: 'Knight', preview: () => <div className="w-20 h-20 relative overflow-hidden"><KnightOutfit color="#C0C0C0" /></div> },
  { id: 'outfit4', label: 'Hero Cape', preview: () => <div className="w-20 h-20 relative overflow-hidden"><SuperheroCape color="#ef4444" /></div> },
];

const accessories = [
  { id: 'none', label: 'None', preview: () => <div className="w-20 h-20 flex items-center justify-center text-muted-foreground/30"><Shield size={40} /></div> },
  { id: 'crown1', label: 'Magic Crown', preview: () => <div className="w-20 h-20 relative overflow-hidden"><Crown1 /></div> },
  { id: 'bag1', label: 'Adventurer Bag', preview: () => <div className="w-20 h-20 relative overflow-hidden"><Bag1 /></div> },
  { id: 'cap1', label: 'Cool Cap', preview: () => <div className="w-20 h-20 relative overflow-hidden"><Cap1 /></div> },
];

const categories = [
  { id: 'basics', label: 'Identity', icon: User },
  { id: 'hair', label: 'Hair Style', icon: Scissors },
  { id: 'outfit', label: 'Outfit', icon: Shield },
  { id: 'accessory', label: 'Accessory', icon: Crown },
  { id: 'skin', label: 'Skin Tone', icon: Palette },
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

  const handleCatNav = (dir: number) => {
    const idx = categories.findIndex(c => c.id === activeCategory);
    const nextIdx = (idx + dir + categories.length) % categories.length;
    setActiveCategory(categories[nextIdx].id as any);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-10 items-start justify-center p-4 max-w-7xl mx-auto">
      
      {/* Left Column: Fixed Character Preview Area */}
      <div className="w-full lg:w-5/12 lg:sticky lg:top-24 space-y-8">
        <motion.div 
          layout
          className={cn(
            "relative w-full aspect-square rounded-[4rem] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden transition-all duration-700 bg-white border-8 border-primary/5",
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
                  className="absolute top-8 right-8 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur"
                  onClick={() => setAiPortrait(null)}
                >
                  Return to Builder
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Title Area */}
          <div className="absolute top-10 text-center z-20 w-full px-4">
            <motion.h3 
              layout
              className={cn(
                "text-4xl font-headline drop-shadow-sm transition-colors tracking-wider", 
                aiPortrait ? "text-white" : "text-primary"
              )}
            >
              {heroName}
            </motion.h3>
            <p className={cn("text-sm font-subheadline opacity-60", aiPortrait ? "text-white/80" : "text-muted-foreground")}>
              THE {personality.label.toUpperCase()} EXPLORER
            </p>
          </div>

          {/* Visual Hero Stage */}
          {!aiPortrait && (
            <motion.div className="relative w-80 h-96 z-10 flex items-center justify-center">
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

          {/* Magic Actions */}
          <div className="absolute bottom-8 flex gap-3 z-40">
            <Button 
              variant="default" 
              className="rounded-full h-14 px-8 shadow-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? <LoaderCircle className="animate-spin mr-2" /> : <CheckCircle2 className="mr-2 h-6 w-6" />}
              SAVE LEGEND
            </Button>
            <Button 
              variant="secondary" 
              className="rounded-full h-14 w-14 shadow-2xl bg-accent hover:bg-accent/90 text-accent-foreground p-0"
              onClick={handleGeneratePortrait}
              disabled={isGeneratingPortrait}
              title="Generate AI Masterpiece"
            >
              {isGeneratingPortrait ? <LoaderCircle className="animate-spin" /> : <WandSparkles className="h-7 w-7" />}
            </Button>
          </div>
        </motion.div>

        {/* Dynamic Attributes Grid */}
        <div className="grid grid-cols-2 gap-4 px-2">
            <AttributePill label="Hair" value={hairStyle} />
            <AttributePill label="Outfit" value={outfit} />
            <AttributePill label="Accessory" value={accessory} />
            <AttributePill label="Skin Tone" value={skinTone} />
        </div>
      </div>

      {/* Right Column: Interactive Magic Workshop */}
      <div className="w-full lg:w-7/12 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={cn(
                "flex items-center gap-2 px-8 py-4 rounded-3xl font-black whitespace-nowrap transition-all border-4",
                activeCategory === cat.id 
                  ? "bg-primary text-primary-foreground border-primary shadow-xl scale-105" 
                  : "bg-white border-primary/5 text-muted-foreground hover:border-primary/20"
              )}
            >
              <cat.icon size={20} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Customization Panel */}
        <Card className="rounded-[4rem] p-10 shadow-2xl border-none bg-white/70 backdrop-blur-xl min-h-[550px] flex flex-col">
          <AnimatePresence mode="wait">
            
            {activeCategory === 'basics' && (
              <motion.div key="basics" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-10 flex-1">
                <div className="space-y-4">
                  <h2 className="text-3xl font-headline flex items-center gap-3 text-primary">
                    <User className="h-8 w-8" /> Name Your Hero
                  </h2>
                  <Input 
                    value={heroName} 
                    onChange={(e) => setHeroName(e.target.value)} 
                    placeholder="Enter hero name..."
                    className="h-16 text-2xl rounded-3xl border-4 focus:ring-primary font-black px-6 bg-white shadow-inner"
                  />
                </div>
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold font-subheadline text-muted-foreground">Pick a Personality</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {personalities.map((p) => (
                      <SelectionTile 
                        key={p.id} 
                        isSelected={personality.id === p.id} 
                        onClick={() => setPersonality(p)}
                        preview={() => <span className="text-5xl">{p.emoji}</span>}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeCategory === 'hair' && (
              <motion.div key="hair" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 flex-1">
                <h2 className="text-3xl font-headline flex items-center gap-3 text-primary">
                  <Scissors className="h-8 w-8" /> Hair Styles
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {hairStyles.map((h) => (
                    <SelectionTile 
                      key={h.id} 
                      isSelected={hairStyle === h.id} 
                      onClick={() => { setHairStyle(h.id); setAiPortrait(null); }}
                      preview={h.preview}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'outfit' && (
              <motion.div key="outfit" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 flex-1">
                <h2 className="text-3xl font-headline flex items-center gap-3 text-primary">
                  <Shield className="h-8 w-8" /> Magic Outfits
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {outfits.map((o) => (
                    <SelectionTile 
                      key={o.id} 
                      isSelected={outfit === o.id} 
                      onClick={() => { setOutfit(o.id); setAiPortrait(null); }}
                      preview={o.preview}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'accessory' && (
              <motion.div key="accessory" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 flex-1">
                <h2 className="text-3xl font-headline flex items-center gap-3 text-primary">
                  <Crown className="h-8 w-8" /> Accessories
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {accessories.map((a) => (
                    <SelectionTile 
                      key={a.id} 
                      isSelected={accessory === a.id} 
                      onClick={() => { setAccessory(a.id); setAiPortrait(null); }}
                      preview={a.preview}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {activeCategory === 'skin' && (
              <motion.div key="skin" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 flex-1">
                <h2 className="text-3xl font-headline flex items-center gap-3 text-primary">
                  <Palette className="h-8 w-8" /> Body Tones
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {skinTones.map((s) => (
                    <SelectionTile 
                      key={s.id} 
                      isSelected={skinTone === s.id} 
                      onClick={() => { setSkinTone(s.id); setAiPortrait(null); }}
                      preview={() => <div className="w-16 h-16 rounded-full border-4 border-white shadow-lg" style={{ backgroundColor: s.hex }} />}
                    />
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Nav Footer */}
          <div className="flex justify-between items-center mt-12 pt-8 border-t-4 border-primary/5">
            <Button variant="ghost" className="rounded-full h-12 px-6 font-bold" onClick={() => handleCatNav(-1)}>
              <ChevronLeft className="mr-2" /> Previous Step
            </Button>
            <div className="flex gap-2">
              {categories.map((c) => (
                <div 
                  key={c.id} 
                  className={cn(
                    "w-3 h-3 rounded-full transition-all", 
                    activeCategory === c.id ? "bg-primary w-8" : "bg-primary/20"
                  )} 
                />
              ))}
            </div>
            <Button variant="ghost" className="rounded-full h-12 px-6 font-bold" onClick={() => handleCatNav(1)}>
              Next Step <ChevronRight className="ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SelectionTile({ isSelected, onClick, preview: Preview }: { isSelected: boolean, onClick: () => void, preview: any }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center aspect-square rounded-[2.5rem] border-4 transition-all group overflow-hidden",
        isSelected 
          ? "bg-primary/10 text-primary-foreground border-primary shadow-2xl scale-105" 
          : "bg-white border-primary/5 hover:border-primary/20"
      )}
    >
      <div className="transition-transform group-hover:scale-125 duration-300">
        <Preview />
      </div>
    </button>
  );
}

function AttributePill({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white/50 backdrop-blur-sm p-4 rounded-3xl border-2 border-primary/10 flex flex-col items-center justify-center shadow-sm">
      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{label}</span>
      <span className="font-bold text-primary text-sm truncate w-full text-center">{value}</span>
    </div>
  );
}
