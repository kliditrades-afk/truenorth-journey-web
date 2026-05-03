import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Gift, Ticket, Sparkles, Info } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";

interface Discount {
  id: string;
  slug?: string | null;
  partner_name: string;
  logo_url?: string;
  affiliate_link: string;
  promo_code: string;
}

const Discounts = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const { data, error } = await supabase
          .from('discounts')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setDiscounts(data || []);
      } catch (error) {
        console.error('Error fetching discounts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDiscounts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[78px]">
          <div className="container mx-auto px-6 py-20 text-center">
            <div className="h-8 bg-muted w-64 mx-auto mb-4" />
            <div className="h-4 bg-muted w-96 mx-auto" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>Exclusive Prop Firm Discount Codes & Promo Codes | truenorthtradr</title>
        <meta name="description" content="Save on prop firm challenges with verified, exclusive discount codes and promo codes. Updated regularly with working codes from trusted trading partners." />
        <link rel="canonical" href="https://truenorthtradr.com/discounts" />
        <meta property="og:title" content="Exclusive Prop Firm Discount Codes | truenorthtradr" />
        <meta property="og:description" content="Save on prop firm challenges with verified, exclusive discount codes from trusted partners." />
        <meta property="og:url" content="https://truenorthtradr.com/discounts" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Exclusive Prop Firm Discount Codes | truenorthtradr" />
        <meta name="twitter:description" content="Save on prop firm challenges with verified, exclusive discount codes from trusted partners." />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Exclusive Prop Firm Discount Codes",
            "description": "Save on prop firm challenges with verified, exclusive discount codes and promo codes from trusted trading partners.",
            "author": { "@type": "Person", "name": "truenorthtradr", "url": "https://truenorthtradr.com" },
            "publisher": { "@type": "Person", "name": "truenorthtradr" },
            "datePublished": "2024-01-15",
            "dateModified": "2026-02-14",
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://truenorthtradr.com/discounts" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://truenorthtradr.com/" },
              { "@type": "ListItem", "position": 2, "name": "Discount Codes", "item": "https://truenorthtradr.com/discounts" }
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
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// PARTNER DEALS</span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <Ticket className="w-6 h-6 text-primary flex-shrink-0" />
              <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                Partner <span className="metallic-accent">Discounts</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-primary mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl font-body">
              Exclusive promo codes and discounts from our trusted trading partners.
            </p>
          </header>

          {/* Discounts Grid — Terminal Cards */}
          {discounts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border max-w-6xl">
              {discounts.map((discount) => (
                <article 
                  key={discount.id} 
                  className="p-6 sm:p-8 border-b md:border-r border-border last:border-r-0 text-center"
                >
                  {/* Logo */}
                  {discount.logo_url && (
                    <div className="mb-5">
                      <img 
                        src={discount.logo_url} 
                        alt={`${discount.partner_name} logo`}
                        className="w-16 h-16 object-contain mx-auto"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                  )}
                  
                  {/* Partner Name */}
                  <h3 className="font-mono text-lg font-bold text-foreground uppercase tracking-wider mb-5">
                    {discount.slug ? (
                      <Link to={`/discounts/${discount.slug}`} className="hover:text-primary">
                        {discount.partner_name}
                      </Link>
                    ) : discount.partner_name}
                  </h3>

                  {/* Promo Code Display */}
                  <div className="mb-5 p-4 bg-card border-2 border-dashed border-primary/30">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5 flex items-center justify-center gap-1">
                      <Sparkles className="w-3 h-3 text-primary" />
                      PROMO CODE
                    </p>
                    <p className="font-mono text-xl font-black text-[#0400cd] dark:text-[#4d6fff]">{discount.promo_code}</p>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className="w-full bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider"
                    onClick={() => window.open(discount.affiliate_link, '_blank')}
                  >
                    <span>Use Code {discount.promo_code}</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-2" />
                  </Button>
                  {discount.slug && (
                    <Link
                      to={`/discounts/${discount.slug}`}
                      className="mt-2 inline-flex items-center justify-center gap-2 w-full h-9 px-3 border border-primary/40 bg-background hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] metallic-surface"
                    >
                      <Info className="w-3.5 h-3.5" /> View Firm Dossier
                    </Link>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-mono text-lg text-foreground mb-2">No Discounts Available</h3>
              <p className="text-sm text-muted-foreground">
                Check back soon for exclusive partner offers and discounts.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default Discounts;
