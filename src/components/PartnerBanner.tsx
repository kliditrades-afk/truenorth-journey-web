import { ExternalLink, Sparkles } from "lucide-react";
import bannerWide from "@/assets/banners/trading-pit-banner-728x90.png";
import bannerSquare from "@/assets/banners/trading-pit-square-1080.png";

const PartnerBanner = () => {
  const affiliateLink = "https://affiliate.thetradingpit.com/visit/?bta=35884&nci=5393";

  return (
    <section className="py-12 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Featured Partner
          </span>
          <h2 className="text-foreground mt-2 mb-2">Exclusive Trading Opportunity</h2>
          <p className="text-sm text-muted-foreground">Get funded and start trading with The Trading Pit</p>
        </div>

        <div className="border border-border bg-card p-6 md:p-8">
          {/* Desktop */}
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <img src={bannerWide} alt="The Trading Pit - Get Funded" className="w-full h-auto border border-border" loading="lazy" />
          </a>

          {/* Mobile */}
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer" className="md:hidden block">
            <img src={bannerSquare} alt="The Trading Pit - Get Funded" className="w-full h-auto max-w-sm mx-auto border border-border" loading="lazy" />
            <div className="mt-4 flex justify-center">
              <span className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider">
                <ExternalLink className="w-3.5 h-3.5" />
                Get Funded Now
              </span>
            </div>
          </a>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-success" />
              Active Promotion
            </span>
            <span>•</span>
            <span>Trusted Prop Firm Partner</span>
            <span>•</span>
            <span>Affiliate Link</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerBanner;
