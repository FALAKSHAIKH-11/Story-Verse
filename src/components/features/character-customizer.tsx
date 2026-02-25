"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CharacterBody, 
  KnightOutfit, 
  SpaceSuit, 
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
  Smile
} from "lucide-react";
import { cn } from "@/lib/utils";

const colors = [
  { id: 'classic', hex: '#F5E0B7' },
  { id: 'mint', hex: '#bbf7d0' },
  { id: 'blue', hex: '#bfdbfe' },
  { id: 'purple', hex: '#e9d5ff' },
  { id: 'peach', hex: '#ffedd5' },
];

const poses = [
  { id: 'idle', label: 'Idle', icon: Smile },
  { id: 'heroic', label: 'Heroic', icon: Shield },
  { id: 'flying', label: 'Flying', icon: Rocket },
];

const powers = [
  { id: 'none', label: 'None', icon: null },
  { id: 'magic', label: 'Magic', icon: Sparkles },
  { id: 'fire', label: 'Fire', icon: Flame },
];

const worlds = [
  { id: 'sky', label: 'Sky', color: 'bg-sky-100', icon: Cloud },
  { id: 'forest', label: 'Forest', color: 'bg-emerald-50', icon: Cloud },
  { id: 'castle', label: 'Castle', color: 'bg-amber-50', icon: Castle },
  { id: 'space', label: 'Space', color: 'bg-slate-900', icon: Telescope },
];

const outfits = [
  { id: 'none', label: 'Classic', icon: Sparkles },
  { id: 'knight', label: 'Knight', icon: Shield },
  { id: 'space', label: 'Space', icon: Rocket },
  { id: 'superhero', label: 'Hero', icon: Zap },
];

const accessories = [
  { id: 'none', label: 'None', icon: null },
  { id: 'wizard-hat', label: 'Wizard Hat', icon: Sparkles },
  { id: 'goggles', label: 'Goggles', icon: Telescope },
];

