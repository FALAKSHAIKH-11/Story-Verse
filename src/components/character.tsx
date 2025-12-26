// This file contains simplified SVG components for character customization.

export const CharacterBody = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Character body">
        <ellipse cx="50" cy="25" rx="20" ry="20" fill="#F5E0B7" />
        <rect x="35" y="45" width="30" height="50" rx="15" fill="#F5E0B7" />
        <rect x="25" y="45" width="10" height="40" rx="5" fill="#F5E0B7" transform="rotate(-10 30 65)" />
        <rect x="65" y="45" width="10" height="40" rx="5" fill="#F5E0B7" transform="rotate(10 70 65)" />
        <rect x="38" y="95" width="10" height="45" rx="5" fill="#F5E0B7" />
        <rect x="52" y="95" width="10" height="45" rx="5" fill="#F5E0B7" />
        <circle cx="45" cy="25" r="2" fill="black" />
        <circle cx="55" cy="25" r="2" fill="black" />
        <path d="M 45 32 Q 50 37 55 32" stroke="black" fill="transparent" strokeWidth="1" />
    </svg>
);

export const KnightOutfit = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Knight outfit">
        <rect x="35" y="45" width="30" height="50" rx="15" fill="#C0C0C0" />
        <path d="M 40 60 L 60 60 L 50 75 Z" fill="#FFF59D" />
    </svg>
);

export const WizardHat = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Wizard hat">
        <path d="M 50 0 L 75 20 L 25 20 Z" fill="#4B0082" />
        <ellipse cx="50" cy="20" rx="30" ry="5" fill="#4B0082" />
    </svg>
);

export const Goggles = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Goggles">
        <rect x="35" y="20" width="30" height="2" fill="#654321" />
        <circle cx="42" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="hsl(var(--primary))" />
        <circle cx="58" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="hsl(var(--primary))" />
    </svg>
);
