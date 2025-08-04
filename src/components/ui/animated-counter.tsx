import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  value: string | number;
  duration?: number;
  className?: string;
}

export const AnimatedCounter = ({ value, duration = 1500, className = "" }: AnimatedCounterProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (hasAnimated) return;
    // Extract numeric value if it's a string with units
    const numericValue = typeof value === 'string' 
      ? parseFloat(value.replace(/[^\d.]/g, '')) 
      : value;

    if (isNaN(numericValue)) {
      return;
    }

    let startTime: number;
    let animationId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      
      setDisplayValue(numericValue * easeOutCubic);
      
      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    // Use Intersection Observer to only animate when visible
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          setTimeout(() => {
            animationId = requestAnimationFrame(animate);
          }, 100);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, [value, duration, hasAnimated]);

  const formatValue = () => {
    if (typeof value === 'string') {
      // Handle different formats
      if (value.includes(':')) {
        // For ratios like "3.1:1"
        const ratio = displayValue.toFixed(1);
        return `${ratio}:1`;
      } else if (value.includes('%')) {
        // For percentages
        return `${Math.round(displayValue)}%`;
      } else if (value.includes('YRS')) {
        // For years
        return `${displayValue.toFixed(1)} YRS`;
      } else if (value.includes('+')) {
        // For values with +
        return `${displayValue.toFixed(1)}+`;
      } else {
        // Default string with number
        return value.replace(/[\d.]+/, displayValue.toFixed(1));
      }
    }
    return Math.round(displayValue);
  };

  return (
    <span ref={elementRef} className={className}>
      {formatValue()}
    </span>
  );
};