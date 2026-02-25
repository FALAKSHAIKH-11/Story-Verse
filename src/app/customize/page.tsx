"use client";

import { CharacterCustomizer } from "@/components/features/character-customizer";
import { useUser } from "@/firebase";
import { LoaderCircle, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function CustomizePage() {
    const { user, isUserLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login');
        }
    }, [user, isUserLoading, router]);

    if (isUserLoading || !user) {
        return (
            <div className="flex justify-center items-center h-screen">
                <LoaderCircle className="animate-spin h-12 w-12" />
            </div>
        );
    }

  return (
    <div className="min-h-screen bg-background pt-24 pb-32">
       <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4"
          >
            <Sparkles size={16} />
            HERO STUDIO
          </motion.div>
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold font-headline text-foreground tracking-tight"
          >
            Create Your <span className="text-accent">Hero</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-xl text-muted-foreground font-subheadline"
          >
            Choose your outfit and accessories to get ready for your magical journey!
          </motion.p>
        </header>

        <div className="max-w-6xl mx-auto">
            <CharacterCustomizer />
        </div>
      </div>
    </div>
  );
}
