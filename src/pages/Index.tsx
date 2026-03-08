import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Search, Bot, ShieldCheck, Brain, BadgeDollarSign, Clock, Landmark } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { SectionSeparator } from "@/components/SectionSeparator";
import { SectionSkeleton, BannerSkeleton, ButtonsSkeleton, ContactSkeleton } from "@/components/PageSkeleton";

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
        {/* FAQ Section - Jigsaw Bento Grid */}
        <section id="faq" className="py-20 bg-background relative overflow-hidden">
          {/* Metallic background shimmer — hidden on mobile for perf */}
          <div className="hidden md:block absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'var(--pattern-grid)', backgroundSize: '60px 60px' }} />
          
          {/* Mobile perf: disable heavy effects in FAQ */}
          <style>{`
            @media (max-width: 767px) {
              #faq .metallic-surface::before,
              #faq .metallic-surface::after { display: none !important; }
              #faq .glass-morphism { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
              #faq details { transition: none !important; }
            }
          `}</style>
          
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-2">
              Frequently Asked <span className="metallic-accent">Questions</span>
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">Common questions about prop trading, answered honestly.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 max-w-6xl mx-auto">
              {/* Q1 - Large L-shape left */}
              <div className="md:col-span-6 lg:col-span-7 lg:row-span-2 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0">
                      <Search className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">What should I look for in a prop firm?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground">Look for transparent rules, reasonable drawdown limits, no hidden fees, and verified payout history. Check my <Link to="/prop-experience" className="text-primary underline">Prop Firm Reviews</Link> for detailed breakdowns.</div>
                </details>
              </div>

              {/* Q2 - Square top-right */}
              <div className="md:col-span-3 lg:col-span-5 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0 rotate-3">
                      <Bot className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">What is TNT ASSIST?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground text-sm">TNT ASSIST is our built-in AI assistant powered by <strong className="text-foreground">Johnny Storm</strong>. Click the floating button in the bottom-right corner to ask about trading stats, reviews, discount codes, and more.</div>
                </details>
              </div>

              {/* Q3 - Compact mid-right */}
              <div className="md:col-span-3 lg:col-span-5 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-full bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0">
                      <Brain className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">How do I choose a trading strategy?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground text-sm">Match your strategy to your psychology and schedule. This is only but a block that makes up an edge.</div>
                </details>
              </div>

              {/* Q4 - Wide bar */}
              <div className="md:col-span-6 lg:col-span-4 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0 -rotate-3">
                      <ShieldCheck className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">Is this truenorthtrader?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground text-sm">No. This is <strong className="text-foreground">truenorthtradr</strong> (without the 'e'). A private portfolio for documenting trading achievements — not affiliated with any commercial "trader" domains.</div>
                </details>
              </div>

              {/* Q5 - Medium */}
              <div className="md:col-span-6 lg:col-span-4 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0 rotate-6">
                      <BadgeDollarSign className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">Are prop firm challenges worth it?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground text-sm">Yes, if you pick firms with fair rules. Avoid firms with <Link to="/bad-prop-rules" className="text-primary underline">Bad Prop Rules</Link> that set you up to fail. Use my discount codes to reduce challenge costs.</div>
                </details>
              </div>

              {/* Q6 - Tall narrow */}
              <div className="md:col-span-3 lg:col-span-4 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-full bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0 -rotate-6">
                      <Clock className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">How long to get funded?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground text-sm">Depends on your skill and the firm. With a solid strategy and risk management, most traders pass in 2-8 weeks.</div>
                </details>
              </div>

              {/* Q7 - Wide bottom bar */}
              <div className="md:col-span-6 lg:col-span-8 group">
                <details className="h-full metallic-surface glass-morphism rounded-2xl border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/25">
                  <summary className="cursor-pointer list-none p-6 flex items-start gap-4 font-semibold text-foreground hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-muted/60 border border-primary/10 flex items-center justify-center shrink-0 rotate-2">
                      <Landmark className="w-5 h-5 metallic-icon" />
                    </div>
                    <span className="pt-1.5">Do prop firms actually pay out?</span>
                    <svg className="w-5 h-5 shrink-0 ml-auto mt-2 transition-transform group-open:rotate-180 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground">Reputable ones do. I only recommend firms I've tested personally or have verified payout proof. See my Top-Rated Prop Firms for 2026.</div>
                </details>
              </div>
            </div>
          </div>
        </section>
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
