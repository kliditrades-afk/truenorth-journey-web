import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

const ROUTE_MAP: Record<string, string> = {
  "/": "~/truenorthtradr",
  "/detailed-stats": "~/truenorthtradr/detailed-stats",
  "/prop-experience": "~/truenorthtradr/prop-experience",
  "/bad-prop-rules": "~/truenorthtradr/bad-prop-rules",
  "/discounts": "~/truenorthtradr/discounts",
  "/trading-platforms": "~/truenorthtradr/platforms",
  "/more-achievements": "~/truenorthtradr/achievements",
};

export const SystemStatusBar = () => {
  const location = useLocation();
  const currentPath = ROUTE_MAP[location.pathname] || `~/truenorthtradr${location.pathname}`;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-card/95 border-b border-border h-[22px] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 flex items-center justify-between gap-4 w-full">
        {/* Left: metadata */}
        <div className="flex items-center gap-3 font-mono text-[9px] sm:text-[10px] tracking-wider text-muted-foreground whitespace-nowrap overflow-hidden">
          <span className="hidden sm:inline">USER: <span className="text-foreground">ROBERT</span></span>
          <span className="hidden md:inline text-border">│</span>
          <span className="hidden md:inline">SESSION: <span className="text-foreground">2026.04.07</span></span>
          <span className="hidden lg:inline text-border">│</span>
          <span className="hidden lg:inline">LOC: <span className="text-foreground">1.2921° S, 36.8219° E</span></span>
          <span className="text-border">│</span>
          <span>ENGINE: <span className="text-foreground">V3.0</span></span>
        </div>

        {/* Right: path navigation */}
        <div className="font-mono text-[9px] sm:text-[10px] tracking-wider whitespace-nowrap flex-shrink-0">
          <span className="text-[#0400cd] dark:text-[#4d6fff]">{currentPath}</span>
        </div>
      </div>
    </div>
  );
};
