import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Monitor, Cpu, Globe, BarChart2 } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";

const platforms = [
  {
    name: "MetaTrader 5",
    shortName: "MT5",
    description: "Professional trading platform with advanced charting and automated trading capabilities",
    link: "https://www.metatrader5.com",
    logo: "/lovable-uploads/mt5-logo.jpeg",
    features: ["Advanced Charts", "Expert Advisors", "Multiple Asset Classes", "Mobile Trading"],
  },
  {
    name: "TradeLocker",
    shortName: "TradeLocker",
    description: "Modern cloud-based trading platform with intuitive interface and powerful tools",
    link: "https://tradelocker.com",
    logo: "/lovable-uploads/tradelocker-logo.jpeg",
    features: ["Cloud-Based", "Multi-Device Sync", "Social Trading", "Risk Management"],
  },
  {
    name: "cTrader",
    shortName: "cTrader",
    description: "Professional ECN trading platform with transparent pricing and advanced features",
    link: "https://ctrader.com",
    logo: "/lovable-uploads/ctrader-logo.jpeg",
    features: ["ECN Trading", "Level II Pricing", "cBots", "Copy Trading"],
  }
];

const TradingPlatforms = () => {
  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>Best Trading Platforms for Prop Firm Traders | truenorthtradr</title>
        <meta name="description" content="Compare the best trading platforms for prop firm trading: MetaTrader 5, cTrader, and TradeLocker. Features, pros, and which platform suits your style." />
        <link rel="canonical" href="https://truenorthtradr.com/trading-platforms" />
        <meta property="og:title" content="Best Trading Platforms for Prop Firm Traders | truenorthtradr" />
        <meta property="og:description" content="Compare MetaTrader 5, cTrader, and TradeLocker for prop firm trading." />
        <meta property="og:url" content="https://truenorthtradr.com/trading-platforms" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Trading Platforms for Prop Firm Traders | truenorthtradr" />
        <meta name="twitter:description" content="Compare MetaTrader 5, cTrader, and TradeLocker for prop firm trading." />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Best Trading Platforms for Prop Firm Traders",
            "description": "Compare the best trading platforms for prop firm trading: MetaTrader 5, cTrader, and TradeLocker.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/trading-platforms" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Trading Platforms", "item": "https://truenorthtradr.com/trading-platforms" }
            ]
          })}
        </script>
      </Helmet>
      <SystemStatusBar />
      <Navigation />
      
      <main className="pt-[78px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <header className="mb-10 sm:mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// TRADING TERMINALS</span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <Monitor className="w-6 h-6 text-primary flex-shrink-0" />
              <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                Professional <span className="metallic-accent">Trading Terminals</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-primary mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl font-body">
              Choose from the industry's leading trading platforms, each offering unique features and capabilities.
            </p>
          </header>

          {/* Platforms Grid — Blueprint Terminal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border max-w-6xl">
            {platforms.map((platform) => (
              <article 
                key={platform.name} 
                className="p-6 sm:p-8 border-b md:border-r border-border last:border-r-0 cursor-pointer group"
                onClick={() => window.open(platform.link, '_blank')}
              >
                {/* Logo */}
                <div className="w-14 h-14 border border-border flex items-center justify-center mb-5 bg-background">
                  <img 
                    src={platform.logo} 
                    alt={`${platform.name} logo`} 
                    className="w-10 h-10 object-contain"
                    loading="lazy"
                  />
                </div>

                <h3 className="font-mono text-lg font-bold text-foreground uppercase tracking-wider mb-1">{platform.name}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed font-body">{platform.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">FEATURES</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {platform.features.map((feature) => (
                      <Badge 
                        key={feature} 
                        variant="outline" 
                        className="font-mono text-[9px] uppercase tracking-wider border-border text-muted-foreground bg-card"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#0400cd] dark:text-[#4d6fff]">
                  <span>Visit Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </article>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-10 p-6 border border-border bg-card max-w-6xl">
            <p className="font-mono text-xs text-muted-foreground">
              Each platform offers unique advantages. Consider your trading style, preferred features, and broker compatibility when choosing.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default TradingPlatforms;
