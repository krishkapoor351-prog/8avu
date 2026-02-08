import { useState } from "react";
import Teddy from "@/components/Teddy";
import FloatingParticles from "@/components/FloatingParticles";

interface Page1Props {
  onNext: () => void;
}

const Page1Welcome = ({ onNext }: Page1Props) => {
  const [isWinking, setIsWinking] = useState(false);
  const [isJiggling, setIsJiggling] = useState(false);

  const handleTeddyHover = () => {
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 300);
  };

  const handleTeddyTap = () => {
    setIsJiggling(true);
    setTimeout(() => setIsJiggling(false), 500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: "var(--gradient-chocolate)" }}
    >
      {/* Floating cocoa hearts */}
      <FloatingParticles type="hearts" count={12} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto animate-slide-up">
        {/* Teddy mascot */}
        <div className={`w-40 h-48 md:w-52 md:h-60 mb-6 ${isJiggling ? 'wiggle' : 'float-gentle'}`}>
          <Teddy 
            variant="holding-chocolate" 
            isWinking={isWinking}
            onHover={handleTeddyHover}
            onClick={handleTeddyTap}
          />
        </div>
        
        {/* Main text */}
        <div className="space-y-4 mb-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight">
            Hey! I brought something sweet…
          </h1>
          <p className="font-display text-xl md:text-2xl text-cream/90">
            just for you 😏
          </p>
          <p className="font-body text-lg text-cream/80 mt-4">
            Care to try?
          </p>
        </div>
        
        {/* Button */}
        <button 
          onClick={onNext}
          className="btn-cream group"
        >
          <span className="relative z-10 flex items-center gap-2">
            Yes, give me chocolate 
            <span className="text-2xl group-hover:animate-bounce">🍫</span>
          </span>
        </button>
      </div>
      
      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 left-0 right-0 h-20">
        <svg viewBox="0 0 1440 100" fill="none" className="w-full h-full">
          <path 
            d="M0 100V60C240 20 480 0 720 0C960 0 1200 20 1440 60V100H0Z" 
            fill="hsl(35 100% 97%)"
            fillOpacity="0.1"
          />
        </svg>
      </div>
    </div>
  );
};

export default Page1Welcome;
