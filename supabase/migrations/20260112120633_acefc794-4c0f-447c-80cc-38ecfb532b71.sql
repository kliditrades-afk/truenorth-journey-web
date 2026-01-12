-- Add INSERT policy for certificates table to allow inserting records
-- This allows the system or authenticated users to insert certificates including 'under_process' status
CREATE POLICY "System can insert certificates"
ON public.certificates
FOR INSERT
WITH CHECK (true);

-- Add UPDATE policy so status can be changed from 'under_process' to other statuses
CREATE POLICY "System can update certificates"
ON public.certificates
FOR UPDATE
USING (true)
WITH CHECK (true);