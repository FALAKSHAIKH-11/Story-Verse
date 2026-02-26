
'use client';

import { useState, useEffect } from 'react';

interface TypingTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export function TypingText({ text, speed = 25, onComplete }: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(index));
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, speed, onComplete]);

  return (
    <p className="text-lg leading-relaxed whitespace-pre-line animate-in fade-in duration-1000">
      {displayedText}
      {index < text.length && (
        <span className="inline-block w-1.5 h-5 ml-1 bg-primary animate-pulse align-middle" />
      )}
    </p>
  );
}
