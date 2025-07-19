import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { DetailedStatistics } from "@/components/DetailedStatistics";
import { Achievements } from "@/components/Achievements";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <DetailedStatistics />
        <Achievements />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
