import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Gift, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Autoplay from "embla-carousel-autoplay";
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

export const DiscountsCarousel = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const { data, error } = await supabase
          .from('discounts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6); // Limit for carousel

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

  if (loading || discounts.length === 0) {
    return null; // Don't show section if no discounts
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Gift className="w-4 h-4 mr-2" />
            Exclusive Offers
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Exclusive Partner <span className="bg-gradient-primary bg-clip-text text-transparent">Discounts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Take advantage of these special offers from our trusted trading partners
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <Carousel
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: true,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {discounts.map((discount) => (
                <CarouselItem key={discount.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group cursor-pointer h-full">
                    <CardContent className="p-6 text-center flex flex-col justify-between h-full">
                      {/* Logo */}
                      <div className="mb-4">
                        {discount.logo_url ? (
                          <img 
                            src={discount.logo_url} 
                            alt={`${discount.partner_name} logo`}
                            className="w-16 h-16 object-contain mx-auto rounded-lg"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                            <span className="text-xl font-bold text-primary">
                              {discount.partner_name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* Partner Name */}
                      <h3 className="text-lg font-bold text-foreground mb-4">
                        {discount.partner_name}
                      </h3>

                      {/* CTA Button */}
                      <Button 
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-glow transition-all duration-300 w-full"
                        onClick={() => window.open(discount.affiliate_link, '_blank')}
                      >
                        <span className="text-xs">Use Code {discount.promo_code}</span>
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link to="/discounts">
            <Button 
              variant="outline" 
              size="lg"
              className="glass-morphism hover:shadow-glow transition-all duration-300 group"
            >
              View All Discounts
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};