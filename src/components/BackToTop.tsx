import { useEffect } from "react";

/**
 * Desktop-only keyboard shortcut: press "B" to scroll to top.
 * Replaces the floating Back-to-Top button. Ignored on mobile
 * (no physical keyboard) and when typing in form fields.
 */
export const BackToTop = () => {
  useEffect(() => {
    // Desktop-only: skip binding on touch/coarse-pointer devices.
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(pointer: fine) and (min-width: 640px)").matches;
    if (!isDesktop) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "b" && e.key !== "B") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t) {
        const tag = t.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable) return;
      }
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
};
