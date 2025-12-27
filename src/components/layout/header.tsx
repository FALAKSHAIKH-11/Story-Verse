"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, BookOpen, Palette, Sparkles, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";


const navItems = [
  { href: "/stories", label: "Stories", icon: BookOpen },
  { href: "/customize", label: "Customize", icon: Palette },
  { href: "/recommendations", label: "For You", icon: Sparkles },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  // Do not render header on the start page
  if (pathname === '/') {
    return null;
  }

  const NavLink = ({ href, label, icon: Icon }: typeof navItems[0]) => (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        pathname === href
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground hover:bg-secondary/80 hover:text-secondary-foreground"
      )}
      onClick={() => setSheetOpen(false)}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/stories" className="mr-6 flex items-center space-x-2">
          <BookHeart className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl font-headline tracking-tighter">
            STORY VERSE
          </span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-4">
          {navItems.map((item) => (
            <NavLink key={item.label} {...item} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <Link href="/stories" className="mr-6 flex items-center space-x-2 mb-6" onClick={() => setSheetOpen(false)}>
                <BookHeart className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl font-headline tracking-tighter">
                  STORY VERSE
                </span>
              </Link>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                    <NavLink key={item.label} {...item} />
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
