import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export const BadPropRulesButton = () => {
  return (
    <Link to="/bad-prop-rules" className="w-full sm:w-auto">
      <Button variant="outline" size="sm" className="font-mono text-xs uppercase tracking-wider border border-destructive/30 w-full sm:w-auto justify-center">
        <AlertTriangle className="w-4 h-4 text-destructive mr-1" />
        BAD PROP RULES
      </Button>
    </Link>
  );
};
