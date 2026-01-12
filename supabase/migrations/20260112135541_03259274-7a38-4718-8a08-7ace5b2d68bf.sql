-- Drop the existing check constraint on status column
ALTER TABLE public.certificates DROP CONSTRAINT IF EXISTS certificates_status_check;

-- Add new check constraint with 'under_process' included
ALTER TABLE public.certificates 
ADD CONSTRAINT certificates_status_check 
CHECK (status IN ('active', 'withdrawn', 'lost', 'under_process'));