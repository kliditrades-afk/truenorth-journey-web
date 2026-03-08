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
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MoreAchievements from "./pages/MoreAchievements";
import TradingPlatforms from "./pages/TradingPlatforms";
import Discounts from "./pages/Discounts";
import PropExperience from "./pages/PropExperience";
import BadPropRules from "./pages/BadPropRules";
import DetailedStats from "./pages/DetailedStats";
import { ChatWidget } from "./components/ChatWidget";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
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
