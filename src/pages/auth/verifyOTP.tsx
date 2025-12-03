import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, ArrowRight, Clock, RotateCcw, AlertCircle } from "lucide-react";
import React from "react";
import { toast } from "sonner";

interface VerifyOtpProps {
  email: string;
  onSuccess: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  onBack: () => void;
  isLoading?: boolean;
}

export const VerifyOtp: React.FC<VerifyOtpProps> = ({
  email,
  onSuccess,
  onResend,
  onBack,
  isLoading = false
}) => {
  const [otp, setOtp] = useState(["", "", "", "",]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !canResend) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
  }, [timeLeft, canResend]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    if (!/^\d*$/.test(value)) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      // Focus previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text");
    const digits = paste.replace(/\D/g, "").slice(0, 6).split("");

    if (digits.length > 0) {
      const newOtp = [...otp];
      digits.forEach((digit, index) => {
        if (index < 6) newOtp[index] = digit;
      });
      setOtp(newOtp);
      setError("");

      // Focus the next empty field or the last field
      const nextIndex = Math.min(digits.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 4) {
      setError("Please enter all 4 digits");
      return;
    }

    setError("");

    try {
      await onSuccess(otpString);
    } catch (error) {
      // Error is already handled in the parent component
      // Just reset the OTP fields on error
      setOtp(["", "", "", ""]);
      inputRefs.current[0]?.focus();
      throw error; // Re-throw to let the parent component handle it
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setIsResending(true);

    try {
      await onResend();

      // Reset timer
      setTimeLeft(60);
      setCanResend(false);
      setOtp(["", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error) {
      // Error is already handled in the parent component
      console.error("Error in resend OTP:", error);
    } finally {
      setIsResending(false);
    }
  };

  const otpComplete = otp.every(digit => digit !== "");

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 text-center py-6 border-b border-border/10">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-3">
          <ShieldCheck className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Verify Your Email</h2>
        <p className="text-sm text-muted-foreground">Enter the 4-digit code we sent to your email</p>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Email Info */}
          {/* <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-800 mb-1">Code sent successfully!</p>
                <p className="text-blue-700">Check your inbox and spam folder for the verification code.</p>
              </div>
            </div>
          </div> */}

          {/* OTP Input Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground block text-center">
                Verification Code
              </Label>

              {/* OTP Input Fields */}
              <div className="flex justify-center space-x-2">
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    className={`w-12 h-14 text-center text-lg font-semibold border-2 transition-all duration-200 ${digit
                      ? "border-primary bg-primary/5"
                      : error
                        ? "border-red-500"
                        : "border-border hover:border-primary/50"
                      } focus:border-primary focus:ring-1 focus:ring-primary/20`}
                    autoComplete="one-time-code"
                  />
                ))}
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center justify-center space-x-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            {/* Timer and Resend */}
            <div className="text-center space-y-3">
              {!canResend ? (
                <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Code expires in {formatTime(timeLeft)}</span>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">
                  <span className="text-red-600">Code expired!</span> Request a new one below.
                </div>
              )}

              <Button
                type="button"
                variant="ghost"
                onClick={handleResend}
                disabled={!canResend || isResending}
                className="text-primary hover:text-primary/80 h-auto p-2 text-sm font-medium"
              >
                {isResending ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <RotateCcw className="w-4 h-4" />
                    <span>Resend Code</span>
                  </div>
                )}
              </Button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!otpComplete || isLoading}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>Verify Code</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </form>

          {/* Help Section */}
          {/* <div className="bg-accent/10 rounded-lg p-4 border border-border/20">
            <h3 className="font-semibold text-foreground mb-2">Trouble receiving the code?</h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>• Check your spam/junk folder</p>
              <p>• Make sure your email address is correct</p>
              <p>• Wait a few minutes for the email to arrive</p>
              <p>• Use the resend option if the code has expired</p>
            </div>
          </div> */}
        </div>
      </div>

    </div>
  );
};

export default VerifyOtp;
