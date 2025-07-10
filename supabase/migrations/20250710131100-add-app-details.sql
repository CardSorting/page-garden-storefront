-- Add long_description and data_safety columns to the apps table
ALTER TABLE public.apps
ADD COLUMN long_description TEXT,
ADD COLUMN data_safety JSONB;
