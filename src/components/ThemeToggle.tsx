import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/10">
        <Sun className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 hover:bg-primary/10 transition-all duration-300"
      aria-label="Toggle theme"
    >
      <Sun className={`w-5 h-5 transition-all duration-300 ${theme === "dark" ? "rotate-0 scale-100" : "-rotate-90 scale-0 absolute"}`} />
      <Moon className={`w-5 h-5 transition-all duration-300 ${theme === "dark" ? "rotate-90 scale-0 absolute" : "rotate-0 scale-100"}`} />
    </Button>
  );
}
