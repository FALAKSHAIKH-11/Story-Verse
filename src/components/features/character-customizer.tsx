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
  Crown 
} from "@/components/character";
import { Wand2, Shield, Rocket, Zap, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const outfits = [
  { id: 'none', label: 'Classic', icon: Sparkles },
  { id: 'knight', label: 'Knight', icon: Shield },
  { id: 'space', label: 'Space', icon: Rocket },
  { id: 'superhero', label: 'Hero', icon: Zap },
];

const accessories = [
  { id: 'none', label: 'None', icon: null },
  { id: 'wizard-hat', label: 'Wizard Hat', icon: Wand2 },
  { id: 'goggles', label: 'Goggles', icon: null },
  { id: 'crown', label: 'Crown', icon: null },
];

export function CharacterCustomizer() {
  const [outfit, setOutfit] = useState("none");
  const [accessory, setAccessory] = useState("none");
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

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start justify-center p-4">
      {/* Hero Preview Panel */}
      <div className="w-full lg:w-1/2 flex flex-col items-center gap-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full aspect-square max-w-md bg-gradient-to-b from-sky-200/50 to-purple-200/50 rounded-[3rem] shadow-inner flex items-center justify-center p-8 overflow-hidden"
        >
          {/* Decorative background sparks */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
             {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -100],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                  className="absolute bottom-0 text-primary/20"
                  style={{ left: `${20 * i}%` }}
                >
                  <Sparkles size={24 + (i * 4)} />
                </motion.div>
             ))}
          </div>

          <motion.div 
            key={`${outfit}-${accessory}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative w-64 h-80 z-10"
          >
            <AnimatePresence mode="popLayout">
              {outfit === 'superhero' && <SuperheroCape key="cape" />}
              <CharacterBody key="body" />
              {outfit === 'knight' && <KnightOutfit key="knight" />}
              {outfit === 'space' && <SpaceSuit key="space" />}
              {accessory === 'wizard-hat' && <WizardHat key="wizard" />}
              {accessory === 'goggles' && <Goggles key="goggles" />}
              {accessory === 'crown' && <Crown key="crown" />}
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
            <><CheckCircle2 className="mr-2 h-6 w-6" /> Ready for Adventure!</>
          )}
        </Button>
      </div>

      {/* Control Panel */}
      <div className="w-full lg:w-1/2">
        <Tabs defaultValue="outfits" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-14 bg-muted/50 p-1 rounded-2xl mb-6">
            <TabsTrigger value="outfits" className="rounded-xl text-lg font-subheadline data-[state=active]:bg-background">
              Outfits
            </TabsTrigger>
            <TabsTrigger value="accessories" className="rounded-xl text-lg font-subheadline data-[state=active]:bg-background">
              Accessories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="outfits">
            <div className="grid grid-cols-2 gap-4">
              {outfits.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setOutfit(item.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all gap-3 h-32",
                    outfit === item.id 
                      ? "bg-primary text-primary-foreground border-primary shadow-lg" 
                      : "bg-background border-muted hover:border-primary/50"
                  )}
                >
                  <item.icon className={cn("h-8 w-8", outfit === item.id ? "text-primary-foreground" : "text-primary")} />
                  <span className="font-bold font-subheadline text-lg">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="accessories">
            <div className="grid grid-cols-2 gap-4">
              {accessories.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setAccessory(item.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all gap-3 h-32",
                    accessory === item.id 
                      ? "bg-accent text-accent-foreground border-accent shadow-lg" 
                      : "bg-background border-muted hover:border-accent/50"
                  )}
                >
                  {item.icon ? (
                    <item.icon className={cn("h-8 w-8", accessory === item.id ? "text-accent-foreground" : "text-accent")} />
                  ) : (
                    <div className="h-8 w-8 rounded-full border-2 border-dashed border-muted flex items-center justify-center text-xs">X</div>
                  )}
                  <span className="font-bold font-subheadline text-lg">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
