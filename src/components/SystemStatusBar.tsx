import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_MAP: Record<string, string> = {
  "/": "~/truenorthtradr",
  "/detailed-stats": "~/truenorthtradr/detailed-stats",
  "/prop-experience": "~/truenorthtradr/prop-experience",
  "/bad-prop-rules": "~/truenorthtradr/bad-prop-rules",
  "/discounts": "~/truenorthtradr/discounts",
  "/trading-platforms": "~/truenorthtradr/platforms",
  "/more-achievements": "~/truenorthtradr/achievements",
};

const formatSession = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
};

const formatQuarter = (d: Date) => {
  const q = Math.floor(d.getMonth() / 3) + 1;
  return `Q${q} ${d.getFullYear()}`;
};

export const SystemStatusBar = () => {
  const location = useLocation();
  const currentPath = ROUTE_MAP[location.pathname] || `~/truenorthtradr${location.pathname}`;

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    // refresh once per minute so date and quarter stay accurate without re-renders
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const session = formatSession(now);
  const quarter = formatQuarter(now);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-card/95 border-b border-border h-[22px] flex items-center overflow-hidden">
      <div className="container mx-auto px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-4 w-full">
        {/* Left: metadata */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-[9px] sm:text-[10px] tracking-wider text-muted-foreground whitespace-nowrap overflow-hidden">
          <span className="hidden xs:inline sm:inline">USER: <span className="text-foreground">ROBERT</span></span>
          <span className="hidden sm:inline text-border">│</span>
          <span>SESSION: <span className="text-foreground">{session}</span></span>
          <span className="hidden md:inline text-border">│</span>
          <span className="hidden md:inline">QUARTER: <span className="text-foreground">{quarter}</span></span>
          <span className="hidden lg:inline text-border">│</span>
          <span className="hidden lg:inline">LOC: <span className="text-foreground">1.2921° S, 36.8219° E</span></span>
          <span className="hidden sm:inline text-border">│</span>
          <span className="hidden sm:inline">ENGINE: <span className="text-foreground">V3.0</span></span>
        </div>

        {/* Right: path navigation */}
        <div className="font-mono text-[9px] sm:text-[10px] tracking-wider whitespace-nowrap flex-shrink-0">
          <span className="text-[#0400cd] dark:text-[#4d6fff]">{currentPath}</span>
        </div>
      </div>
    </div>
  );
};
