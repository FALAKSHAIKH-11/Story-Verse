
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sparkles, Library, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/stories", label: "Home", icon: Home },
  { href: "/customize", label: "Hero Studio", icon: UserCircle },
  { href: "/create-story", label: "Create Story", icon: Sparkles },
  { href: "/library", label: "Library", icon: Library },
];

export function BottomNav() {
  const pathname = usePathname();

  // Hide bottom nav on landing page and during full-screen story reading
  if (pathname === '/' || pathname.startsWith('/story/')) {
    return null;
  }

  const NavLink = ({ href, label, icon: Icon }: typeof navItems[0]) => (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center justify-center gap-1 p-2 rounded-md text-[10px] font-bold transition-all w-full",
        pathname === href
          ? "text-primary scale-110"
          : "text-muted-foreground hover:text-primary/70"
      )}
    >
      <Icon className={cn("h-6 w-6", pathname === href && "animate-bounce")} />
      <span>{label}</span>
    </Link>
  );

  return (
    <footer className="fixed bottom-0 z-50 w-full border-t-2 border-primary/10 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
      <div className="container px-2">
        <nav className="flex justify-around items-center h-20">
          {navItems.map((item) => (
            <NavLink key={item.label} {...item} />
          ))}
        </nav>
      </div>
    </footer>
  );
}
