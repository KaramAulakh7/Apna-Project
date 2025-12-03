import { ReactNode } from "react";

interface OnboardingLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  leftGradientColors?: string; // optional custom gradient
}

export const OnboardingLayout = ({
  title,
  subtitle,
  children,
  leftGradientColors = "from-primary/80 to-primary",
}: OnboardingLayoutProps) => {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div
        className={`hidden md:flex flex-1 bg-gradient-to-br ${leftGradientColors} text-white items-center justify-center p-8`}
      >
        <div className="max-w-md text-center space-y-6">
          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="text-lg opacity-90">{subtitle}</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-6">{children}</div>
      </div>
    </div>
  );
};
