import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-full bg-muted/30 animate-pulse metallic-surface" />
    );
  }

  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-9 h-9 rounded-full metallic-surface bg-muted/30 hover:bg-muted/50 border border-border/30 hover:border-border/50 transition-colors duration-300 flex items-center justify-center overflow-hidden group"
      aria-label="Toggle theme"
      whileTap={{ scale: 0.92 }}
    >
      {/* Metallic glow effect on hover */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-muted/40 to-transparent" />
      
      {/* Icon animation */}
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute"
          >
            <Sun className="w-[18px] h-[18px] metallic-icon" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute"
          >
            <Moon className="w-[18px] h-[18px] metallic-icon" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle ring on focus */}
      <span className="absolute inset-0 rounded-full ring-2 ring-transparent group-focus-visible:ring-primary/30 transition-all duration-200" />
    </motion.button>
  );
}