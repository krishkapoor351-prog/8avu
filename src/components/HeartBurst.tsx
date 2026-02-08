import { useEffect, useState } from "react";

interface Heart {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

interface HeartBurstProps {
  trigger: boolean;
  originX?: number;
  originY?: number;
  count?: number;
}

const HeartBurst = ({ trigger, originX = 50, originY = 50, count = 8 }: HeartBurstProps) => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    if (trigger) {
      const newHearts = Array.from({ length: count }, (_, i) => ({
        id: Date.now() + i,
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 20,
        size: 12 + Math.random() * 16,
        delay: Math.random() * 0.3,
      }));
      
      setHearts(newHearts);
      
      const timer = setTimeout(() => {
        setHearts([]);
      }, 2500);
      
      return () => clearTimeout(timer);
    }
  }, [trigger, originX, originY, count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-heart-float"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            width: heart.size,
            height: heart.size,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="hsl(350 70% 60%)" className="w-full h-full">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default HeartBurst;
