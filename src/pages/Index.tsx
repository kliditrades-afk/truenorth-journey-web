import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";

import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { SectionSeparator } from "@/components/SectionSeparator";
import { SectionSkeleton, BannerSkeleton, ButtonsSkeleton, ContactSkeleton } from "@/components/PageSkeleton";
import { FaqDualSection } from "@/components/FaqDualSection";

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
      "name": "Is this truenorthtrader?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. This is truenorthtradr (spelled without the 'e'). This is a private personal portfolio for documenting trading achievements and is not affiliated with any commercial 'trader' domains."
      }
    },
    {
      "@type": "Question",
      "name": "What is TNT ASSIST?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TNT ASSIST is our built-in AI assistant powered by Johnny Storm. You can find the floating button in the bottom-right corner of every page. Click it to ask questions about Robert's trading stats, prop firm reviews, discount codes, platform comparisons, and anything else on this site. It works on mobile, tablet, and desktop."
      }
    },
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
    },
    {
      "@type": "Question",
      "name": "What should I look for in a prop firm?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Look for transparent rules, reasonable drawdown limits, no hidden fees, and verified payout history. Check the Prop Firm Reviews at truenorthtradr.com/prop-experience for detailed breakdowns."
      }
    },
    {
      "@type": "Question",
      "name": "How do I choose the right trading strategy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Match your strategy to your psychology and schedule. This is only but a block that makes up an edge."
      }
    },
    {
      "@type": "Question",
      "name": "Are prop firm challenges worth it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, if you pick firms with fair rules. Avoid firms with bad prop rules that set you up to fail. Use discount codes to reduce challenge costs."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to get funded?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Depends on your skill and the firm. With a solid strategy and risk management, most traders pass in 2-8 weeks."
      }
    },
    {
      "@type": "Question",
      "name": "Do prop firms actually pay out?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reputable ones do. truenorthtradr only recommends firms that have been personally tested or have verified payout proof. See the Top-Rated Prop Firms for 2026."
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
    <div className="min-h-screen overflow-x-hidden w-full grid-bg-subtle">
      <Helmet>
        <title>truenorthtradr | Honest Prop Firm Reviews, Discount Codes & Trading Stats</title>
        <meta name="description" content="Honest prop firm reviews from a funded trader since 2022. Get unbiased ratings, exclusive discount codes, bad rules to avoid, and verified trading statistics." />
        <link rel="canonical" href="https://truenorthtradr.com/" />
        <meta property="og:title" content="truenorthtradr | Honest Prop Firm Reviews & Discount Codes" />
        <meta property="og:description" content="Honest prop firm reviews from a funded trader. Unbiased ratings, exclusive discount codes, and verified trading stats." />
        <meta property="og:url" content="https://truenorthtradr.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="truenorthtradr | Honest Prop Firm Reviews & Discount Codes" />
        <meta name="twitter:description" content="Honest prop firm reviews from a funded trader. Unbiased ratings, exclusive discount codes, and verified trading stats." />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <SystemStatusBar />
      <Navigation />
      <main>
        <Hero />
        <SectionSeparator />
        <Suspense fallback={<BannerSkeleton />}>
          <PartnerBanner />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<SectionSkeleton />}>
          <DetailedStatistics />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<ButtonsSkeleton />}>
          <div className="container mx-auto px-4 sm:px-6 mb-8">
            <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-stretch sm:items-center gap-3">
              <PropFameButton />
              <BadPropRulesButton />
            </div>
          </div>
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <Achievements />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<SectionSkeleton />}>
          <Skills />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<SectionSkeleton />}>
          <DiscountsSection />
        </Suspense>
        <SectionSeparator />
        <Suspense fallback={<SectionSkeleton />}>
          <About />
        </Suspense>
        <SectionSeparator />
        <FaqDualSection />
        <SectionSeparator />
        <Suspense fallback={<ContactSkeleton />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default Index;
