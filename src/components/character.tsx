// This file contains simplified SVG components for character customization.
import { motion } from "framer-motion";

export const CharacterBody = ({ color = "#F5E0B7", pose = "idle" }: { color?: string, pose?: string }) => {
  const isHeroic = pose === "heroic";
  const isFlying = pose === "flying";

  return (
    <motion.svg 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full" 
      aria-label="Character body"
      animate={pose === "idle" ? { y: [0, -5, 0] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
        {/* Head */}
        <ellipse cx="50" cy="25" rx="20" ry="20" fill={color} />
        
        {/* Torso */}
        <rect x="35" y="45" width="30" height="50" rx="15" fill={color} />
        
        {/* Arms */}
        <motion.rect 
          x="25" y="45" width="10" height="40" rx="5" fill={color} 
          animate={isHeroic ? { rotate: -40, x: -5 } : isFlying ? { rotate: 80, x: -10, y: -10 } : { rotate: -10 }}
          style={{ originX: "30px", originY: "45px" }}
        />
        <motion.rect 
          x="65" y="45" width="10" height="40" rx="5" fill={color} 
          animate={isHeroic ? { rotate: 40, x: 5 } : isFlying ? { rotate: -80, x: 10, y: -10 } : { rotate: 10 }}
          style={{ originX: "70px", originY: "45px" }}
        />
        
        {/* Legs */}
        <motion.rect 
          x="38" y="95" width="10" height="45" rx="5" fill={color} 
          animate={isFlying ? { rotate: 15 } : {}}
        />
        <motion.rect 
          x="52" y="95" width="10" height="45" rx="5" fill={color} 
          animate={isFlying ? { rotate: -15 } : {}}
        />
        
        {/* Face */}
        <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.95, 1] }}>
            <circle cx="45" cy="25" r="2" fill="black" />
            <circle cx="55" cy="25" r="2" fill="black" />
        </motion.g>
        <path d="M 45 32 Q 50 37 55 32" stroke="black" fill="transparent" strokeWidth="1" />
    </motion.svg>
  );
};

export const KnightOutfit = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Knight outfit">
        <rect x="35" y="45" width="30" height="40" rx="5" fill="#C0C0C0" stroke="#808080" strokeWidth="1" />
        <path d="M 40 55 L 60 55 L 50 70 Z" fill="#FFD700" />
    </svg>
);

export const SpaceSuit = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Space suit">
        <rect x="34" y="44" width="32" height="52" rx="14" fill="white" stroke="#e2e8f0" strokeWidth="2" />
        <circle cx="50" cy="70" r="8" fill="#38bdf8" opacity="0.3" />
    </svg>
);

export const SuperheroCape = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full -z-10" aria-label="Superhero cape">
        <path d="M 35 45 L 5 145 L 95 145 L 65 45 Z" fill="#ef4444" />
    </svg>
);

export const WizardHat = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Wizard hat">
        <path d="M 50 -5 L 75 20 L 25 20 Z" fill="#4B0082" />
        <ellipse cx="50" cy="20" rx="30" ry="5" fill="#4B0082" />
    </svg>
);

export const Goggles = () => (
    <svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full" aria-label="Goggles">
        <circle cx="42" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="rgba(56, 189, 248, 0.5)" />
        <circle cx="58" cy="25" r="7" stroke="#654321" strokeWidth="2" fill="rgba(56, 189, 248, 0.5)" />
    </svg>
);

export const PowerEffect = ({ type = "magic" }: { type?: string }) => {
  if (type === "fire") {
    return (
      <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={40 + Math.random() * 20}
            cy={60 + Math.random() * 40}
            r={2 + Math.random() * 4}
            fill="#f97316"
            animate={{ y: -60, opacity: 0, scale: 2 }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </motion.svg>
    );
  }
  if (type === "magic") {
    return (
      <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.path
            key={i}
            d="M 50 75 L 55 80 L 50 85 L 45 80 Z"
            fill="#a855f7"
            initial={{ x: 50, y: 75, opacity: 0 }}
            animate={{ 
              x: 50 + (Math.random() - 0.5) * 80, 
              y: 75 + (Math.random() - 0.5) * 80, 
              opacity: [0, 1, 0],
              rotate: 360 
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </motion.svg>
    );
  }
  return null;
};
