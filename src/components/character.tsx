// This file contains expanded SVG components for character customization.
import { motion, AnimatePresence } from "framer-motion";

interface CharacterProps {
  color?: string;
  pose?: string;
  power?: string;
  outfit?: string;
  accessory?: string;
}

export const CharacterBody = ({ color = "#F5E0B7", pose = "idle" }: { color?: string, pose?: string }) => {
  const variants = {
    idle: { y: [0, -5, 0], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
    fighting: { x: [-2, 2, -2], transition: { duration: 0.2, repeat: Infinity } },
    waving: { rotate: [0, -5, 5, 0], transition: { duration: 2, repeat: Infinity } },
    thinking: { scale: 0.98, transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } },
    flying: { y: [-10, 10, -10], rotate: [-5, 5, -5], transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } },
  };

  return (
    <motion.svg 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full" 
      animate={pose as any}
      variants={variants}
    >
        {/* Shadow */}
        <ellipse cx="50" cy="145" rx="20" ry="5" fill="black" opacity="0.1" />

        {/* Head */}
        <ellipse cx="50" cy="25" rx="20" ry="20" fill={color} />
        
        {/* Torso */}
        <rect x="35" y="45" width="30" height="50" rx="15" fill={color} />
        
        {/* Arms */}
        <motion.rect 
          x="25" y="45" width="10" height="40" rx="5" fill={color} 
          animate={pose === "fighting" ? { rotate: -60, x: -5 } : pose === "flying" ? { rotate: 80, x: -10, y: -10 } : pose === "waving" ? { rotate: -20 } : { rotate: -10 }}
          style={{ originX: "30px", originY: "45px" }}
        />
        <motion.rect 
          x="65" y="45" width="10" height="40" rx="5" fill={color} 
          animate={pose === "fighting" ? { rotate: 60, x: 5 } : pose === "flying" ? { rotate: -80, x: 10, y: -10 } : pose === "waving" ? { rotate: [0, -140, -120, -140], y: [0, -10, -10, -10] } : { rotate: 10 }}
          style={{ originX: "70px", originY: "45px" }}
        />
        
        {/* Legs */}
        <motion.rect 
          x="38" y="95" width="10" height="45" rx="5" fill={color} 
          animate={pose === "flying" ? { rotate: 15 } : pose === "fighting" ? { x: -5, rotate: -10 } : {}}
        />
        <motion.rect 
          x="52" y="95" width="10" height="45" rx="5" fill={color} 
          animate={pose === "flying" ? { rotate: -15 } : pose === "fighting" ? { x: 5, rotate: 10 } : {}}
        />
        
        {/* Face */}
        <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.95, 1] }}>
            <circle cx="45" cy="25" r="2" fill="black" />
            <circle cx="55" cy="25" r="2" fill="black" />
        </motion.g>
        <motion.path 
          d={pose === "thinking" ? "M 45 35 Q 50 35 55 35" : "M 45 32 Q 50 37 55 32"} 
          stroke="black" 
          fill="transparent" 
          strokeWidth="1.5" 
          strokeLinecap="round"
        />
    </motion.svg>
  );
};

export const KnightOutfit = ({ color = "#C0C0C0" }: { color?: string }) => (
    <motion.svg 
      initial={{ opacity: 0, scale: 0.8 }} 
      animate={{ opacity: 1, scale: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <rect x="35" y="45" width="30" height="45" rx="5" fill={color} stroke="#808080" strokeWidth="1" />
        <path d="M 42 55 L 58 55 L 50 70 Z" fill="#FFD700" opacity="0.8" />
        <rect x="35" y="85" width="30" height="10" fill={color} stroke="#808080" strokeWidth="1" />
    </motion.svg>
);

export const AdventurerOutfit = ({ color = "#92400e" }: { color?: string }) => (
    <motion.svg 
      initial={{ opacity: 0, scale: 0.8 }} 
      animate={{ opacity: 1, scale: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <rect x="35" y="45" width="30" height="50" rx="2" fill={color} />
        <rect x="35" y="65" width="30" height="5" fill="#451a03" />
        <rect x="40" y="50" width="8" height="10" rx="1" fill="#fef08a" opacity="0.5" />
        <rect x="52" y="50" width="8" height="10" rx="1" fill="#fef08a" opacity="0.5" />
    </motion.svg>
);

export const SuperheroCape = ({ color = "#ef4444" }: { color?: string }) => (
    <motion.svg 
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full -z-10"
    >
        <motion.path 
          d="M 35 45 L 5 145 L 95 145 L 65 45 Z" 
          fill={color} 
          animate={{ skewX: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
    </motion.svg>
);

export const WizardHat = () => (
    <motion.svg 
      initial={{ y: -50, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <path d="M 50 -15 L 85 20 L 15 20 Z" fill="#4B0082" stroke="#6b21a8" strokeWidth="1" />
        <ellipse cx="50" cy="20" rx="35" ry="6" fill="#4B0082" />
        <motion.path 
          d="M 50 0 L 52 5 L 48 5 Z" 
          fill="#fef08a" 
          animate={{ opacity: [0, 1, 0] }} 
          transition={{ duration: 1, repeat: Infinity }}
        />
    </motion.svg>
);

export const Goggles = () => (
    <motion.svg 
      initial={{ scale: 0.5, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <rect x="35" y="22" width="30" height="8" rx="2" fill="#451a03" />
        <circle cx="42" cy="26" r="6" stroke="#451a03" strokeWidth="2" fill="rgba(56, 189, 248, 0.4)" />
        <circle cx="58" cy="26" r="6" stroke="#451a03" strokeWidth="2" fill="rgba(56, 189, 248, 0.4)" />
        <motion.rect 
          x="40" y="24" width="4" height="4" rx="1" fill="white" opacity="0.6"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
    </motion.svg>
);

export const PowerEffect = ({ type = "magic" }: { type?: string }) => {
  if (type === "fire") {
    return (
      <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {[...Array(12)].map((_, i) => (
          <motion.path
            key={i}
            d="M 50 80 Q 55 60 50 40 Q 45 60 50 80"
            fill="#f97316"
            filter="url(#glow)"
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
            animate={{ 
              x: (Math.random() - 0.5) * 60, 
              y: -40 - Math.random() * 40, 
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.5, 0.2],
              rotate: Math.random() * 360
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </motion.svg>
    );
  }
  if (type === "magic") {
    return (
      <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.path
            key={i}
            d="M 50 75 L 53 78 L 50 81 L 47 78 Z"
            fill="#a855f7"
            initial={{ x: 50, y: 75, opacity: 0 }}
            animate={{ 
              x: 50 + (Math.random() - 0.5) * 100, 
              y: 75 + (Math.random() - 0.5) * 100, 
              opacity: [0, 1, 0],
              rotate: 360,
              scale: [1, 2, 1]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </motion.svg>
    );
  }
  if (type === "nature") {
    return (
      <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.path
            key={i}
            d="M 50 80 Q 60 70 50 60 Q 40 70 50 80"
            fill="#22c55e"
            initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
            animate={{ 
              x: (Math.random() - 0.5) * 80, 
              y: (Math.random() - 0.5) * 80, 
              opacity: [0, 0.7, 0],
              rotate: 360,
              scale: [0.5, 1, 0.5]
            }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </motion.svg>
    );
  }
  return null;
};
