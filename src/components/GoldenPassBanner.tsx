import { ExternalLink, Crown } from "lucide-react";
import goldenPassBanner from "@/assets/banners/trading-pit-golden-pass-1080x1920.png";

const GoldenPassBanner = () => {
  const affiliateLink = "https://affiliate.thetradingpit.com/visit/?bta=35884&nci=5911";

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Crown className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-500">Exclusive Offer</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Golden Pass Opportunity
          </h2>
          <p className="text-muted-foreground">Unlock premium trading benefits with The Trading Pit</p>
        </div>

        {/* Banner Container - Vertical format */}
        <div className="relative">
          {/* Golden glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-br from-yellow-500/20 via-yellow-600/10 to-transparent rounded-3xl blur-2xl" />
          
          <a 
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative group"
          >
            <div className="relative bg-card/50 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-4 md:p-6 shadow-2xl overflow-hidden">
              {/* Spotlight effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-40 bg-yellow-500/10 blur-3xl rounded-full" />
              
              <div className="overflow-hidden rounded-xl border-4 border-yellow-500/20 shadow-lg transition-all duration-300 group-hover:border-yellow-500/50 group-hover:shadow-yellow-500/20 group-hover:shadow-2xl">
                <img 
                  src={goldenPassBanner} 
                  alt="The Trading Pit - Golden Pass"
                  className="w-full h-auto max-w-md mx-auto transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 rounded-2xl">
                <span className="flex items-center gap-2 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full shadow-lg">
                  <Crown className="w-4 h-4" />
                  Get Golden Pass
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </div>
            
            {/* CTA Button - Always visible on mobile */}
            <div className="mt-4 flex justify-center md:hidden">
              <span className="flex items-center gap-2 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full shadow-lg">
                <Crown className="w-4 h-4" />
                Get Golden Pass
                <ExternalLink className="w-4 h-4" />
              </span>
            </div>
          </a>

          {/* Bottom info */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
              Limited Time Offer
            </span>
            <span>•</span>
            <span>Premium Partner</span>
            <span>•</span>
            <span>Affiliate Link</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoldenPassBanner;
