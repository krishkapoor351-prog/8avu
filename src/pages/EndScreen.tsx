import { useEffect, useState } from "react";
import Teddy from "@/components/Teddy";
import FloatingParticles from "@/components/FloatingParticles";

const EndScreen = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: "var(--gradient-chocolate)" }}
    >
      {/* Floating particles */}
      <FloatingParticles type="mixed" count={30} />
      
      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center text-center max-w-md mx-auto transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Teddy with chocolate */}
        <div className="w-48 h-56 md:w-60 md:h-72 mb-8 float-gentle">
          <Teddy variant="holding-chocolate" />
        </div>
        
        {/* Chocolate emojis dancing */}
        <div className="flex gap-3 mb-6">
          {['🍫', '💖', '🍫', '💖', '🍫'].map((emoji, i) => (
            <span 
              key={i} 
              className="text-3xl md:text-4xl bounce-soft"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
        
        {/* Thank you message */}
        <div className="space-y-4">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight">
            Happy Chocolate Day!
          </h2>
          <p className="font-display text-xl md:text-2xl text-cream/90">
            🍫 Sweet moments await you 🍫
          </p>
          <p className="font-body text-base text-cream/70 mt-6">
            Made with love, just for you 💝
          </p>
        </div>
        
        {/* Restart hint */}
        <button 
          onClick={() => window.location.reload()}
          className="mt-8 text-cream/60 hover:text-cream transition-colors font-body text-sm underline underline-offset-4"
        >
          Start over? ↺
        </button>
      </div>
      
      {/* Large decorative glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-blush/20 blur-3xl" />
    </div>
  );
};

export default EndScreen;
