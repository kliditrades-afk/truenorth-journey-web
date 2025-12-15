import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export const BadPropRulesButton = () => {
  return (
    <Link to="/bad-prop-rules" className="w-full sm:w-auto">
      <Button 
        variant="outline" 
        size="sm"
        className="glass-morphism hover:shadow-glow transition-all duration-300 group border-destructive/30 hover:border-destructive w-full sm:w-auto justify-center"
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0" />
          <span className="font-bold text-xs sm:text-sm">BAD PROP RULES</span>
        </div>
      </Button>
    </Link>
  );
};
