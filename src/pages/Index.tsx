import { useState } from "react";
import Page1Welcome from "./Page1Welcome";
import Page2Experience from "./Page2Experience";
import Page3Interaction from "./Page3Interaction";
import Page4Celebration from "./Page4Celebration";
import EndScreen from "./EndScreen";

const Index = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToPage = (page: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsTransitioning(false);
    }, 300);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return <Page1Welcome onNext={() => goToPage(2)} />;
      case 2:
        return <Page2Experience onNext={() => goToPage(3)} />;
      case 3:
        return <Page3Interaction onNext={() => goToPage(4)} />;
      case 4:
        return <Page4Celebration onFinish={() => goToPage(5)} />;
      case 5:
        return <EndScreen />;
      default:
        return <Page1Welcome onNext={() => goToPage(2)} />;
    }
  };

  return (
    <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {renderPage()}
    </div>
  );
};

export default Index;
