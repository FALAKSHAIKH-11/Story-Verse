
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, User, Sparkles, Star, Gift, BookOpen, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet"
import { signOut } from "firebase/auth";
import { useAuth } from "@/firebase";
import { motion } from "framer-motion";

const MAGIC_MESSAGES = [
  {
    id: 1,
    title: "A Message from Luna!",
    text: "Great job picking tea leaves! You're a natural adventurer. ✨",
    icon: Sparkles,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    id: 2,
    title: "New Story Unlocked",
    text: "The library has a new magical tale waiting just for you! 📖",
    icon: BookOpen,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    id: 3,
    title: "Friendship Star",
    text: "You helped a friend today! Here's a shiny star for your collection. ⭐",
    icon: Star,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    id: 4,
    title: "Special Gift",
    text: "Check your Hero Studio for a brand new magic cape! 🎁",
    icon: Gift,
    color: "text-secondary-foreground",
    bgColor: "bg-secondary",
  },
  {
    id: 5,
    title: "Heroic Hug",
    text: "You're doing amazing! Keep exploring and being kind. ❤️",
    icon: Heart,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  }
];

function HeaderActions() {
  const { user } = useUser();
  const auth = useAuth();

  const handleSignOut = () => {
    if(auth) {
      signOut(auth);
    }
  }

  return (
     <div className="flex items-center gap-2">
        <Sheet>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="p-2 hover:bg-primary/10 transition-colors">
                    <div className="relative">
                      <Mail className="h-6 w-6" />
                      {user && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                        </span>
                      )}
                    </div>
                    <span className="sr-only">Magic Mail</span>
                  </Button>
                </SheetTrigger>
              </TooltipTrigger>
              <TooltipContent className="rounded-full bg-primary text-primary-foreground font-bold border-none shadow-lg">
                <p>Magic Mail</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <SheetContent side="right" className="w-full sm:max-w-md rounded-l-[3rem] border-none shadow-2xl bg-white p-0 overflow-hidden">
            <div className="h-full flex flex-col">
              <SheetHeader className="p-8 pb-4 bg-gradient-to-b from-primary/10 to-transparent">
                <SheetTitle className="text-3xl font-headline flex items-center gap-3 text-primary">
                  <Mail className="h-8 w-8" />
                  Magic Mail
                </SheetTitle>
                <SheetDescription className="font-subheadline text-lg">
                  Special messages from the Story Verse!
                </SheetDescription>
              </SheetHeader>
              
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
                {MAGIC_MESSAGES.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-5 rounded-3xl border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group hover:shadow-md bg-card/50"
                  >
                    <div className="flex gap-4">
                      <div className={`h-12 w-12 rounded-2xl ${msg.bgColor} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                        <msg.icon className={`h-6 w-6 ${msg.color}`} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold font-subheadline text-foreground">{msg.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {msg.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-8 bg-muted/30">
                <Button className="w-full rounded-full h-14 font-black text-lg shadow-lg" variant="default" asChild>
                  <Link href="/create-story">
                    <Sparkles className="mr-2 h-5 w-5" />
                    MAKE MORE MAGIC
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

         <DropdownMenu>
          <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-2 hover:bg-primary/10 transition-colors">
                <User className="h-6 w-6" />
                <span className="sr-only">User Profile</span>
              </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-2xl p-2 min-w-[200px] shadow-xl border-primary/10">
              {user ? (
                  <>
                      <DropdownMenuLabel className="font-subheadline text-primary">My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="rounded-xl font-bold cursor-pointer focus:bg-primary/10 focus:text-primary">
                          <Link href="/customize" className="w-full">Hero Studio</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="rounded-xl font-bold cursor-pointer focus:bg-primary/10 focus:text-primary">
                          <Link href="/library" className="w-full">My Library</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut} className="rounded-xl font-bold cursor-pointer focus:bg-destructive/10 focus:text-destructive">
                          Log out
                      </DropdownMenuItem>
                  </>
              ) : (
                  <>
                      <DropdownMenuItem asChild className="rounded-xl font-bold cursor-pointer focus:bg-primary/10 focus:text-primary">
                          <Link href="/login">Log In</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="rounded-xl font-bold cursor-pointer focus:bg-primary/10 focus:text-primary">
                          <Link href="/signup">Sign Up</Link>
                      </DropdownMenuItem>
                  </>
              )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
  )
}

export function Header() {
  const pathname = usePathname();

  if (pathname === '/' || pathname.startsWith('/story/')) {
    return null;
  }

  return (
    <header className="fixed top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/stories" className="text-2xl font-bold font-headline tracking-wide hover:scale-105 transition-transform">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            STORY VERSE
          </span>
        </Link>
        <HeaderActions />
      </div>
    </header>
  );
}
