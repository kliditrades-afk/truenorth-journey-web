import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";

export const PropFameButton = () => {
  return (
    <div className="container mx-auto px-6 mb-8">
      <div className="flex justify-start">
        <Link to="/prop-experience">
          <Button 
            variant="outline" 
            size="sm"
            className="glass-morphism hover:shadow-glow transition-all duration-300 group border-primary/30 hover:border-primary"
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <TrendingDown className="w-4 h-4 text-destructive" />
              <span className="font-bold">PROP OF FAME/SHAME</span>
            </div>
          </Button>
        </Link>
      </div>
    </div>
  );
};