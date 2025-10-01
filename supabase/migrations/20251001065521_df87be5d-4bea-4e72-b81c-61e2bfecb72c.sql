-- Add status field to certificates table to track allocation status
ALTER TABLE public.certificates 
ADD COLUMN status text NOT NULL DEFAULT 'active';

-- Add check constraint for valid status values
ALTER TABLE public.certificates
ADD CONSTRAINT certificates_status_check 
CHECK (status IN ('active', 'lost', 'withdrawn'));

-- Add index for better performance when filtering by status
CREATE INDEX idx_certificates_status ON public.certificates(status);

-- Add comment for documentation
COMMENT ON COLUMN public.certificates.status IS 'Status of the capital allocation: active, lost, or withdrawn';