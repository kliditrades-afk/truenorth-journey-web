import { Toaster } from "@/components/ui/toaster"; // Use only one
import { TooltipProvider } from "@/components/ui/tooltip";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, ScrollRestoration } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MoreAchievements from "./pages/MoreAchievements";
import TradingPlatforms from "./pages/TradingPlatforms";
import Discounts from "./pages/Discounts";
import PropExperience from "./pages/PropExperience";

const queryClient = new QueryClient();

const App = () => (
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
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
