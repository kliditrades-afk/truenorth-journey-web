import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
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

  if (loading) return null;

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Save on Your Next Challenge</span>
          <h2 className="text-foreground mt-2 mb-4">
            Exclusive Prop Firm <span className="metallic-accent">Discount Codes</span>
          </h2>
          <div className="w-16 h-[0.5px] bg-primary" />
        </div>

        <div className="max-w-5xl mx-auto px-12">
          {discounts.length === 1 ? (
            <div className="flex justify-center">
              <div className="w-full max-w-[280px] border border-border bg-card p-6 text-center cursor-pointer" onClick={() => window.open(discounts[0].affiliate_link, '_blank')}>
                {discounts[0].logo_url && (
                  <img src={discounts[0].logo_url} alt={discounts[0].partner_name} className="w-14 h-14 object-contain mx-auto mb-3" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                )}
                <h3 className="font-mono text-sm font-bold text-foreground mb-3">{discounts[0].partner_name}</h3>
                <Button size="sm" className="bg-primary text-primary-foreground font-mono text-xs w-full">
                  Code: {discounts[0].promo_code}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          ) : (
            <Carousel
              opts={{ align: "start", loop: true }}
              plugins={[Autoplay({ delay: 3000, stopOnInteraction: true }) as any]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {discounts.map((discount) => (
                  <CarouselItem key={discount.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <div 
                      className="border border-border bg-card p-4 text-center cursor-pointer h-full flex flex-col justify-between min-h-[180px]"
                      onClick={() => window.open(discount.affiliate_link, '_blank')}
                    >
                      <div className="mb-3">
                        {discount.logo_url ? (
                          <img src={discount.logo_url} alt={discount.partner_name} className="w-14 h-14 object-contain mx-auto" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        ) : (
                          <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mx-auto">
                            <span className="font-mono text-xl font-bold text-primary">{discount.partner_name.charAt(0)}</span>
                          </div>
                        )}
                      </div>
                      <h3 className="font-mono text-xs font-bold text-foreground mb-3 line-clamp-2">{discount.partner_name}</h3>
                      <Button size="sm" className="bg-primary text-primary-foreground font-mono text-[10px] w-full">
                        Code: {discount.promo_code}
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0" />
              <CarouselNext className="right-0" />
            </Carousel>
          )}
        </div>

        <div className="text-center mt-8">
          <Link to="/discounts">
            <Button variant="outline" size="sm" className="font-mono text-xs uppercase tracking-wider border border-border">
              View All Discounts
              <ArrowRight className="w-3 h-3 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DiscountsSection;
