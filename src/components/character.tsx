// This file contains expanded components for character customization.
import { motion } from "framer-motion";

interface CharacterProps {
  color?: string;
  pose?: string;
  power?: string;
  outfit?: string;
  accessory?: string;
  hair?: string;
}

export const Hair1 = ({ color = "#4b2c20" }) => (
  <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full z-20">
    <path d="M 30 25 Q 30 5 50 5 Q 70 5 70 25 L 75 15 L 65 10 L 55 5 L 45 5 L 35 10 L 25 15 Z" fill={color} />
  </motion.svg>
);

export const Hair2 = ({ color = "#ffd700" }) => (
  <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full z-20">
    <path d="M 30 25 Q 30 0 50 0 Q 70 0 70 25 Q 80 40 70 55 Q 50 60 30 55 Q 20 40 30 25" fill={color} />
  </motion.svg>
);

export const Hair3 = ({ color = "#2d1b14" }) => (
  <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full z-20">
    <circle cx="35" cy="15" r="8" fill={color} />
    <circle cx="50" cy="10" r="8" fill={color} />
    <circle cx="65" cy="15" r="8" fill={color} />
    <circle cx="30" cy="25" r="8" fill={color} />
    <circle cx="70" cy="25" r="8" fill={color} />
    <path d="M 30 25 Q 50 15 70 25" fill={color} />
  </motion.svg>
);

export const Hair4 = ({ color = "#3b82f6" }) => (
  <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full z-20">
    <path d="M 30 25 Q 30 5 50 5 Q 70 5 70 25 Z" fill={color} />
    <circle cx="50" cy="5" r="4" fill={color} />
  </motion.svg>
);

export const Hair5 = ({ color = "#4b2c20" }) => (
  <motion.svg viewBox="0 0 100 150" className="absolute inset-0 w-full h-full z-20">
    <path d="M 30 25 Q 30 5 50 5 Q 70 5 70 25 L 75 15 L 65 10 L 55 5 L 45 5 L 35 10 L 25 15 Z" fill={color} />
    <rect x="28" y="18" width="44" height="6" rx="2" fill="#ef4444" />
    <path d="M 72 21 L 80 18 L 80 24 Z" fill="#ef4444" />
  </motion.svg>
);

export const Hair = ({ style = "hair1" }: { style?: string }) => {
  switch (style) {
    case "hair1": return <Hair1 />;
    case "hair2": return <Hair2 />;
    case "hair3": return <Hair3 />;
    case "hair4": return <Hair4 />;
    case "hair5": return <Hair5 />;
    default: return <Hair1 />;
  }
};

