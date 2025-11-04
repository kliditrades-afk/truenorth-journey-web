-- Create bad_prop_rules table
CREATE TABLE public.bad_prop_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  firm_name TEXT NOT NULL,
  firm_logo TEXT,
  bad_rule TEXT NOT NULL,
  disadvantage TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bad_prop_rules ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Anyone can view bad prop rules"
ON public.bad_prop_rules
FOR SELECT
USING (true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_bad_prop_rules_updated_at
BEFORE UPDATE ON public.bad_prop_rules
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();