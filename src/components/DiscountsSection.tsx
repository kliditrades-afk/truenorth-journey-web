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

        <div className="max-w-5xl mx-auto sm:px-12">
          {discounts.length === 1 ? (
            <div className="flex justify-center">
              <div className="w-full max-w-sm border border-border bg-card p-6 sm:p-8 cursor-pointer" onClick={() => window.open(discounts[0].affiliate_link, '_blank')}>
                <div className="flex items-center gap-4 sm:gap-5">
                  {discounts[0].logo_url ? (
                    <div className="flex-shrink-0 border border-border bg-background p-2">
                      <img src={discounts[0].logo_url} alt={discounts[0].partner_name} className="w-20 h-20 sm:w-24 sm:h-24 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    </div>
                  ) : (
                    <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 border border-border bg-primary/10 flex items-center justify-center">
                      <span className="font-mono text-3xl font-bold text-primary">{discounts[0].partner_name.charAt(0)}</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-mono text-base sm:text-lg font-bold text-foreground uppercase tracking-wider break-words mb-3">{discounts[0].partner_name}</h3>
                    <div className="inline-block border border-dashed border-primary/40 bg-background px-3 py-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Promo Code</p>
                      <p className="font-mono text-base sm:text-lg font-black text-primary break-all">{discounts[0].promo_code}</p>
                    </div>
                  </div>
                </div>
                <Button size="sm" className="mt-5 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider w-full whitespace-normal">
                  Claim Discount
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
                  <CarouselItem key={discount.id} className="pl-4 basis-full xs:basis-1/2 sm:basis-1/2 md:basis-1/3">
                    <div 
                      className="border border-border bg-card p-5 sm:p-6 cursor-pointer h-full flex flex-col"
                      onClick={() => window.open(discount.affiliate_link, '_blank')}
                    >
                      <div className="flex-shrink-0 mx-auto mb-4">
                        {discount.logo_url ? (
                          <div className="border border-border bg-background p-2">
                            <img src={discount.logo_url} alt={discount.partner_name} className="w-20 h-20 sm:w-24 sm:h-24 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                          </div>
                        ) : (
                          <div className="w-20 h-20 sm:w-24 sm:h-24 border border-border bg-primary/10 flex items-center justify-center">
                            <span className="font-mono text-3xl font-bold text-primary">{discount.partner_name.charAt(0)}</span>
                          </div>
                        )}
                      </div>
                      <h3 className="font-mono text-sm sm:text-base font-bold text-foreground uppercase tracking-wider text-center break-words mb-3 line-clamp-2">{discount.partner_name}</h3>
                      <div className="mt-auto">
                        <div className="border border-dashed border-primary/40 bg-background px-3 py-2 text-center mb-3">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Promo Code</p>
                          <p className="font-mono text-base sm:text-lg font-black text-primary break-all">{discount.promo_code}</p>
                        </div>
                        <Button size="sm" className="bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider w-full whitespace-normal">
                          Claim Discount
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* Nav arrows hidden until we have enough discounts to warrant them */}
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
