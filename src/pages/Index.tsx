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
const DiscountsCarousel = lazy(() => import("@/components/DiscountsCarousel").then(module => ({ default: module.DiscountsCarousel })));
const PropFameButton = lazy(() => import("@/components/PropFameButton").then(module => ({ default: module.PropFameButton })));

// Enhanced loading components
const LoadingSpinner = () => import("@/components/LoadingSpinner").then(module => ({ default: module.LoadingSpinner }));
const LoadingSpinnerComponent = lazy(LoadingSpinner);

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <Navigation />
      <main>
        <Hero />
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading statistics..." />}>
          <DetailedStatistics />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading prop button..." />}>
          <PropFameButton />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading achievements..." />}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading skills..." />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading discounts..." />}>
          <DiscountsCarousel />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading about..." />}>
          <About />
        </Suspense>
        <Suspense fallback={<LoadingSpinnerComponent variant="elegant" text="Loading contact..." />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;