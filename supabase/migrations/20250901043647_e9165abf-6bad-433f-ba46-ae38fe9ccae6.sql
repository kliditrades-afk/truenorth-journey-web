-- Create discounts table
CREATE TABLE public.discounts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  partner_name TEXT NOT NULL,
  logo_url TEXT,
  affiliate_link TEXT NOT NULL,
  promo_code TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.discounts ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Anyone can view discounts" 
ON public.discounts 
FOR SELECT 
USING (true);

-- Create prop reviews table
CREATE TABLE public.prop_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  prop_firm_name TEXT NOT NULL,
  logo_url TEXT,
  rank INTEGER NOT NULL CHECK (rank >= 1 AND rank <= 5),
  review TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.prop_reviews ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Anyone can view prop reviews" 
ON public.prop_reviews 
FOR SELECT 
USING (true);

-- Create trigger for automatic timestamp updates on discounts
CREATE TRIGGER update_discounts_updated_at
BEFORE UPDATE ON public.discounts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for automatic timestamp updates on prop_reviews
CREATE TRIGGER update_prop_reviews_updated_at
BEFORE UPDATE ON public.prop_reviews
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();