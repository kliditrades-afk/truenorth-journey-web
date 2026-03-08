import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Monitor, Cpu, Globe, BarChart2 } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import tradingGraphBg from "@/assets/trading-graph-bg.jpg";

const platforms = [
  {
    name: "MetaTrader 5",
    shortName: "MT5",
    description: "Professional trading platform with advanced charting and automated trading capabilities",
    link: "https://www.metatrader5.com",
    logo: "/lovable-uploads/mt5-logo.jpeg",
    features: ["Advanced Charts", "Expert Advisors", "Multiple Asset Classes", "Mobile Trading"],
    icon: <Cpu className="w-5 h-5 metallic-icon" />,
  },
  {
    name: "TradeLocker",
    shortName: "TradeLocker",
    description: "Modern cloud-based trading platform with intuitive interface and powerful tools",
    link: "https://tradelocker.com",
    logo: "/lovable-uploads/tradelocker-logo.jpeg",
    features: ["Cloud-Based", "Multi-Device Sync", "Social Trading", "Risk Management"],
    icon: <Globe className="w-5 h-5 metallic-icon" />,
  },
  {
    name: "cTrader",
    shortName: "cTrader",
    description: "Professional ECN trading platform with transparent pricing and advanced features",
    link: "https://ctrader.com",
    logo: "/lovable-uploads/ctrader-logo.jpeg",
    features: ["ECN Trading", "Level II Pricing", "cBots", "Copy Trading"],
    icon: <BarChart2 className="w-5 h-5 metallic-icon" />,
  }
];

const TradingPlatforms = () => {
  return (
    <div className="min-h-screen bg-background page-transition grid-bg-subtle">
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
      <Navigation />
      
      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 pt-28 relative">
        {/* Network Background - Desktop Only */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(${tradingGraphBg})`,
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 60%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 60%, transparent 100%)',
            }}
          />
        </div>
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <Badge variant="secondary" className="mb-4 text-sm sm:text-base px-3 py-1 metallic-surface">
            <Monitor className="w-4 h-4 mr-1.5 metallic-icon" />
            Trading Platforms
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional <span className="metallic-accent">Trading Terminals</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose from the industry's leading trading platforms, each offering unique features and capabilities
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {platforms.map((platform, index) => (
            <Card 
              key={platform.name} 
              className="metallic-surface shadow-elegant hover:shadow-floating transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] group cursor-pointer border border-border/50 backdrop-blur-sm card-entrance will-change-transform"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => window.open(platform.link, '_blank')}
            >
              <CardContent className="p-6 sm:p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-gradient-primary/20 transition-all duration-300 group-hover:scale-110 shadow-subtle metallic-surface">
                    <img 
                      src={platform.logo} 
                      alt={`${platform.name} logo`} 
                      className="w-12 h-12 object-contain filter group-hover:brightness-110 transition-all duration-300"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{platform.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-3">{platform.icon}</div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{platform.description}</p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full"></div>
                    Key Features:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {platform.features.map((feature) => (
                      <Badge 
                        key={feature} 
                        variant="outline" 
                        className="text-xs bg-background/50 border-primary/20 text-foreground hover:bg-primary/10 hover:border-primary/40 transition-all duration-200 metallic-surface"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-center gap-2 text-primary font-semibold group-hover:text-primary/90 transition-all duration-200 metallic-surface rounded-lg py-3 px-4 border border-primary/20 group-hover:border-primary/40 group-hover:shadow-glow">
                  <span className="text-sm">Visit Platform</span>
                  <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300 metallic-icon" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12 p-8 metallic-surface rounded-2xl border border-border/30">
          <p className="text-muted-foreground">
            Each platform offers unique advantages. Consider your trading style, preferred features, and broker compatibility when choosing.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TradingPlatforms;
