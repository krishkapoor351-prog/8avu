import { Link } from "react-router-dom";
import Teddy from "@/components/Teddy";

const NotFound = () => {
  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "var(--gradient-chocolate)" }}
    >
      <div className="w-32 h-40 mb-6">
        <Teddy variant="default" />
      </div>
      <h1 className="font-display text-4xl font-bold text-cream mb-4">
        Oops! 🍫
      </h1>
      <p className="font-body text-cream/80 mb-8 text-center">
        This chocolate got lost somewhere...
      </p>
      <Link to="/" className="btn-cream">
        Back to sweetness →
      </Link>
    </div>
  );
};

export default NotFound;
