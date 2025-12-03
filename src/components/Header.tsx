import React from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Sheet, SheetContent } from "../components/ui/sheet";
import { SignUp } from "../pages/auth/signup";
import { User } from "lucide-react";
import { useAppSelector, useAppDispatch } from "../state/hooks";
import { setLogout, setUser } from "../state/slices/auth.slice";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../components/ui/dropdown-menu";
import local_storage from "../state/localStorage";
import ReactCountryFlag from "react-country-flag";
import { useNavigate } from "react-router-dom";
import SignIn from "../pages/auth/login";
import ForgotPassword from "../pages/auth/forgotPassword";
import VerifyOtp from "../pages/auth/verifyOTP";
import ResetPassword from "../pages/auth/resetPassword";
import { set } from "date-fns";

interface HeaderProps {
  onChooseHero?: () => void;
  onChooseGame?: () => void;
  onHowItWorks?: () => void;
  onMeetExpert?: () => void;
  onClose?: () => void;
}

export const Header = ({
  onChooseHero,
  onChooseGame,
  onHowItWorks,
  onMeetExpert,
  onClose,
}: HeaderProps) => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState({
    code: "US",
    name: "English",
  });
  const [activeSection, setActiveSection] = useState<string>("");
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isVerifyOtpOpen, setIsVerifyOtpOpen] = useState(false);
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Define logo path - replace with actual logo image path when available
  const logo = "/vite.svg";
  // Track which section is in view for nav highlighting
  useEffect(() => {
    const sectionIds = [
      { id: "sports-section", key: "choose-game" },
      { id: "how-it-works", key: "how-it-works" },
      { id: "experts-section", key: "meet-expert" },
    ];
    const handleScroll = () => {
      let found = "";
      for (const section of sectionIds) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            found = section.key;
            break;
          }
        }
      }
      setActiveSection(found);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages = [
    { code: "US", name: "English" },
    { code: "DE", name: "Deutsch" },
    { code: "FR", name: "Français" },
    { code: "PT", name: "Português" },
    { code: "ES", name: "Español" },
  ];

  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageSelect = (language: typeof selectedLanguage) => {
    setSelectedLanguage(language);
    setIsLanguageOpen(false);
  };

  // Load user from localStorage on mount
  useEffect(() => {
    const email =
      local_storage.getItem("userEmail") || localStorage.getItem("userEmail");
    if (email) {
      setUser({ accessToken: "", user: { email: typeof email === "string" ? email : String(email) } });
    }
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={onChooseHero}
        >
          <img src={logo} alt="FindMyRacquet.com" className="h-14 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            onClick={onChooseGame}
            className={`text-foreground hover:text-primary transition-colors font-medium ${activeSection === "choose-game"
              ? "text-primary underline underline-offset-4"
              : ""
              }`}
          >
            Choose Game
          </button>
          <button
            onClick={onHowItWorks}
            className={`text-foreground hover:text-primary transition-colors font-medium ${activeSection === "how-it-works"
              ? "text-primary underline underline-offset-4"
              : ""
              }`}
          >
            How it Works
          </button>
          <button
            onClick={onMeetExpert}
            className={`text-foreground hover:text-primary transition-colors font-medium ${activeSection === "meet-expert"
              ? "text-primary underline underline-offset-4"
              : ""
              }`}
          >
            Meet Expert
          </button>
        </nav>

        {/* Right Side - Language Dropdown & Auth Buttons */}
        <div className="flex items-center space-x-4">
          {/* Language Dropdown */}
          {/* <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-2 text-sm text-foreground hover:text-primary transition-colors"
            >
              <ReactCountryFlag
                countryCode={selectedLanguage.code}
                svg
                style={{
                  width: "1.5em",
                  height: "1.5em",
                  borderRadius: "2px",
                }}
                title={selectedLanguage.name}
              />
              <span className="hidden sm:inline">{selectedLanguage.code}</span>
              <span className="hidden md:inline">{selectedLanguage.name}</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            {isLanguageOpen && (
              <div className="absolute top-full right-0 mt-1 bg-background border border-border rounded-lg shadow-lg w-48 z-50">
                <div className="py-2">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageSelect(language)}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <ReactCountryFlag
                        countryCode={language.code}
                        svg
                        style={{
                          width: "1.25em",
                          height: "1.25em",
                          borderRadius: "2px",
                        }}
                        title={language.name}
                      />
                      <span className="text-xs text-muted-foreground">
                        {language.code}
                      </span>
                      <span>{language.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div> */}

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            {!user && (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 hover:underline transition-colors"
              >
                Login
              </button>
            )}
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 focus:outline-none">
                    <User className="w-6 h-6 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      {user?.fullName || 'My Account'}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => {
                      dispatch(setLogout());
                      if (onClose) onClose();
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          {/* Signup Drawer */}
          <Sheet open={isSignupOpen} onOpenChange={setIsSignupOpen}>
            <SheetContent side="right" className="max-w-md lg:max-w-lg rounded-l-3xl overflow-y-auto w-full p-0">
              <div className="p-8">
                <SignUp
                  onSuccess={() => {
                    setIsSignupOpen(false);
                    if (onClose) onClose();
                  }}
                  onOpenSignIn={() => {
                    setIsSignupOpen(false);
                    setIsLoginOpen(true);
                  }}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Login Drawer */}
          <Sheet open={isLoginOpen} onOpenChange={setIsLoginOpen}>
            <SheetContent side="right" className="max-w-md lg:max-w-lg rounded-l-3xl overflow-y-auto w-full p-0">
              <div className="p-8">
                <SignIn
                  onSuccess={() => {
                    setIsLoginOpen(false);
                    if (onClose) onClose();
                  }}
                  onOpenSignUp={() => {
                    console.log("Opening signup modal");
                    setIsLoginOpen(false);
                    setTimeout(() => setIsSignupOpen(true), 100);
                  }}
                  onOpenForgotPassword={() => {
                    setIsLoginOpen(false);
                    setIsForgotPasswordOpen(true);
                  }}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Forgot Password Drawer */}
          <Sheet
            open={isForgotPasswordOpen}
            onOpenChange={setIsForgotPasswordOpen}
          >
            <SheetContent side="right" className="max-w-md lg:max-w-lg rounded-l-3xl overflow-y-auto w-full p-0">
              <div className="p-8">
                <ForgotPassword
                  onSuccess={(email: string) => {
                    setIsForgotPasswordOpen(false);
                    setIsVerifyOtpOpen(true);
                  }}
                  onOpenSignIn={() => {
                    setIsSignupOpen(false);
                    setIsLoginOpen(true);
                  }}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Verify OTP Drawer */}
          <Sheet open={isVerifyOtpOpen} onOpenChange={setIsVerifyOtpOpen}>
            <SheetContent side="right" className="max-w-md lg:max-w-lg rounded-l-3xl overflow-y-auto w-full p-0">
              {/* <div className="p-8">
                <VerifyOtp
                  onSuccess={async (otp: string) => {
                    // console.log("OTP verified:", otp);
                    setIsVerifyOtpOpen(false);
                    setIsResetPasswordOpen(true);
                  }}
                />
              </div> */}
            </SheetContent>
          </Sheet>

          <Sheet
            open={isResetPasswordOpen}
            onOpenChange={setIsResetPasswordOpen}
          >
            <SheetContent side="right" className="max-w-md lg:max-w-lg rounded-l-3xl overflow-y-auto w-full p-0">
              <div className="p-8">
                <ResetPassword
                  onSuccess={(password: string) => {
                    // console.log("OTP verified:", otp);
                    setIsResetPasswordOpen(false);
                    setIsLoginOpen(true);
                  }}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
