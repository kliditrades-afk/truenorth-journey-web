import { lazy, Suspense, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./components/ThemeProvider";
import { ScrollToTop } from "./components/ScrollToTop";
import { BackToTop } from "./components/BackToTop";
import { PageTransition } from "./components/PageTransition";
import { LoadingSpinner } from "./components/LoadingSpinner";
import Index from "./pages/Index";

// Lazy-loaded routes – splits each page into its own chunk
const NotFound = lazy(() => import("./pages/NotFound"));
const MoreAchievements = lazy(() => import("./pages/MoreAchievements"));
const ResourcesTools = lazy(() => import("./pages/ResourcesTools"));
const Discounts = lazy(() => import("./pages/Discounts"));
const PropExperience = lazy(() => import("./pages/PropExperience"));
const BadPropRules = lazy(() => import("./pages/BadPropRules"));
const DetailedStats = lazy(() => import("./pages/DetailedStats"));
const PropReviewDetail = lazy(() => import("./pages/PropReviewDetail"));
const CertificateDetail = lazy(() => import("./pages/CertificateDetail"));
const DiscountDetail = lazy(() => import("./pages/DiscountDetail"));
const StudyMaterialPage = lazy(() => import("./pages/StudyMaterial"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ChatWidget = lazy(() => import("./components/ChatWidget").then(m => ({ default: m.ChatWidget })));

const queryClient = new QueryClient();

// Prefetch likely-next route chunks during idle time for faster nav.
const prefetchRoutes = () => {
  // Skip prefetch on slow networks or data-saver mode.
  const conn = (navigator as any).connection;
  if (conn) {
    if (conn.saveData) return;
    if (conn.effectiveType && /^(slow-2g|2g|3g)$/.test(conn.effectiveType)) return;
  }
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window
      ? (window as any).requestIdleCallback(cb, { timeout: 2500 })
      : setTimeout(cb, 1500);
  idle(() => {
    import("./pages/PropExperience");
    import("./pages/Discounts");
    import("./pages/DetailedStats");
    import("./pages/BadPropRules");
    import("./pages/MoreAchievements");
    import("./pages/ResourcesTools");
    import("./pages/Blog");
  });
};

const AnimatedRoutes = () => {
  const location = useLocation();
  useEffect(() => {
    if (document.readyState === "complete") {
      prefetchRoutes();
    } else {
      window.addEventListener("load", prefetchRoutes, { once: true });
      return () => window.removeEventListener("load", prefetchRoutes);
    }
  }, []);
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><LoadingSpinner /></div>}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route path="/more-achievements" element={<PageTransition><MoreAchievements /></PageTransition>} />
          <Route path="/resources-and-tools" element={<PageTransition><ResourcesTools /></PageTransition>} />
          <Route path="/discounts" element={<PageTransition><Discounts /></PageTransition>} />
          <Route path="/discounts/:slug" element={<PageTransition><DiscountDetail /></PageTransition>} />
          <Route path="/prop-experience" element={<PageTransition><PropExperience /></PageTransition>} />
          <Route path="/prop-experience/:slug" element={<PageTransition><PropReviewDetail /></PageTransition>} />
          <Route path="/bad-prop-rules" element={<PageTransition><BadPropRules /></PageTransition>} />
          <Route path="/detailed-stats" element={<PageTransition><DetailedStats /></PageTransition>} />
          <Route path="/cert/:slug" element={<PageTransition><CertificateDetail /></PageTransition>} />
          <Route path="/study/:slug" element={<PageTransition><StudyMaterialPage /></PageTransition>} />
          <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
          <Route path="/blog/:slug" element={<PageTransition><BlogPost /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

const DeferredChatWidget = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const mount = () => {
      const idle = (cb: () => void) =>
        "requestIdleCallback" in window
          ? (window as any).requestIdleCallback(cb, { timeout: 4000 })
          : setTimeout(cb, 2000);
      idle(() => setReady(true));
    };
    if (document.readyState === "complete") mount();
    else {
      window.addEventListener("load", mount, { once: true });
      return () => window.removeEventListener("load", mount);
    }
  }, []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <ChatWidget />
    </Suspense>
  );
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <AnimatedRoutes />
          <BackToTop />
          <DeferredChatWidget />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
