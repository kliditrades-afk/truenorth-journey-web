import { Home, BarChart3, Award, Tag, Building2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const dockItems = [
  { icon: Home, label: "home", path: "/" },
  { icon: BarChart3, label: "stats", path: "/detailed-stats" },
  { icon: Building2, label: "firms", path: "/prop-experience" },
  { icon: Award, label: "certs", path: "/more-achievements" },
  { icon: Tag, label: "deals", path: "/discounts" },
];

export const MobileCommandDock = () => {
  const location = useLocation();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 border-t border-border">
      <div className="flex items-center justify-around h-[52px]">
        {dockItems.map(({ icon: Icon, label, path }) => {
          const active = path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 font-mono text-[9px] uppercase tracking-wider ${
                active ? "text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF]" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
