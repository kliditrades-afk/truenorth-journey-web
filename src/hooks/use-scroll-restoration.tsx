import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SCROLL_RESTORATION_KEY = 'scroll-positions';

export function useScrollRestoration() {
  const location = useLocation();
  const isRestoringRef = useRef(false);

  useEffect(() => {
    // Get stored scroll positions from sessionStorage
    const getStoredPositions = (): { [key: string]: number } => {
      try {
        const stored = sessionStorage.getItem(SCROLL_RESTORATION_KEY);
        return stored ? JSON.parse(stored) : {};
      } catch {
        return {};
      }
    };

    // Save scroll position to sessionStorage
    const saveScrollPosition = (pathname: string, position: number) => {
      try {
        const positions = getStoredPositions();
        positions[pathname] = position;
        sessionStorage.setItem(SCROLL_RESTORATION_KEY, JSON.stringify(positions));
      } catch (e) {
        console.error('Failed to save scroll position:', e);
      }
    };

    // Save current position before leaving
    const currentPath = location.pathname;
    
    // Restore scroll position after component renders
    const restoreScroll = () => {
      const positions = getStoredPositions();
      const savedPosition = positions[currentPath];
      
      if (savedPosition !== undefined && !isRestoringRef.current) {
        isRestoringRef.current = true;
        // Use setTimeout to ensure DOM is fully ready
        setTimeout(() => {
          window.scrollTo({
            top: savedPosition,
            behavior: 'instant'
          });
          isRestoringRef.current = false;
        }, 0);
      } else if (savedPosition === undefined) {
        // New page - scroll to top
        window.scrollTo(0, 0);
      }
    };

    restoreScroll();

    // Save scroll position when scrolling
    const handleScroll = () => {
      if (!isRestoringRef.current) {
        saveScrollPosition(currentPath, window.scrollY);
      }
    };

    // Throttle scroll saving to avoid too many writes
    let scrollTimeout: NodeJS.Timeout;
    const throttledScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 100);
    };

    window.addEventListener('scroll', throttledScroll);
    
    return () => {
      clearTimeout(scrollTimeout);
      window.removeEventListener('scroll', throttledScroll);
      // Save position one final time before unmounting
      handleScroll();
    };
  }, [location.pathname]);
}
