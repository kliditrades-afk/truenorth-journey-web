import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const platforms = [
  {
    name: "MetaTrader 5",
    shortName: "MT5",
    description: "Professional trading platform with advanced charting and automated trading capabilities",
    link: "https://www.metatrader5.com",
    features: ["Advanced Charts", "Expert Advisors", "Multiple Asset Classes", "Mobile Trading"]
  },
  {
    name: "TradeLocker",
    shortName: "TradeLocker",
    description: "Modern cloud-based trading platform with intuitive interface and powerful tools",
    link: "https://tradelocker.com",
    features: ["Cloud-Based", "Multi-Device Sync", "Social Trading", "Risk Management"]
  },
  {
    name: "cTrader",
    shortName: "cTrader",
    description: "Professional ECN trading platform with transparent pricing and advanced features",
    link: "https://ctrader.com",
    features: ["ECN Trading", "Level II Pricing", "cBots", "Copy Trading"]
  }
];

const TradingPlatforms = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Trading Platforms</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Professional <span className="bg-gradient-primary bg-clip-text text-transparent">Trading Terminals</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from the industry's leading trading platforms, each offering unique features and capabilities
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {platforms.map((platform, index) => (
            <Card 
              key={platform.name} 
              className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
              onClick={() => window.open(platform.link, '_blank')}
            >
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-2xl font-bold text-primary">{platform.shortName[0]}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{platform.name}</h3>
                  <p className="text-muted-foreground mb-6">{platform.description}</p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {platform.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex items-center justify-center gap-2 text-primary font-semibold group-hover:text-primary/90 transition-colors">
                  <span>Visit Platform</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12 p-8 bg-muted/30 rounded-2xl">
          <p className="text-muted-foreground">
            Each platform offers unique advantages. Consider your trading style, preferred features, and broker compatibility when choosing.
          </p>
        </div>
      </main>
    </div>
  );
};

export default TradingPlatforms;