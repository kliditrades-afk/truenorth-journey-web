import { Loader2, TrendingUp } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "elegant" | "minimal";
  text?: string;
}

export const LoadingSpinner = ({ 
  size = "md", 
  variant = "default",
  text = "Loading..."
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8", 
    lg: "h-12 w-12"
  };

  const containerClasses = {
    sm: "py-8",
    md: "py-16",
    lg: "py-24"
  };

  if (variant === "elegant") {
    return (
      <div className={`${containerClasses[size]} bg-gradient-mesh bg-background/95 backdrop-blur-md flex flex-col justify-center items-center relative overflow-hidden`}>
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary/30 rounded-full animate-particle-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${6 + i}s`
              }}
            />
          ))}
        </div>

        {/* Main spinner */}
        <div className="relative z-10 glass-morphism rounded-2xl p-8 text-center">
          <div className="relative mb-4">
            <div className={`${sizeClasses[size]} mx-auto relative`}>
              <TrendingUp className={`${sizeClasses[size]} text-primary animate-glow-pulse`} />
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
            </div>
          </div>
          {text && (
            <p className="text-sm text-muted-foreground font-medium animate-pulse">
              {text}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div className={`${containerClasses[size]} flex justify-center items-center`}>
        <Loader2 className={`${sizeClasses[size]} animate-spin text-primary`} />
      </div>
    );
  }

  return (
    <div className={`${containerClasses[size]} bg-muted/30 flex flex-col justify-center items-center relative`}>
      <div className="relative mb-4">
        <div className={`${sizeClasses[size]} relative`}>
          <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>
          <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        </div>
      </div>
      {text && (
        <p className="text-sm text-muted-foreground animate-pulse">{text}</p>
      )}
    </div>
  );
};