import { useEffect, useState } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import bannerWide from "@/assets/banners/trading-pit-banner-728x90.png";
import bannerSquare from "@/assets/banners/trading-pit-square-1080.png";
import { supabase } from "@/integrations/supabase/client";

interface PartnerBannerRow {
  id: string;
  name: string;
  html_link: string | null;
  image_wide_url: string | null;
  image_square_url: string | null;
  headline: string | null;
  subheading: string | null;
  badge_label: string | null;
}

const PartnerBanner = () => {
  const [banner, setBanner] = useState<PartnerBannerRow | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await (supabase as any)
        .from("partner_banners")
        .select("id, name, html_link, image_wide_url, image_square_url, headline, subheading, badge_label")
        .eq("is_active", true)
        .order("display_order", { ascending: true })
        .limit(1)
        .maybeSingle();
      if (!cancelled) {
        setBanner(data ?? null);
        setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // EMPTY STATE: unmount entirely (0px height/space) when no link
  if (!loaded) return null;
  if (!banner || !banner.html_link) return null;

  const affiliateLink = banner.html_link;
  const wide = banner.image_wide_url || bannerWide;
  const square = banner.image_square_url || bannerSquare;
  const headline = banner.headline || "Exclusive Trading Opportunity";
  const subheading = banner.subheading || `Get funded and start trading with ${banner.name}`;
  const badge = banner.badge_label || "Featured Partner";

  return (
    <section className="py-12 px-4 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            {badge}
          </span>
          <h2 className="text-foreground mt-2 mb-2">{headline}</h2>
          <p className="text-sm text-muted-foreground">{subheading}</p>
        </div>

        <div className="border border-border bg-card p-6 md:p-8">
          {/* Desktop */}
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <img src={wide} alt={`${banner.name} - Get Funded`} className="w-full h-auto border border-border" loading="lazy" />
          </a>

          {/* Mobile */}
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer" className="md:hidden block">
            <img src={square} alt={`${banner.name} - Get Funded`} className="w-full h-auto max-w-sm mx-auto border border-border" loading="lazy" />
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
