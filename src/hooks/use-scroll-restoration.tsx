import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Store scroll positions for each route
const scrollPositions: { [key: string]: number } = {};

export function useScrollRestoration() {
  const location = useLocation();

  useEffect(() => {
    // Save current scroll position when navigating away
    const saveScrollPosition = () => {
      scrollPositions[location.pathname] = window.scrollY;
    };

    // Restore scroll position on mount or restore to top for new pages
    const restoreScrollPosition = () => {
      const savedPosition = scrollPositions[location.pathname];
      
      if (savedPosition !== undefined) {
        // Use requestAnimationFrame to ensure DOM is ready
        requestAnimationFrame(() => {
          window.scrollTo(0, savedPosition);
        });
      } else {
        // New page - scroll to top
        window.scrollTo(0, 0);
      }
    };

    restoreScrollPosition();

    // Save position before navigating away
    window.addEventListener('beforeunload', saveScrollPosition);
    
    return () => {
      saveScrollPosition();
      window.removeEventListener('beforeunload', saveScrollPosition);
    };
  }, [location.pathname]);
}
