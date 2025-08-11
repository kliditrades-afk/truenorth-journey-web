-- Add image_url column to certificates table for direct image links
ALTER TABLE public.certificates 
ADD COLUMN image_url TEXT;

-- Add columns for tracking financial metrics
ALTER TABLE public.certificates 
ADD COLUMN capital_allocation DECIMAL(15,2),
ADD COLUMN payout_amount DECIMAL(15,2);

-- Update existing certificates to have some sample data
UPDATE public.certificates 
SET 
  capital_allocation = CASE 
    WHEN certificate_type = 'funding' THEN 100000.00
    WHEN certificate_type = 'payout' THEN 50000.00
    ELSE 25000.00
  END,
  payout_amount = CASE 
    WHEN certificate_type = 'payout' THEN 5000.00
    ELSE 0.00
  END
WHERE capital_allocation IS NULL;