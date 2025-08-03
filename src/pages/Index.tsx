import { lazy, Suspense } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { DetailedStatistics } from "@/components/DetailedStatistics";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// Lazy load the Achievements component for better performance
const Achievements = lazy(() => import("@/components/Achievements").then(module => ({ default: module.Achievements })));

const LoadingSpinner = () => (
  <div className="py-20 bg-muted/30 flex justify-center items-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <DetailedStatistics />
        <Suspense fallback={<LoadingSpinner />}>
          <Achievements />
        </Suspense>
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;