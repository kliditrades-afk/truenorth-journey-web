import { lazy, Suspense } from "react";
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
import NotFound from "./pages/NotFound";
import { ChatWidget } from "./components/ChatWidget";

const MoreAchievements = lazy(() => import("./pages/MoreAchievements"));
const TradingPlatforms = lazy(() => import("./pages/TradingPlatforms"));
const Discounts = lazy(() => import("./pages/Discounts"));
const PropExperience = lazy(() => import("./pages/PropExperience"));
const BadPropRules = lazy(() => import("./pages/BadPropRules"));
const DetailedStats = lazy(() => import("./pages/DetailedStats"));

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<LoadingSpinner size="lg" text="Loading page..." className="min-h-screen" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route path="/more-achievements" element={<PageTransition><MoreAchievements /></PageTransition>} />
          <Route path="/trading-platforms" element={<PageTransition><TradingPlatforms /></PageTransition>} />
          <Route path="/discounts" element={<PageTransition><Discounts /></PageTransition>} />
          <Route path="/prop-experience" element={<PageTransition><PropExperience /></PageTransition>} />
          <Route path="/bad-prop-rules" element={<PageTransition><BadPropRules /></PageTransition>} />
          <Route path="/detailed-stats" element={<PageTransition><DetailedStats /></PageTransition>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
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
          <ChatWidget />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
