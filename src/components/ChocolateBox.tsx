import { useState } from "react";

interface ChocolateBoxProps {
  onChocolateClick?: (index: number) => void;
  revealedChocolates?: number[];
  className?: string;
}

const secrets = [
  "You deserve extra sweetness today 💖",
  "You're my favorite treat 😏",
  "Some things are too good to share… like this chocolate & you 🍫",
];

const ChocolateBox = ({ onChocolateClick, revealedChocolates = [], className = "" }: ChocolateBoxProps) => {
  const [hoveredChocolate, setHoveredChocolate] = useState<number | null>(null);

  const chocolatePositions = [
    { x: 25, y: 30 },
    { x: 85, y: 30 },
    { x: 145, y: 30 },
  ];

  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 100" className="w-full h-full">
        {/* Box base */}
        <rect x="10" y="20" width="180" height="70" rx="8" fill="hsl(350 50% 35%)" />
        <rect x="15" y="25" width="170" height="60" rx="6" fill="hsl(350 55% 45%)" />
        
        {/* Inner cushion */}
        <rect x="20" y="30" width="160" height="50" rx="4" fill="hsl(35 40% 80%)" />
        
        {/* Chocolates */}
        {chocolatePositions.map((pos, index) => (
          <g 
            key={index}
            className={`cursor-pointer transition-transform duration-300 ${hoveredChocolate === index ? 'scale-110' : ''}`}
            style={{ transformOrigin: `${pos.x + 20}px ${pos.y + 15}px` }}
            onClick={() => onChocolateClick?.(index)}
            onMouseEnter={() => setHoveredChocolate(index)}
            onMouseLeave={() => setHoveredChocolate(null)}
          >
            {!revealedChocolates.includes(index) ? (
              <>
                {/* Chocolate truffle */}
                <ellipse cx={pos.x + 20} cy={pos.y + 18} rx="22" ry="16" fill="hsl(20 60% 25%)" />
                <ellipse cx={pos.x + 20} cy={pos.y + 14} rx="18" ry="12" fill="hsl(20 50% 30%)" />
                <ellipse cx={pos.x + 15} cy={pos.y + 10} rx="6" ry="4" fill="hsl(20 40% 40%)" opacity="0.6" />
                
                {/* Decorative swirl */}
                <path 
                  d={`M ${pos.x + 12} ${pos.y + 15} Q ${pos.x + 20} ${pos.y + 8} ${pos.x + 28} ${pos.y + 15}`}
                  stroke="hsl(35 60% 55%)"
                  strokeWidth="2"
                  fill="none"
                />
              </>
            ) : (
              /* Empty spot with sparkle */
              <>
                <ellipse cx={pos.x + 20} cy={pos.y + 18} rx="20" ry="14" fill="hsl(35 30% 70%)" opacity="0.5" />
                <text 
                  x={pos.x + 20} 
                  y={pos.y + 22} 
                  textAnchor="middle" 
                  fill="hsl(35 60% 55%)"
                  fontSize="16"
                >
                  ✨
                </text>
              </>
            )}
          </g>
        ))}
        
        {/* Ribbon */}
        <rect x="95" y="15" width="10" height="75" fill="hsl(40 60% 65%)" />
        <circle cx="100" cy="15" r="12" fill="hsl(40 60% 65%)" />
        <circle cx="92" cy="10" r="8" fill="hsl(40 65% 70%)" />
        <circle cx="108" cy="10" r="8" fill="hsl(40 65% 70%)" />
      </svg>
      
      {/* Secret message popup */}
      {revealedChocolates.length > 0 && (
        <div className="mt-6 w-full px-2 animate-pop-in">
          <div className="bg-cream rounded-2xl p-4 shadow-chocolate text-center mx-auto max-w-[280px]">
            <p className="text-chocolate-dark font-display text-sm md:text-base leading-relaxed">
              {secrets[revealedChocolates[revealedChocolates.length - 1]]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChocolateBox;
