import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";

export const PropFameButton = () => {
  return (
    <Link to="/prop-experience" className="w-full sm:w-auto">
      <Button variant="outline" size="sm" className="font-mono text-xs uppercase tracking-wider border border-border w-full sm:w-auto justify-center">
        <TrendingUp className="w-4 h-4 text-success mr-1" />
        <TrendingDown className="w-4 h-4 text-destructive mr-1" />
        PROP OF FAME/SHAME
      </Button>
    </Link>
  );
};
