'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function StartPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/stories');
    }, 4000); // Redirect after 4 seconds to match the animation

    return () => clearTimeout(timer); // Cleanup the timer if the component unmounts
  }, [router]);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <h1 
        className="text-8xl md:text-9xl font-bold font-headline tracking-wider leading-tight animate-fade-in-out bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
        style={{textShadow: '0 4px 8px hsla(var(--primary), 0.2)'}}
      >
        STORY VERSE
      </h1>
    </div>
  );
}
