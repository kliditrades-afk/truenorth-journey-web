import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useScrollRestoration } from "./hooks/use-scroll-restoration";
import { ThemeProvider } from "./components/ThemeProvider";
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

// Scroll restoration component
function ScrollRestoration() {
  useScrollRestoration();
  return null;
}

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollRestoration />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/more-achievements" element={<MoreAchievements />} />
            <Route path="/trading-platforms" element={<TradingPlatforms />} />
            <Route path="/discounts" element={<Discounts />} />
            <Route path="/prop-experience" element={<PropExperience />} />
            <Route path="/bad-prop-rules" element={<BadPropRules />} />
            <Route path="/detailed-stats" element={<DetailedStats />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ChatWidget />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