export const CharacterBody = ({ color = "#F5E0B7", pose = "idle" }: { color?: string, pose?: string }) => {
  const variants = {
    idle: { 
      y: [0, -8, 0],
      transition: { 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut" 
      } 
    },
    fighting: { 
      x: [-1, 1, -1],
      y: [0, -2, 0],
      transition: { 
        duration: 0.15, 
        repeat: Infinity 
      } 
    },
    waving: { 
      rotate: [0, -2, 2, 0],
      y: [0, -4, 0],
      transition: { 
        duration: 2.5, 
        repeat: Infinity,
        ease: "easeInOut"
      } 
    },
    thinking: { 
      scale: [1, 0.98, 1],
      rotate: [0, 1, -1, 0],
      transition: { 
        duration: 3, 
        repeat: Infinity, 
        ease: "easeInOut" 
      } 
    },
    flying: { 
      y: [-15, 15, -15], 
      rotate: [-8, 8, -8], 
      transition: { 
        duration: 2.5, 
        repeat: Infinity, 
        ease: "easeInOut" 
      } 
    },
  };

  return (
    <motion.svg 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full" 
      animate={pose as any}
      variants={variants}
    >
        <motion.ellipse 
          cx="50" cy="145" rx="20" ry="5" 
          fill="black" opacity="0.1"
          animate={{
            scale: pose === "flying" ? [0.6, 0.8, 0.6] : [0.9, 1, 0.9],
            opacity: pose === "flying" ? [0.05, 0.1, 0.05] : [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <ellipse cx="50" cy="25" rx="20" ry="20" fill={color} />
        
        <motion.rect 
          x="35" y="45" width="30" height="50" rx="15" fill={color}
          animate={{
            scaleY: [1, 1.03, 1],
            y: [0, -1, 0]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.rect 
          x="25" y="45" width="10" height="40" rx="5" fill={color} 
          animate={
            pose === "fighting" ? { rotate: -60, x: -5 } : 
            pose === "flying" ? { rotate: 80, x: -10, y: -10 } : 
            pose === "waving" ? { rotate: -20 } : 
            { rotate: -10, y: [0, -2, 0] }
          }
          style={{ originX: "30px", originY: "45px" }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect 
          x="65" y="45" width="10" height="40" rx="5" fill={color} 
          animate={
            pose === "fighting" ? { rotate: 60, x: 5 } : 
            pose === "flying" ? { rotate: -80, x: 10, y: -10 } : 
            pose === "waving" ? { rotate: [0, -140, -120, -140], y: [-10, -15, -10] } : 
            { rotate: 10, y: [0, -2, 0] }
          }
          style={{ originX: "70px", originY: "45px" }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.rect 
          x="38" y="95" width="10" height="45" rx="5" fill={color} 
          animate={
            pose === "flying" ? { rotate: 15, y: -5 } : 
            pose === "fighting" ? { x: -5, rotate: -10 } : 
            { y: [0, 2, 0] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect 
          x="52" y="95" width="10" height="45" rx="5" fill={color} 
          animate={
            pose === "flying" ? { rotate: -15, y: -5 } : 
            pose === "fighting" ? { x: 5, rotate: 10 } : 
            { y: [0, 2, 0] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <g>
            <motion.circle 
              cx="45" cy="25" r="2" fill="black" 
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }} 
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            />
            <motion.circle 
              cx="55" cy="25" r="2" fill="black" 
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }} 
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            />
        </g>
        <motion.path 
          d={pose === "thinking" ? "M 45 35 Q 50 35 55 35" : "M 45 32 Q 50 37 55 32"} 
          stroke="black" 
          fill="transparent" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          animate={{ scaleX: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
    </motion.svg>
  );
};

export const KnightOutfit = ({ color = "#C0C0C0" }: { color?: string }) => (
    <motion.svg 
      initial={{ opacity: 0, scale: 0.8 }} 
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: [0, -1, 0]
      }} 
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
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
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: [0, -1, 0]
      }} 
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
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
          animate={{ 
            skewX: [-3, 3, -3],
            scaleX: [1, 1.05, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
    </motion.svg>
);

export const Crown1 = () => (
    <motion.svg 
      initial={{ y: -50, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M 30 15 L 35 5 L 42 15 L 50 5 L 58 15 L 65 5 L 70 15 L 70 25 L 30 25 Z" fill="#FFD700" stroke="#B8860B" strokeWidth="1" />
          <circle cx="50" cy="5" r="2" fill="#ef4444" />
          <circle cx="35" cy="5" r="1.5" fill="#3b82f6" />
          <circle cx="65" cy="5" r="1.5" fill="#3b82f6" />
        </motion.g>
    </motion.svg>
);

export const Bag1 = () => (
    <motion.svg 
      initial={{ scale: 0.5, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <motion.g
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M 65 50 L 85 75 L 85 95 L 65 95 Z" fill="#92400e" stroke="#451a03" strokeWidth="1" />
          <rect x="70" y="70" width="10" height="15" rx="1" fill="#451a03" opacity="0.4" />
          <path d="M 65 50 Q 50 45 35 45" stroke="#451a03" fill="none" strokeWidth="2" />
        </motion.g>
    </motion.svg>
);

export const Cap1 = () => (
    <motion.svg 
      initial={{ y: -20, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }} 
      viewBox="0 0 100 150" 
      className="absolute inset-0 w-full h-full"
    >
        <motion.g
          animate={{ y: [0, -1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M 32 15 Q 50 -5 68 15 L 75 25 Q 50 20 25 25 Z" fill="#3b82f6" />
          <path d="M 68 15 Q 85 15 90 25 L 68 25 Z" fill="#2563eb" />
        </motion.g>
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
