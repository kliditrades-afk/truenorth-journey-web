import { ExternalLink, Sparkles } from "lucide-react";
import bannerWide from "@/assets/banners/trading-pit-banner-728x90.png";
import bannerSquare from "@/assets/banners/trading-pit-square-1080.png";

const PartnerBanner = () => {
  const affiliateLink = "https://affiliate.thetradingpit.com/visit/?bta=35884&nci=5393";

  return (
    <section className="py-12 px-4 relative overflow-hidden">
      {/* Outdoor billboard frame effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Featured Partner</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Exclusive Trading Opportunity
          </h2>
          <p className="text-muted-foreground">Get funded and start trading with The Trading Pit</p>
        </div>

        {/* Billboard Container */}
        <div className="relative">
      {/* Outer frame - billboard style */}
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-3xl md:blur-xl" />
          
          <div className="relative bg-card border border-border/50 rounded-2xl p-6 md:p-8 shadow-2xl md:bg-card/50 md:backdrop-blur-sm">
            {/* Spotlight effect - desktop only */}
            <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-primary/10 blur-3xl rounded-full" />
            
            {/* Desktop: Wide banner */}
            <a 
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block relative group"
            >
              <div className="overflow-hidden rounded-xl border-4 border-foreground/10 shadow-lg transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-primary/20 group-hover:shadow-2xl">
                <img 
                  src={bannerWide} 
                  alt="The Trading Pit - Get Funded"
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 rounded-xl">
                <span className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full shadow-lg">
                  <ExternalLink className="w-4 h-4" />
                  Visit Partner
                </span>
              </div>
            </a>

            {/* Mobile: Square banner */}
            <a 
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden block relative group"
            >
              <div className="overflow-hidden rounded-xl border-4 border-foreground/10 shadow-lg transition-all duration-300 group-hover:border-primary/50">
                <img 
                  src={bannerSquare} 
                  alt="The Trading Pit - Get Funded"
                  className="w-full h-auto max-w-sm mx-auto"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 flex justify-center">
                <span className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full shadow-lg">
                  <ExternalLink className="w-4 h-4" />
                  Get Funded Now
                </span>
              </div>
            </a>

            {/* Bottom info */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Active Promotion
              </span>
              <span>•</span>
              <span>Trusted Prop Firm Partner</span>
              <span>•</span>
              <span>Affiliate Link</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerBanner;
