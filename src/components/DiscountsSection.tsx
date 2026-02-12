import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Gift, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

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
    return null;
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4">
            <Gift className="w-4 h-4 mr-2" />
            Exclusive Prop Firm Discount Codes
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Exclusive Prop Firm <span className="bg-gradient-primary bg-clip-text text-transparent">Discount Codes</span>
          </h2>
        </div>

        {/* Carousel or Centered Single Item */}
        <div className="max-w-5xl mx-auto px-12">
          {discounts.length === 1 ? (
            // Center single item
            <div className="flex justify-center">
              <div className="w-full max-w-[280px]">
                <Card 
                  className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group cursor-pointer h-full"
                  onClick={() => window.open(discounts[0].affiliate_link, '_blank')}
                >
                  <CardContent className="p-4 text-center flex flex-col justify-between h-full min-h-[180px]">
                    <div className="mb-3">
                      {discounts[0].logo_url ? (
                        <img 
                          src={discounts[0].logo_url} 
                          alt={`${discounts[0].partner_name} logo`}
                          className="w-14 h-14 object-contain mx-auto rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                          <span className="text-xl font-bold text-primary">
                            {discounts[0].partner_name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-sm font-bold text-foreground mb-3 line-clamp-2">
                      {discounts[0].partner_name}
                    </h3>

                    <Button 
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-glow transition-all duration-300 w-full text-xs"
                    >
                      Code: {discounts[0].promo_code}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            // Carousel for multiple items
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 3000,
                  stopOnInteraction: true,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {discounts.map((discount) => (
                  <CarouselItem key={discount.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <Card 
                      className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group cursor-pointer h-full"
                      onClick={() => window.open(discount.affiliate_link, '_blank')}
                    >
                      <CardContent className="p-4 text-center flex flex-col justify-between h-full min-h-[180px]">
                        <div className="mb-3">
                          {discount.logo_url ? (
                            <img 
                              src={discount.logo_url} 
                              alt={`${discount.partner_name} logo`}
                              className="w-14 h-14 object-contain mx-auto rounded-lg"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                              <span className="text-xl font-bold text-primary">
                                {discount.partner_name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <h3 className="text-sm font-bold text-foreground mb-3 line-clamp-2">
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
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0" />
              <CarouselNext className="right-0" />
            </Carousel>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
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