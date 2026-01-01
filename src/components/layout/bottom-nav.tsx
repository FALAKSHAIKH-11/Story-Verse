
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sparkles, Library } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/stories", label: "Home", icon: Home },
  { href: "/create-story", label: "Create Story", icon: Sparkles },
  { href: "/library", label: "Library", icon: Library },
];

export function BottomNav() {
  const pathname = usePathname();

  if (pathname === '/' || pathname.startsWith('/story/')) {
    return null;
  }

  const NavLink = ({ href, label, icon: Icon }: typeof navItems[0]) => (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center justify-center gap-1 p-2 rounded-md text-xs font-medium transition-colors w-full",
        pathname === href
          ? "text-primary"
          : "text-muted-foreground hover:text-accent-foreground"
      )}
    >
      <Icon className="h-6 w-6" />
      <span>{label}</span>
    </Link>
  );

  return (
    <footer className="fixed bottom-0 z-50 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-0">
        <nav className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <NavLink key={item.label} {...item} />
          ))}
        </nav>
      </div>
    </footer>
  );
}
