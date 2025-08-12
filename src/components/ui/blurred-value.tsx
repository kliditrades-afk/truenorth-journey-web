import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlurredValueProps {
  value: string;
  className?: string;
  showIcon?: boolean;
  persistReveal?: boolean;
}

export const BlurredValue = ({ 
  value, 
  className, 
  showIcon = true, 
  persistReveal = false 
}: BlurredValueProps) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPersistentRevealed, setIsPersistentRevealed] = useState(false);

  const shouldShow = persistReveal ? isPersistentRevealed : isRevealed;

  const handleClick = () => {
    if (persistReveal) {
      setIsPersistentRevealed(!isPersistentRevealed);
    }
  };

  return (
    <div className="relative inline-flex items-center group">
      <span
        className={cn(
          "transition-all duration-300 cursor-pointer select-none",
          shouldShow ? "filter-none" : "filter blur-sm",
          className
        )}
        onMouseEnter={() => !persistReveal && setIsRevealed(true)}
        onMouseLeave={() => !persistReveal && setIsRevealed(false)}
        onClick={handleClick}
      >
        {shouldShow ? value : "••••••"}
      </span>
      
      {showIcon && (
        <div 
          className={cn(
            "ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer",
            shouldShow && "opacity-50"
          )}
          onClick={handleClick}
        >
          {shouldShow ? (
            <EyeOff className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
          ) : (
            <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
          )}
        </div>
      )}
    </div>
  );
};