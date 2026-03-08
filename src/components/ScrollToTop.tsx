import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    // Don't interfere with browser back/forward
    if (navType === "POP") return;

    // If there's a hash, scroll to that element
    if (hash) {
      const id = hash.replace('#', '');
      // Small delay to ensure the DOM has rendered
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return;
    }

    // No hash — scroll to top
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, navType]);

  return null;
};
