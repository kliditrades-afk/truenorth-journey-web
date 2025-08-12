import { cn } from "@/lib/utils";

interface BlurredValueProps {
  value: string;
  className?: string;
}

export const BlurredValue = ({ 
  value, 
  className
}: BlurredValueProps) => {
  return (
    <span
      className={cn(
        "filter blur-sm select-none",
        className
      )}
    >
      ••••••
    </span>
  );
};