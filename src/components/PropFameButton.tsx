import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";

export const PropFameButton = () => {
  return (
    <Link to="/prop-experience" className="w-full sm:w-auto">
      <Button 
        variant="outline" 
        size="sm"
        className="glass-morphism hover:shadow-glow transition-all duration-300 group border-primary/30 hover:border-primary w-full sm:w-auto justify-center"
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          <TrendingUp className="w-4 h-4 text-success flex-shrink-0" />
          <TrendingDown className="w-4 h-4 text-destructive flex-shrink-0" />
          <span className="font-bold text-xs sm:text-sm">PROP OF FAME/SHAME</span>
        </div>
      </Button>
    </Link>
  );
};