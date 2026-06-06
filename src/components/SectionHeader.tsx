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
    <div ref={animation.elementRef} className={`mb-12 sm:mb-16 ${className}`}>
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-primary mr-1.5" aria-hidden="true">//</span>{badge}
      </span>
      <h2 className="text-foreground mt-2 mb-4">
        {title}{" "}
        {highlight && <span className="metallic-accent">{highlight}</span>}
      </h2>
      <div className="w-16 h-[0.5px] bg-primary mb-4" />
      {description && (
        <p className="text-sm text-muted-foreground max-w-2xl">{description}</p>
      )}
    </div>
  );
};
