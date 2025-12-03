import { useState, useEffect } from "react";
import { Header } from "../components/Header";  
import React from "react";


const Index = () => {
  const [isGenericQuizOpen, setIsGenericQuizOpen] = useState(false);
  const [initialSport, setInitialSport] = useState<string | undefined>(undefined);

  // Prevent background scroll when quiz is open
  useEffect(() => {
    if (isGenericQuizOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isGenericQuizOpen]);

  // Handler to open quiz and set sport
  const handleStartQuiz = (sport?: string) => {
    setInitialSport(sport);
    setIsGenericQuizOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Header
        onChooseHero={() =>
          document
            .getElementById("hero-section")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        onChooseGame={() =>
          document
            .getElementById("sports-section")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        onHowItWorks={() =>
          document
            .getElementById("how-it-works")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        onMeetExpert={() =>
          document
            .getElementById("experts-section")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      />
    </div>
  );
};

export default Index;
