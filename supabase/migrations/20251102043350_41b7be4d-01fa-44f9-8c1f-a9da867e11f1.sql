-- Add challenge_account_spend column to certificates table
ALTER TABLE public.certificates 
ADD COLUMN challenge_account_spend numeric;