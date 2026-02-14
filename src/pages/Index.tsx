import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { SectionSeparator } from "@/components/SectionSeparator";

// Lazy load heavy components for better performance
const DetailedStatistics = lazy(() => import("@/components/DetailedStatistics").then(module => ({ default: module.DetailedStatistics })));
const Skills = lazy(() => import("@/components/Skills").then(module => ({ default: module.Skills })));
const About = lazy(() => import("@/components/About").then(module => ({ default: module.About })));
const Contact = lazy(() => import("@/components/Contact").then(module => ({ default: module.Contact })));
const Achievements = lazy(() => import("@/components/Achievements").then(module => ({ default: module.Achievements })));
const DiscountsSection = lazy(() => import("@/components/DiscountsSection").then(module => ({ default: module.DiscountsSection })));
const PropFameButton = lazy(() => import("@/components/PropFameButton").then(module => ({ default: module.PropFameButton })));
const BadPropRulesButton = lazy(() => import("@/components/BadPropRulesButton").then(module => ({ default: module.BadPropRulesButton })));
const PartnerBanner = lazy(() => import("@/components/PartnerBanner"));

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the best prop firm?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The best prop firm depends on your trading style, preferred platform, and risk tolerance. I've personally tested over 10 prop firms since 2022 and rank them based on payout speed, rules fairness, spreads, and customer support. Check my prop firm reviews for detailed, unbiased rankings."
      }
    },
    {
      "@type": "Question",
      "name": "How do prop firm challenges work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prop firm challenges require you to hit a profit target (usually 8-10%) within a set period while staying within drawdown limits. Once you pass, you trade a funded account and keep a share of the profits (typically 70-90%). Each firm has different rules, and some have hidden catches. I document these in my bad prop rules section."
      }
    },
    {
      "@type": "Question",
      "name": "Are prop firm discount codes legitimate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many prop firms offer legitimate discount codes that can save you 10-20% on challenge fees. I verify and update my discount codes regularly to ensure they work. Check my exclusive discount codes page for current deals."
      }
    },
    {
      "@type": "Question",
      "name": "Which prop firms should I avoid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Some prop firms have unfair rules, hidden fees, or poor payout practices. I maintain a list of bad prop firm rules based on my personal experience and community feedback. Visit my Prop Firms to Avoid page for details on which firms have problematic policies."
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://truenorthtradr.com/"
    }
  ]
};

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <Helmet>
        <title>truenorthtradr | Honest Prop Firm Reviews, Discount Codes & Trading Stats</title>
        <meta name="description" content="Honest prop firm reviews from a funded trader since 2022. Get unbiased ratings, exclusive discount codes, bad rules to avoid, and verified trading statistics." />
        <link rel="canonical" href="https://truenorthtradr.com/" />
        <meta property="og:title" content="truenorthtradr | Honest Prop Firm Reviews & Discount Codes" />
        <meta property="og:description" content="Honest prop firm reviews from a funded trader. Unbiased ratings, exclusive discount codes, and verified trading stats." />
        <meta property="og:url" content="https://truenorthtradr.com/" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Navigation />
      <main>
        <Hero />
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading banner..." />}>
          <PartnerBanner />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading statistics..." />}>
          <DetailedStatistics />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading buttons..." />}>
          <div className="container mx-auto px-4 sm:px-6 mb-8">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-stretch sm:items-center gap-3">
              <PropFameButton />
              <BadPropRulesButton />
            </div>
          </div>
        </Suspense>
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading achievements..." />}>
          <Achievements />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading skills..." />}>
          <Skills />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading discounts..." />}>
          <DiscountsSection />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading about..." />}>
          <About />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<LoadingSpinner variant="default" text="Loading contact..." />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
