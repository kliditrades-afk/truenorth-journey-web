import { lazy, Suspense } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";

// Lazy load heavy components for better performance
const DetailedStatistics = lazy(() => import("@/components/DetailedStatistics").then(module => ({ default: module.DetailedStatistics })));
const Skills = lazy(() => import("@/components/Skills").then(module => ({ default: module.Skills })));
const About = lazy(() => import("@/components/About").then(module => ({ default: module.About })));
const Contact = lazy(() => import("@/components/Contact").then(module => ({ default: module.Contact })));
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
        <Suspense fallback={<LoadingSpinner />}>
          <DetailedStatistics />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <About />
        </Suspense>
        <Suspense fallback={<LoadingSpinner />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;