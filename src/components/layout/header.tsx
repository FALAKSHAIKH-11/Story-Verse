"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, User, Palette } from "lucide-react";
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
import { signOut } from "firebase/auth";
import { useAuth } from "@/firebase";
import { useEffect, useState } from "react";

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
        <Button variant="ghost" size="icon">
          <Mail />
          <span className="sr-only">Notifications</span>
        </Button>
         <DropdownMenu>
          <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User />
                <span className="sr-only">User Profile</span>
              </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
              {user ? (
                  <>
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                          <Link href="/customize">
                              <Palette className="mr-2 h-4 w-4" />
                              <span>Customize Character</span>
                          </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut}>
                          Log out
                      </DropdownMenuItem>
                  </>
              ) : (
                  <>
                      <DropdownMenuItem asChild>
                          <Link href="/login">Log In</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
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
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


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
        {isClient && <HeaderActions />}
      </div>
    </header>
  );
}
