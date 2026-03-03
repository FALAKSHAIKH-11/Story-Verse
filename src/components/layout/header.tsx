
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, User } from "lucide-react";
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
import { signOut } from "firebase/auth";
import { useAuth } from "@/firebase";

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
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" className="p-2">
                <Mail className="h-6 w-6" />
                <span className="sr-only">Magic Mail</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent className="rounded-full bg-primary text-primary-foreground font-bold border-none shadow-lg">
              <p>Magic Mail</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

         <DropdownMenu>
          <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-2">
                <User className="h-6 w-6" />
                <span className="sr-only">User Profile</span>
              </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
              {user ? (
                  <>
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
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

  if (pathname === '/' || pathname.startsWith('/story/')) {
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
        <HeaderActions />
      </div>
    </header>
  );
}
