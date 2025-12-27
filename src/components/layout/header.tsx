"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase";

export function Header() {
  const pathname = usePathname();
  const { user } = useUser();

  if (pathname === '/') {
    return null;
  }

  return (
    <header className="fixed top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/stories" className="text-2xl font-bold font-headline tracking-wide">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            STORY VERSE
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-6 w-6" />
            <span className="sr-only">Notifications</span>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href={user ? "/profile" : "/signup"}>
              <UserCircle className="h-6 w-6" />
              <span className="sr-only">User Profile</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
