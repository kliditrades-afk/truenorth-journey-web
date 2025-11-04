import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export const BadPropRulesButton = () => {
  return (
    <div className="container mx-auto px-6 mb-8">
      <div className="flex justify-start">
        <Link to="/bad-prop-rules">
          <Button 
            variant="outline" 
            size="sm"
            className="glass-morphism hover:shadow-glow transition-all duration-300 group border-destructive/30 hover:border-destructive"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="font-bold">BAD PROP RULES</span>
            </div>
          </Button>
        </Link>
      </div>
    </div>
  );
};
