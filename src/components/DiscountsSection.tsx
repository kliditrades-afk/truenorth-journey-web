import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Gift, ExternalLink, Crown } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Autoplay from "embla-carousel-autoplay";
import goldenPassBanner from "@/assets/banners/trading-pit-golden-pass-1080x1920.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Discount {
  id: string;
  partner_name: string;
  logo_url?: string;
  affiliate_link: string;
  promo_code: string;
}

export const DiscountsSection = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const goldenPassLink = "https://affiliate.thetradingpit.com/visit/?bta=35884&nci=5911";

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const { data, error } = await supabase
          .from('discounts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6);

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
    return null;
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4">
            <Gift className="w-4 h-4 mr-2" />
            Exclusive Offers
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Partner <span className="bg-gradient-primary bg-clip-text text-transparent">Deals</span>
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {/* Golden Pass - Featured Card (spans 2 rows) */}
          <div className="col-span-2 row-span-2">
            <a 
              href={goldenPassLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative group h-full"
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-yellow-500/20 via-yellow-600/10 to-transparent rounded-2xl blur-lg" />
              <div className="relative bg-card/50 backdrop-blur-sm border border-yellow-500/20 rounded-xl p-4 shadow-xl overflow-hidden h-full flex flex-col">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-3 w-fit">
                  <Crown className="w-3 h-3 text-yellow-500" />
                  <span className="text-xs font-medium text-yellow-500">Premium Offer</span>
                </div>
                
                <div className="overflow-hidden rounded-lg border-2 border-yellow-500/20 shadow-lg transition-all duration-300 group-hover:border-yellow-500/50 group-hover:shadow-yellow-500/20 flex-1">
                  <img 
                    src={goldenPassBanner} 
                    alt="The Trading Pit - Golden Pass"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                
                <div className="mt-3 flex items-center justify-center">
                  <span className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black font-semibold rounded-full shadow-lg text-sm group-hover:bg-yellow-400 transition-colors">
                    <Crown className="w-3 h-3" />
                    Get Golden Pass
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </a>
          </div>

          {/* Discount Cards */}
          {discounts.slice(0, 4).map((discount) => (
            <Card 
              key={discount.id} 
              className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
              onClick={() => window.open(discount.affiliate_link, '_blank')}
            >
              <CardContent className="p-4 text-center flex flex-col justify-between h-full">
                <div className="mb-3">
                  {discount.logo_url ? (
                    <img 
                      src={discount.logo_url} 
                      alt={`${discount.partner_name} logo`}
                      className="w-12 h-12 object-contain mx-auto rounded-lg"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                      <span className="text-lg font-bold text-primary">
                        {discount.partner_name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                
                <h3 className="text-sm font-bold text-foreground mb-3">
                  {discount.partner_name}
                </h3>

                <Button 
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-glow transition-all duration-300 w-full text-xs"
                >
                  Code: {discount.promo_code}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-6">
          <Link to="/discounts">
            <Button 
              variant="outline" 
              size="sm"
              className="glass-morphism hover:shadow-glow transition-all duration-300 group"
            >
              View All Discounts
              <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DiscountsSection;
