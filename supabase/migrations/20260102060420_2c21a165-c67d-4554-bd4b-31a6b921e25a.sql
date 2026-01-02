-- Add payout processing time column to certificates table
ALTER TABLE public.certificates 
ADD COLUMN payout_processing_hours integer NULL;