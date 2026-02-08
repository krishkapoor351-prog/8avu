import { useEffect, useState } from "react";

interface QuotePopupProps {
  quotes: string[];
  show: boolean;
  className?: string;
}

const QuotePopup = ({ quotes, show, className = "" }: QuotePopupProps) => {
  const [currentQuote, setCurrentQuote] = useState("");
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
      setPosition({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 40,
      });
      setIsVisible(true);
      
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [show, quotes]);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed z-50 pointer-events-none animate-pop-in ${className}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="bg-cream/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-chocolate-lg max-w-xs">
        <p className="text-chocolate-dark font-display text-sm md:text-base text-center">
          {currentQuote}
        </p>
      </div>
    </div>
  );
};

export default QuotePopup;
