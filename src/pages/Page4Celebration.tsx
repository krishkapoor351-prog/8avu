import { useState, useEffect } from "react";
import Teddy from "@/components/Teddy";
import FloatingParticles from "@/components/FloatingParticles";
import HeartBurst from "@/components/HeartBurst";
import QuotePopup from "@/components/QuotePopup";

interface Page4Props {
  onFinish: () => void;
}

const floatingQuotes = [
  "Sweet moments are best with you 💕",
  "You're a little magic in my day ✨",
  "Happiness is… chocolate & you 😏",
];

const Page4Celebration = ({ onFinish }: Page4Props) => {
  const [heartBurst, setHeartBurst] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteKey, setQuoteKey] = useState(0);
  const [chocolateSpinning, setChocolateSpinning] = useState(false);

  // Random quote popups
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteKey(prev => prev + 1);
      setShowQuote(true);
      setTimeout(() => setShowQuote(false), 100);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const handleTeddyTap = () => {
    setChocolateSpinning(true);
    setHeartBurst(true);
    setTimeout(() => {
      setChocolateSpinning(false);
      setHeartBurst(false);
    }, 1000);
  };

  const handleBackgroundTap = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 100);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden cursor-pointer"
      style={{ background: "var(--gradient-blush)" }}
      onClick={handleBackgroundTap}
    >
      {/* Floating hearts and cocoa */}
      <FloatingParticles type="mixed" count={25} />
      
      {/* Heart burst effect */}
      <HeartBurst trigger={heartBurst} count={12} />
      
      {/* Quote popup */}
      <QuotePopup quotes={floatingQuotes} show={showQuote} key={quoteKey} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto animate-slide-up">
        {/* Teddy mascot */}
        <div 
          className={`w-44 h-52 md:w-56 md:h-64 mb-6 ${chocolateSpinning ? '' : 'bounce-soft'}`}
          onClick={(e) => {
            e.stopPropagation();
            handleTeddyTap();
          }}
        >
          <Teddy 
            variant="celebrating"
            className={chocolateSpinning ? 'animate-pulse' : ''}
          />
          {chocolateSpinning && (
            <div className="absolute top-0 right-0 animate-spin">
              <span className="text-4xl">🍫</span>
            </div>
          )}
        </div>
        
        {/* Main text */}
        <div className="space-y-4 mb-8">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-cream leading-tight drop-shadow-lg">
            Chocolate's sweet…
          </h2>
          <p className="font-display text-xl md:text-2xl text-cream/95 drop-shadow">
            but you're sweeter 😏
          </p>
          <p className="font-body text-base md:text-lg text-cream/90 mt-4">
            Hope this little treat makes your day<br />a bit more delicious 💖
          </p>
        </div>
        
        {/* Decorative hearts */}
        <div className="flex gap-4 mb-8">
          {['💕', '🍫', '✨', '🍫', '💕'].map((emoji, i) => (
            <span 
              key={i} 
              className="text-2xl md:text-3xl float-gentle"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
        
        {/* Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onFinish();
          }}
          className="btn-cream group shadow-glow-gold"
        >
          <span className="relative z-10 flex items-center gap-2">
            Enjoy Your Sweet Day 
            <span className="text-xl">🍫💖</span>
          </span>
        </button>
      </div>
      
      {/* Decorative glows */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-blush/40 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-gold/30 blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-20 h-20 rounded-full bg-cream/20 blur-2xl" />
    </div>
  );
};

export default Page4Celebration;
