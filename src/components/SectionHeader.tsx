import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface SectionHeaderProps {
  badge: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
}

export const SectionHeader = ({ badge, title, highlight, description, className = "" }: SectionHeaderProps) => {
  const animation = useScrollAnimation({ delay: 0 });

  return (
    <div
      ref={animation.elementRef}
      className={`text-center mb-12 sm:mb-16 scroll-fade-up ${animation.isVisible ? "visible" : ""} ${className}`}
    >
      <Badge variant="secondary" className="mb-4 text-sm sm:text-base bg-primary/10 border border-primary/20">
        {badge}
      </Badge>
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
        {title}{" "}
        {highlight && <span className="metallic-accent">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">{description}</p>
      )}
    </div>
  );
};
