import { Button } from "../components/ui/button";
import { ArrowRight } from "lucide-react";

export const Footer = ({ onStartQuiz }: { onStartQuiz: (sport?: string) => void }) => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Perfect Racquet?
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg max-w-2xl mx-auto">
            Join thousands of players who've improved their game with AI-powered
            recommendations.
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="font-semibold group"
            onClick={() => onStartQuiz()}
          >
            Start Your Quiz Now
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Footer Links */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="grid md:grid-cols-4 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-bold text-lg mb-4 text-secondary">
                Find My Racquet
              </h3>
              <p className="text-primary-foreground/70 text-sm">
                AI-powered racquet matching for tennis, pickleball, and padel
                players worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Sports</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li
                  className="cursor-pointer rounded px-2 py-1 transition-colors hover:bg-primary-foreground/10 hover:text-secondary"
                  onClick={() => onStartQuiz("tennis")}
                >
                  Tennis Racquets
                </li>
                <li
                  className="cursor-pointer rounded px-2 py-1 transition-colors hover:bg-primary-foreground/10 hover:text-secondary"
                  onClick={() => onStartQuiz("pickleball")}
                >
                  Pickleball Paddles
                </li>
                <li
                  className="cursor-pointer rounded px-2 py-1 transition-colors hover:bg-primary-foreground/10 hover:text-secondary"
                  onClick={() => onStartQuiz("padel")}
                >
                  Padel Racquets
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Features</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>AI Quiz</li>
                <li>Expert Tips</li>
                {/* <li>Live Product Data</li> */}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
            <p>
              &copy; 2025 Find My Racquet. All rights reserved. Built with AI
              for athletes.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
