-- Add detailed rating columns and timing information to prop_reviews
ALTER TABLE public.prop_reviews
ADD COLUMN spreads_rating integer CHECK (spreads_rating >= 1 AND spreads_rating <= 5),
ADD COLUMN execution_speed_rating integer CHECK (execution_speed_rating >= 1 AND execution_speed_rating <= 5),
ADD COLUMN slippage_rating integer CHECK (slippage_rating >= 1 AND slippage_rating <= 5),
ADD COLUMN customer_support_rating integer CHECK (customer_support_rating >= 1 AND customer_support_rating <= 5),
ADD COLUMN payout_speed_rating integer CHECK (payout_speed_rating >= 1 AND payout_speed_rating <= 5),
ADD COLUMN rules_rating integer CHECK (rules_rating >= 1 AND rules_rating <= 5),
ADD COLUMN overall_rating numeric,
ADD COLUMN payout_processing_days integer,
ADD COLUMN account_allocation_hours integer,
ADD COLUMN affiliate_link text;

-- Update overall_rating based on detailed ratings
UPDATE public.prop_reviews
SET overall_rating = (
  COALESCE(spreads_rating, 0) + 
  COALESCE(execution_speed_rating, 0) + 
  COALESCE(slippage_rating, 0) + 
  COALESCE(customer_support_rating, 0) + 
  COALESCE(payout_speed_rating, 0) + 
  COALESCE(rules_rating, 0)
) / 6.0
WHERE spreads_rating IS NOT NULL;