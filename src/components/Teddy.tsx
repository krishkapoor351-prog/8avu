import { useState } from "react";

interface TeddyProps {
  variant?: "default" | "holding-chocolate" | "handing-chocolate" | "holding-box" | "celebrating";
  isWinking?: boolean;
  isClapping?: boolean;
  className?: string;
  onClick?: () => void;
  onHover?: () => void;
}

const Teddy = ({ 
  variant = "default", 
  isWinking = false,
  isClapping = false,
  className = "",
  onClick,
  onHover
}: TeddyProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover?.();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div 
      className={`relative cursor-pointer select-none transition-transform duration-300 ${isClapping ? 'animate-clap' : ''} ${className}`}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <svg 
        viewBox="0 0 200 220" 
        className={`w-full h-full ${isHovered ? 'scale-105' : ''} transition-transform duration-300`}
      >
        {/* Ears */}
        <ellipse cx="45" cy="45" rx="30" ry="28" fill="hsl(25 50% 45%)" />
        <ellipse cx="45" cy="45" rx="18" ry="16" fill="hsl(30 55% 55%)" />
        <ellipse cx="155" cy="45" rx="30" ry="28" fill="hsl(25 50% 45%)" />
        <ellipse cx="155" cy="45" rx="18" ry="16" fill="hsl(30 55% 55%)" />
        
        {/* Head */}
        <ellipse cx="100" cy="85" rx="65" ry="60" fill="hsl(25 50% 45%)" />
        
        {/* Muzzle */}
        <ellipse cx="100" cy="105" rx="35" ry="28" fill="hsl(35 60% 75%)" />
        
        {/* Eyes */}
        <g className={isWinking ? 'animate-wink' : ''}>
          <ellipse cx="75" cy="75" rx="10" ry={isWinking ? 2 : 12} fill="hsl(15 45% 15%)" />
          <ellipse cx="75" cy="72" rx="4" ry="4" fill="white" opacity="0.8" />
        </g>
        <ellipse cx="125" cy="75" rx="10" ry="12" fill="hsl(15 45% 15%)" />
        <ellipse cx="125" cy="72" rx="4" ry="4" fill="white" opacity="0.8" />
        
        {/* Nose */}
        <ellipse cx="100" cy="95" rx="10" ry="8" fill="hsl(15 45% 20%)" />
        <ellipse cx="98" cy="93" rx="3" ry="2" fill="white" opacity="0.4" />
        
        {/* Mouth - Smile */}
        <path 
          d="M 85 110 Q 100 125 115 110" 
          stroke="hsl(15 45% 20%)" 
          strokeWidth="3" 
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Blush */}
        <ellipse cx="60" cy="95" rx="12" ry="8" fill="hsl(350 60% 75%)" opacity="0.6" />
        <ellipse cx="140" cy="95" rx="12" ry="8" fill="hsl(350 60% 75%)" opacity="0.6" />
        
        {/* Body */}
        <ellipse cx="100" cy="175" rx="55" ry="45" fill="hsl(25 50% 45%)" />
        <ellipse cx="100" cy="165" rx="35" ry="25" fill="hsl(35 60% 75%)" />
        
        {/* Arms */}
        {variant === "default" && (
          <>
            <ellipse cx="35" cy="160" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(-20 35 160)" />
            <ellipse cx="165" cy="160" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(20 165 160)" />
          </>
        )}
        
        {variant === "holding-chocolate" && (
          <>
            <ellipse cx="45" cy="145" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(-40 45 145)" />
            <ellipse cx="155" cy="145" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(40 155 145)" />
            {/* Chocolate bar */}
            <g transform="translate(60, 130)">
              <rect x="0" y="0" width="80" height="35" rx="4" fill="hsl(20 60% 25%)" />
              <rect x="5" y="5" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="30" y="5" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="55" y="5" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="5" y="20" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="30" y="20" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="55" y="20" width="22" height="12" rx="2" fill="hsl(20 50% 20%)" />
              {/* Bow */}
              <circle cx="40" cy="-5" r="8" fill="hsl(350 70% 60%)" />
              <circle cx="32" cy="-8" r="6" fill="hsl(350 70% 65%)" />
              <circle cx="48" cy="-8" r="6" fill="hsl(350 70% 65%)" />
            </g>
          </>
        )}
        
        {variant === "handing-chocolate" && (
          <>
            <ellipse cx="35" cy="150" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(-30 35 150)" />
            <ellipse cx="170" cy="130" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(60 170 130)" />
            {/* Chocolate bar being handed */}
            <g transform="translate(150, 100) rotate(15)">
              <rect x="0" y="0" width="60" height="28" rx="4" fill="hsl(20 60% 25%)" />
              <rect x="4" y="4" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="22" y="4" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="40" y="4" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="4" y="16" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="22" y="16" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="40" y="16" width="16" height="10" rx="2" fill="hsl(20 50% 20%)" />
            </g>
          </>
        )}
        
        {variant === "holding-box" && (
          <>
            <ellipse cx="45" cy="145" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(-30 45 145)" />
            <ellipse cx="155" cy="145" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(30 155 145)" />
            {/* Chocolate box */}
            <g transform="translate(55, 125)">
              <rect x="0" y="0" width="90" height="50" rx="6" fill="hsl(350 50% 35%)" />
              <rect x="5" y="5" width="80" height="40" rx="4" fill="hsl(350 55% 45%)" />
              <rect x="40" y="0" width="10" height="50" fill="hsl(40 60% 65%)" />
              <circle cx="45" cy="0" r="12" fill="hsl(40 60% 65%)" />
            </g>
          </>
        )}
        
        {variant === "celebrating" && (
          <>
            <ellipse cx="25" cy="130" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(-60 25 130)" />
            <ellipse cx="175" cy="130" rx="22" ry="18" fill="hsl(25 50% 45%)" transform="rotate(60 175 130)" />
            {/* Giant chocolate bar */}
            <g transform="translate(130, 60) rotate(20)">
              <rect x="0" y="0" width="70" height="30" rx="4" fill="hsl(20 60% 25%)" />
              <rect x="4" y="4" width="18" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="26" y="4" width="18" height="10" rx="2" fill="hsl(20 50% 20%)" />
              <rect x="48" y="4" width="18" height="10" rx="2" fill="hsl(20 50% 20%)" />
            </g>
            {/* Tiny rose */}
            <g transform="translate(15, 90)">
              <ellipse cx="10" cy="10" rx="8" ry="7" fill="hsl(350 70% 60%)" />
              <ellipse cx="8" cy="8" rx="5" ry="4" fill="hsl(350 70% 70%)" />
              <rect x="8" y="15" width="3" height="20" fill="hsl(120 40% 35%)" />
            </g>
          </>
        )}
        
        {/* Feet */}
        <ellipse cx="65" cy="210" rx="20" ry="12" fill="hsl(25 50% 45%)" />
        <ellipse cx="135" cy="210" rx="20" ry="12" fill="hsl(25 50% 45%)" />
      </svg>
    </div>
  );
};

export default Teddy;
