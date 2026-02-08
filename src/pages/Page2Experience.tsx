import { useState } from "react";
import Teddy from "@/components/Teddy";
import ChocolateBar from "@/components/ChocolateBar";
import FloatingParticles from "@/components/FloatingParticles";
import HeartBurst from "@/components/HeartBurst";
import QuotePopup from "@/components/QuotePopup";

interface Page2Props {
  onNext: () => void;
}

const quotes = [
  "You're the sweetest part of my day 🍫",
  "Some things are better shared… like chocolate & smiles 😏",
  "Life is sweeter because of you 💖",
  "You make ordinary moments taste extraordinary ✨",
];

const Page2Experience = ({ onNext }: Page2Props) => {
  const [isClapping, setIsClapping] = useState(false);
  const [chocolateOpened, setChocolateOpened] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteKey, setQuoteKey] = useState(0);

  const handleTeddyTap = () => {
    setIsClapping(true);
    setTimeout(() => setIsClapping(false), 400);
  };

  const handleChocolateTap = () => {
    if (!chocolateOpened) {
      setChocolateOpened(true);
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 100);
    }
  };

  const handleChocolateHover = () => {
    setQuoteKey(prev => prev + 1);
    setShowQuote(true);
    setTimeout(() => setShowQuote(false), 100);
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{ background: "var(--gradient-cream)" }}
    >
      {/* Floating sprinkles and sparkles */}
      <FloatingParticles type="mixed" count={20} />
      
      {/* Heart burst effect */}
      <HeartBurst trigger={heartBurst} originY={60} />
      
      {/* Quote popup */}
      <QuotePopup quotes={quotes} show={showQuote} key={quoteKey} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto animate-slide-up">
        {/* Teddy mascot */}
        <div className="w-36 h-44 md:w-44 md:h-52 mb-4 bounce-soft">
          <Teddy 
            variant="handing-chocolate" 
            isClapping={isClapping}
            onClick={handleTeddyTap}
          />
        </div>
        
        {/* Main text */}
        <div className="space-y-3 mb-6">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-chocolate-dark leading-tight">
            Here's your chocolate,
          </h2>
          <p className="font-display text-xl md:text-2xl text-chocolate-medium">
            hand-delivered by me 🍫
          </p>
          <p className="font-body text-base md:text-lg text-cocoa-dust mt-2">
            Take it slow… enjoy every bite 😏
          </p>
        </div>
        
        {/* Chocolate bar */}
        <div className="w-48 md:w-64 mb-8">
          <ChocolateBar 
            isOpen={chocolateOpened}
            onTap={handleChocolateTap}
            showSparkles
          />
          <p className="text-sm text-cocoa-dust mt-2 font-body">
            {chocolateOpened ? "Mmm... delicious! 😋" : "Tap to unwrap!"}
          </p>
        </div>
        
        {/* Button */}
        <button 
          onClick={onNext}
          className="btn-chocolate group"
        >
          <span className="relative z-10 flex items-center gap-2">
            Next Bite 
            <span className="text-xl group-hover:animate-bounce">🍬</span>
          </span>
        </button>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-8 h-8 rounded-full bg-blush/30 blur-xl" />
      <div className="absolute bottom-20 right-10 w-12 h-12 rounded-full bg-gold/20 blur-xl" />
    </div>
  );
};

export default Page2Experience;
