import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    // Don't interfere with browser back/forward
    if (navType === "POP") {
      prevPathname.current = pathname;
      return;
    }

    // If there's a hash, scroll to that element
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      prevPathname.current = pathname;
      return;
    }

    // Only scroll to top when the pathname actually changed (navigating between pages)
    if (pathname !== prevPathname.current) {
      // "instant" is not a valid ScrollBehavior enum in Safari < 15.4 and throws
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    prevPathname.current = pathname;
  }, [pathname, hash, navType]);

  return null;
};
