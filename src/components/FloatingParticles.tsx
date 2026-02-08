import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  type: "heart" | "cocoa" | "sprinkle" | "sparkle";
  color?: string;
}

interface FloatingParticlesProps {
  type: "hearts" | "cocoa" | "sprinkles" | "sparkles" | "mixed";
  count?: number;
  className?: string;
}

const FloatingParticles = ({ type, count = 15, className = "" }: FloatingParticlesProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const types: Particle["type"][] = 
      type === "mixed" 
        ? ["heart", "cocoa", "sprinkle", "sparkle"]
        : type === "hearts" 
          ? ["heart"]
          : type === "cocoa"
            ? ["cocoa"]
            : type === "sprinkles"
              ? ["sprinkle"]
              : ["sparkle"];
    
    const colors = [
      "hsl(350 70% 60%)",
      "hsl(350 60% 70%)",
      "hsl(35 60% 65%)",
      "hsl(25 50% 35%)",
      "hsl(20 60% 45%)",
    ];

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 8 + Math.random() * 16,
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    
    setParticles(newParticles);
  }, [type, count]);

  const renderParticle = (particle: Particle) => {
    switch (particle.type) {
      case "heart":
        return (
          <svg viewBox="0 0 24 24" fill={particle.color} className="w-full h-full">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        );
      case "cocoa":
        return (
          <div 
            className="w-full h-full rounded-full opacity-60"
            style={{ backgroundColor: "hsl(20 40% 30%)" }}
          />
        );
      case "sprinkle":
        return (
          <div 
            className="w-full h-1/3 rounded-full"
            style={{ backgroundColor: particle.color }}
          />
        );
      case "sparkle":
        return (
          <svg viewBox="0 0 24 24" fill={particle.color} className="w-full h-full sparkle">
            <path d="M12 2L13.09 8.26L19 9L13.09 9.74L12 16L10.91 9.74L5 9L10.91 8.26L12 2Z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-cocoa-drift"
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        >
          {renderParticle(particle)}
        </div>
      ))}
    </div>
  );
};

export default FloatingParticles;
