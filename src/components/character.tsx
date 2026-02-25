// This file contains simplified SVG components for character customization.

export const CharacterBody = ({ color = "#F5E0B7" }: { color?: string }) => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Character body">
        <ellipse cx="50" cy="25" rx="20" ry="20" fill={color} />
        <rect x="35" y="45" width="30" height="50" rx="15" fill={color} />
        <rect x="25" y="45" width="10" height="40" rx="5" fill={color} transform="rotate(-10 30 65)" />
        <rect x="65" y="45" width="10" height="40" rx="5" fill={color} transform="rotate(10 70 65)" />
        <rect x="38" y="95" width="10" height="45" rx="5" fill={color} />
        <rect x="52" y="95" width="10" height="45" rx="5" fill={color} />
        <circle cx="45" cy="25" r="2" fill="black" />
        <circle cx="55" cy="25" r="2" fill="black" />
        <path d="M 45 32 Q 50 37 55 32" stroke="black" fill="transparent" strokeWidth="1" />
    </svg>
);

export const KnightOutfit = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Knight outfit">
        <rect x="35" y="45" width="30" height="50" rx="10" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
        <path d="M 40 60 L 60 60 L 50 75 Z" fill="#FFD700" />
        <rect x="30" y="45" width="40" height="10" rx="5" fill="#C0C0C0" />
    </svg>
);

export const SpaceSuit = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Space suit">
        <rect x="35" y="45" width="30" height="50" rx="12" fill="white" stroke="#e2e8f0" strokeWidth="2" />
        <circle cx="50" cy="70" r="10" fill="#38bdf8" opacity="0.3" />
        <rect x="42" y="55" width="16" height="8" rx="2" fill="#ef4444" />
    </svg>
);

export const SuperheroCape = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full -z-10" aria-label="Superhero cape">
        <path d="M 35 45 L 10 140 L 90 140 L 65 45 Z" fill="#ef4444" />
    </svg>
);

export const WizardHat = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Wizard hat">
        <path d="M 50 0 L 75 20 L 25 20 Z" fill="#4B0082" />
        <ellipse cx="50" cy="20" rx="30" ry="5" fill="#4B0082" />
        <circle cx="50" cy="10" r="2" fill="#FFD700" />
    </svg>
);

export const Goggles = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Goggles">
        <rect x="35" y="23" width="30" height="2" fill="#654321" />
        <circle cx="42" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="rgba(56, 189, 248, 0.5)" />
        <circle cx="58" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="rgba(56, 189, 248, 0.5)" />
    </svg>
);

export const Crown = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Crown">
        <path d="M 35 15 L 40 5 L 50 15 L 60 5 L 65 15 L 65 20 L 35 20 Z" fill="#FFD700" />
    </svg>
);
