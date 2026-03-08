import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Gift, Ticket, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

interface Discount {
  id: string;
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
      <div className="min-h-screen bg-background flex items-center justify-center page-transition">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary mx-auto mb-4 animate-spin"></div>
          <p className="text-muted-foreground animate-fade-in">Loading exclusive offers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background page-transition grid-bg-subtle">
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
      <Navigation />
      
      {/* Spacer for fixed navigation */}
      <div className="h-20"></div>

      {/* Content */}
      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Ticket className="w-6 h-6 metallic-icon" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Partner <span className="metallic-accent">Discounts</span>
            </h1>
          </div>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Exclusive promo codes and discounts from our trusted trading partners
          </p>
        </div>

        {/* Discounts Grid */}
        {discounts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {discounts.map((discount, index) => (
              <Card 
                key={discount.id} 
                className="metallic-surface shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group card-entrance will-change-transform"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  {/* Logo */}
                  {discount.logo_url && (
                    <div className="mb-6">
                      <img 
                        src={discount.logo_url} 
                        alt={`${discount.partner_name} logo`}
                        className="w-20 h-20 object-contain mx-auto rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  
                  {/* Partner Name */}
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    {discount.partner_name}
                  </h3>

                  {/* Promo Code Display */}
                  <div className="mb-6 p-4 bg-muted/50 rounded-lg border-2 border-dashed border-primary/30 metallic-surface">
                    <p className="text-sm text-muted-foreground mb-2 flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 metallic-icon" />
                      Promo Code:
                    </p>
                    <p className="text-lg font-mono font-bold metallic-accent">{discount.promo_code}</p>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className="w-full metallic-surface border border-primary/30 hover:border-primary/60 bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-glow transition-all duration-300"
                    onClick={() => window.open(discount.affiliate_link, '_blank')}
                  >
                    <span>Use Code {discount.promo_code}</span>
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Gift className="w-16 h-16 text-muted-foreground mx-auto mb-4 metallic-icon" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Discounts Available</h3>
            <p className="text-muted-foreground">
              Check back soon for exclusive partner offers and discounts.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Discounts;
