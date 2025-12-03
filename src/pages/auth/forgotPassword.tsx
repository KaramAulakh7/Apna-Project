import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Mail, KeyRound, ArrowRight, ShieldCheck, Clock, RotateCcw, AlertCircle } from "lucide-react";
import VerifyOtp from "./verifyOTP";
import { useForgotPasswordMutation, useResetPasswordMutation, useVerifyCodeMutation } from "../../state/services/auth.service";

interface ForgotPasswordProps {
  onOpenSignIn?: () => void;
  onSuccess: (email: string) => void;
}

export const ForgotPassword: React.FC<ForgotPasswordProps> = ({
  onOpenSignIn,
  onSuccess
}) => {
  const [email, setEmail] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  // API mutations
  const [forgotPassword] = useForgotPasswordMutation();
  const [verifyCode] = useVerifyCodeMutation();
  const [resetPassword] = useResetPasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setIsLoading(true);

    try {
      const response = await forgotPassword({ email, role: "user" }).unwrap();
      console.log(response);

      if (response.isSuccess) {

        setUserId(response.data.id);
        setIsEmailSent(true);
        toast.success("OTP sent to your email");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      const errorMessage = (error as { data?: { message?: string } })?.data?.message || "Failed to send OTP. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) return;

    setIsLoading(true);

    try {
      const response = await forgotPassword({ email }).unwrap();
      if (response.isSuccess) {
        toast.success("New OTP sent to your email");
      }
    } catch (error) {
      console.error("Error resending OTP:", error);
      const errorMessage = (error as { data?: { message?: string } })?.data?.message || "Failed to resend OTP. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (otpCode: string) => {
    if (!email || !otpCode) return;

    setIsLoading(true);

    try {
      const response = await verifyCode({
        email,
        activationCode: otpCode,
        type: 'reset' // or whatever type your API expects
      }).unwrap();

      if (response.isSuccess) {
        setOtp(otpCode);
        setOtpVerified(true);
        toast.success("OTP verified successfully");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      const errorMessage = (error as { data?: { message?: string } })?.data?.message || "Invalid OTP. Please try again.";
      toast.error(errorMessage);
      throw error; 
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    if (!userId || !otp) {
      toast.error("Session expired. Please try again.");
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword({
        // id: userId,
        email,
        values: {
          password: newPassword,
          // confirmPassword,
          // otp
        }
      }).unwrap();

      toast.success("Password reset successfully!");
      if (onOpenSignIn) onOpenSignIn();
    } catch (error) {
      console.error("Error resetting password:", error);
      const errorMessage = (error as { data?: { message?: string } })?.data?.message || "Failed to reset password. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (otpVerified) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <ShieldCheck className="h-6 w-6 text-green-600" />
          </div>
          <h2 className="mt-3 text-xl font-semibold text-foreground">
            Create New Password
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your new password below
          </p>
        </div>

        <form onSubmit={handleResetPassword} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter new password"
              className="h-11"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              placeholder="Confirm new password"
              className="h-11"
              required
            />
          </div>

          {error && (
            <div className="flex items-center text-sm text-red-600">
              <AlertCircle className="w-4 h-4 mr-2" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-11"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Updating...</span>
              </div>
            ) : (
              <span>Update Password</span>
            )}
          </Button>
        </form>

        <div className="text-center text-sm">
          <button
            onClick={() => setOtpVerified(false)}
            className="text-primary hover:underline font-medium"
          >
            Back to OTP verification
          </button>
        </div>
      </div>
    );
  }

  if (isEmailSent) {
    return (
      <div className="space-y-6">
        <VerifyOtp
          email={email}
          onSuccess={handleVerifyOtp}
          onResend={handleResendOtp}
          onBack={() => setIsEmailSent(false)}
        />
      </div>
    );
  }

  // Default form for entering email
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 text-center py-6 border-b border-border/10">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-3">
          <KeyRound className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Reset Password</h2>
        <p className="text-sm text-muted-foreground">Enter your email to receive a verification code</p>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="pl-10 h-11"
                required
              />
            </div>
            <p className="text-xs text-muted-foreground">
              This should be the email address you used to create your account
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-11"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Sending OTP...</span>
              </div>
            ) : (
              <span>Send OTP</span>
            )}
          </Button>
        </form>

        <div className="mt-4 text-center text-sm">
          <button
            onClick={onOpenSignIn}
            className="text-primary hover:underline font-medium"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