export function CharacterCustomizer() {
  const [outfit, setOutfit] = useState("none");
  const [accessory, setAccessory] = useState("none");
  const [color, setColor] = useState("#F5E0B7");
  const [pose, setPose] = useState("idle");
  const [power, setPower] = useState("none");
  const [world, setWorld] = useState("sky");
  const [isSaving, setIsSaving] = useState(false);
  
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSave = () => {
    if (!user) return;
    setIsSaving(true);

    const customizationRef = doc(firestore, 'users', user.uid, 'characterCustomizations', 'current');
    
    setDocumentNonBlocking(customizationRef, {
      id: 'current',
      userId: user.uid,
      outfit,
      accessories: accessory,
      color,
      pose,
      power,
      world,
      updatedAt: new Date().toISOString()
    }, { merge: true });

    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Hero Saved!",
        description: "Your hero is ready for the next adventure.",
      });
    }, 800);
  };

  const activeWorldColor = worlds.find(w => w.id === world)?.color || 'bg-sky-100';

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center p-4">
      {/* Hero Preview Panel */}
      <div className="w-full lg:w-1/2 flex flex-col items-center gap-6">
        <motion.div 
          layout
          className={cn(
            "relative w-full aspect-square max-w-md rounded-[3rem] shadow-2xl flex items-center justify-center p-8 overflow-hidden transition-colors duration-500",
            activeWorldColor
          )}
        >
          {/* World decorative elements */}
          {world === 'sky' && (
            <div className="absolute inset-0">
               {[...Array(4)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="absolute text-white/40"
                    style={{ left: `${25 * i}%`, top: `${15 + i * 20}%` }}
                    animate={{ x: [-20, 20, -20] }}
                    transition={{ duration: 10 + i * 2, repeat: Infinity }}
                  >
                    <Cloud size={48 + i * 12} />
                  </motion.div>
               ))}
            </div>
          )}

          {world === 'space' && (
            <div className="absolute inset-0">
               {[...Array(20)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    className="absolute bg-white rounded-full"
                    style={{ 
                      left: `${Math.random() * 100}%`, 
                      top: `${Math.random() * 100}%`,
                      width: Math.random() * 3,
                      height: Math.random() * 3
                    }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
                  />
               ))}
            </div>
          )}

          <motion.div 
            key={`${outfit}-${accessory}-${color}-${pose}-${power}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-64 h-80 z-10"
          >
            <AnimatePresence mode="popLayout">
              {outfit === 'superhero' && <SuperheroCape key="cape" />}
              <CharacterBody key="body" color={color} pose={pose} />
              {outfit === 'knight' && <KnightOutfit key="knight" />}
              {outfit === 'space' && <SpaceSuit key="space" />}
              {accessory === 'wizard-hat' && <WizardHat key="wizard" />}
              {accessory === 'goggles' && <Goggles key="goggles" />}
              <PowerEffect key="power" type={power} />
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          size="lg"
          className="w-full max-w-sm h-16 text-xl rounded-2xl shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
        >
          {isSaving ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
              <Sparkles className="mr-2" />
            </motion.div>
          ) : (
            <><CheckCircle2 className="mr-2 h-6 w-6" /> Save Hero</>
          )}
        </Button>
      </div>

      {/* Control Panel */}
      <div className="w-full lg:w-1/2 bg-card rounded-3xl p-6 shadow-xl border overflow-y-auto max-h-[700px]">
        <Tabs defaultValue="outfits" className="w-full">
          <TabsList className="flex flex-wrap h-auto bg-muted/50 p-1 rounded-2xl mb-6 gap-1">
            <TabsTrigger value="outfits" className="flex-1 rounded-xl py-2 px-3 text-sm font-bold data-[state=active]:bg-background">Style</TabsTrigger>
            <TabsTrigger value="colors" className="flex-1 rounded-xl py-2 px-3 text-sm font-bold data-[state=active]:bg-background">Color</TabsTrigger>
            <TabsTrigger value="poses" className="flex-1 rounded-xl py-2 px-3 text-sm font-bold data-[state=active]:bg-background">Pose</TabsTrigger>
            <TabsTrigger value="powers" className="flex-1 rounded-xl py-2 px-3 text-sm font-bold data-[state=active]:bg-background">Powers</TabsTrigger>
            <TabsTrigger value="worlds" className="flex-1 rounded-xl py-2 px-3 text-sm font-bold data-[state=active]:bg-background">World</TabsTrigger>
          </TabsList>

          <TabsContent value="outfits" className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {outfits.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setOutfit(item.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2 h-24",
                    outfit === item.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-muted"
                  )}
                >
                  <item.icon className="h-6 w-6" />
                  <span className="font-bold text-xs">{item.label}</span>
                </motion.button>
              ))}
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Accessories</h4>
              <div className="grid grid-cols-3 gap-3">
                {accessories.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setAccessory(item.id)}
                    className={cn(
                      "p-3 rounded-xl border transition-all text-xs font-bold",
                      accessory === item.id ? "bg-accent text-accent-foreground border-accent" : "bg-background border-muted"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="colors">
            <div className="grid grid-cols-5 gap-4">
              {colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setColor(c.hex)}
                  className={cn(
                    "w-full aspect-square rounded-full border-4 transition-all transform hover:scale-110",
                    color === c.hex ? "border-primary" : "border-transparent"
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="poses">
            <div className="grid grid-cols-1 gap-3">
              {poses.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPose(p.id)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                    pose === p.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-muted"
                  )}
                >
                  <p.icon className="h-6 w-6" />
                  <span className="font-bold">{p.label}</span>
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="powers">
             <div className="grid grid-cols-1 gap-3">
              {powers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPower(p.id)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all",
                    power === p.id ? "bg-purple-100 border-purple-400" : "bg-background border-muted"
                  )}
                >
                  <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center">
                    {p.icon ? <p.icon className="h-5 w-5 text-purple-600" /> : <div className="text-xs">X</div>}
                  </div>
                  <span className="font-bold">{p.label}</span>
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="worlds">
             <div className="grid grid-cols-2 gap-3">
              {worlds.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWorld(w.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all gap-2",
                    world === w.id ? "bg-sky-50 border-sky-400" : "bg-background border-muted"
                  )}
                >
                  <w.icon className="h-8 w-8 text-sky-600" />
                  <span className="font-bold">{w.label}</span>
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}