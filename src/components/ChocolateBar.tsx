import { useState } from "react";

interface ChocolateBarProps {
  isOpen?: boolean;
  onTap?: () => void;
  className?: string;
  showSparkles?: boolean;
}

const ChocolateBar = ({ isOpen = false, onTap, className = "", showSparkles = false }: ChocolateBarProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleHover = () => {
    setIsHovered(true);
    if (showSparkles) {
      const newSparkles = Array.from({ length: 5 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setSparkles(newSparkles);
      setTimeout(() => setSparkles([]), 1000);
    }
  };

  return (
    <div 
      className={`relative cursor-pointer transition-transform duration-300 ${isHovered ? 'scale-105' : ''} ${className}`}
      onClick={onTap}
      onMouseEnter={handleHover}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute sparkle pointer-events-none"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="hsl(40 70% 65%)" className="w-4 h-4">
            <path d="M12 2L13.09 8.26L19 9L13.09 9.74L12 16L10.91 9.74L5 9L10.91 8.26L12 2Z"/>
          </svg>
        </div>
      ))}

      <svg viewBox="0 0 200 100" className={`w-full h-full ${isOpen ? 'melt' : ''}`}>
        {/* Wrapper */}
        <rect x="5" y="10" width="190" height="80" rx="8" fill="hsl(40 60% 65%)" />
        <rect x="5" y="10" width="190" height="20" rx="8" fill="hsl(40 50% 55%)" />
        
        {/* Chocolate bar */}
        <g transform="translate(15, 25)">
          <rect x="0" y="0" width="170" height="60" rx="6" fill="hsl(20 60% 25%)" />
          
          {/* Chocolate segments */}
          {[0, 1, 2, 3].map((row) => (
            [0, 1, 2, 3, 4].map((col) => (
              <rect 
                key={`${row}-${col}`}
                x={5 + col * 33} 
                y={5 + row * 14} 
                width="28" 
                height="11" 
                rx="2" 
                fill="hsl(20 50% 20%)" 
              />
            ))
          ))}
          
          {/* Shine effect */}
          <rect x="5" y="5" width="60" height="6" rx="2" fill="hsl(20 40% 35%)" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
};

export default ChocolateBar;
