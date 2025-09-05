import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal";
  text?: string;
  className?: string;
}

export const LoadingSpinner = ({ 
  size = "md", 
  variant = "default",
  text = "Loading...",
  className
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8", 
    lg: "h-12 w-12"
  };

  const containerClasses = {
    sm: "py-6",
    md: "py-12",
    lg: "py-16"
  };

  if (variant === "minimal") {
    return (
      <div className={cn("flex justify-center items-center", containerClasses[size], className)}>
        <Loader2 className={cn("animate-spin text-primary", sizeClasses[size])} />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col justify-center items-center", containerClasses[size], className)}>
      <div className="relative mb-4">
        <div className={cn("relative", sizeClasses[size])}>
          <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>
          <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin will-change-transform"></div>
        </div>
      </div>
      {text && (
        <p className="text-sm text-muted-foreground animate-fade-in">{text}</p>
      )}
    </div>
  );
};