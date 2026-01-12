-- Add 'under_process' as a valid status value
-- The status column is text so no migration needed for values
-- This comment documents the new valid statuses: 'active', 'lost', 'withdrawn', 'under_process'

-- Add a comment to document the valid status values
COMMENT ON COLUMN public.certificates.status IS 'Valid values: active, lost, withdrawn, under_process. under_process items show in Challenge Spend but not in Achievements until converted.';