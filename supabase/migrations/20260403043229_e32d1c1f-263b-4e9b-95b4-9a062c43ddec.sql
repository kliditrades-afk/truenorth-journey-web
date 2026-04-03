-- Create phase_type enum
CREATE TYPE public.phase_type AS ENUM ('challenge', 'funded');

-- Add phase_type column to certificates table with default 'funded' for existing data
ALTER TABLE public.certificates 
ADD COLUMN phase_type public.phase_type NOT NULL DEFAULT 'funded';