import { useState } from "react";
import Teddy from "@/components/Teddy";
import ChocolateBox from "@/components/ChocolateBox";
import FloatingParticles from "@/components/FloatingParticles";
import HeartBurst from "@/components/HeartBurst";

interface Page3Props {
  onNext: () => void;
}

const Page3Interaction = ({ onNext }: Page3Props) => {
  const [revealedChocolates, setRevealedChocolates] = useState<number[]>([]);
  const [heartBurst, setHeartBurst] = useState(false);
  const [burstPosition, setBurstPosition] = useState({ x: 50, y: 50 });

  const handleChocolateClick = (index: number) => {
    if (!revealedChocolates.includes(index)) {
      setRevealedChocolates(prev => [...prev, index]);
      setBurstPosition({ x: 30 + index * 25, y: 55 });
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 100);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: "var(--gradient-cream)" }}
    >
      {/* Falling chocolate chips */}
      <FloatingParticles type="sprinkles" count={18} />
      
      {/* Heart burst effect */}
      <HeartBurst trigger={heartBurst} originX={burstPosition.x} originY={burstPosition.y} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto animate-slide-up">
        {/* Teddy mascot */}
        <div className="w-32 h-40 md:w-40 md:h-48 mb-4 float-gentle">
          <Teddy variant="holding-box" />
        </div>
        
        {/* Main text */}
        <div className="space-y-3 mb-8">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-chocolate-dark leading-tight">
            Pick a chocolate
          </h2>
          <p className="font-display text-lg md:text-xl text-chocolate-medium">
            to see a little secret… 😏
          </p>
        </div>
        
        {/* Chocolate box */}
        <div className="w-64 md:w-80 mb-12">
          <ChocolateBox 
            onChocolateClick={handleChocolateClick}
            revealedChocolates={revealedChocolates}
          />
        </div>
        
        {/* Progress indicator */}
        <div className="flex gap-2 mb-6">
          {[0, 1, 2].map((i) => (
            <div 
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                revealedChocolates.includes(i) 
                  ? 'bg-chocolate-medium scale-110' 
                  : 'bg-chocolate-light/30'
              }`}
            />
          ))}
        </div>
        
        {/* Button */}
        <button 
          onClick={onNext}
          className="btn-chocolate group"
        >
          <span className="relative z-10 flex items-center gap-2">
            One more bite 
            <span className="text-xl group-hover:animate-bounce">🍫</span>
          </span>
        </button>
      </div>
      
      {/* Decorative blur circles */}
      <div className="absolute top-1/4 left-5 w-20 h-20 rounded-full bg-blush/20 blur-2xl" />
      <div className="absolute bottom-1/4 right-5 w-24 h-24 rounded-full bg-gold-light/30 blur-2xl" />
    </div>
  );
};

export default Page3Interaction;
