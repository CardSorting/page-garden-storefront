
-- Create storage bucket for app media
INSERT INTO storage.buckets (id, name, public)
VALUES ('app-media', 'app-media', true);

-- Create storage policies for app media bucket
CREATE POLICY "Anyone can view app media" ON storage.objects
FOR SELECT USING (bucket_id = 'app-media');

CREATE POLICY "Authenticated users can upload app media" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'app-media' AND 
  auth.role() = 'authenticated'
);

CREATE POLICY "Users can update their own app media" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'app-media' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own app media" ON storage.objects
FOR DELETE USING (
  bucket_id = 'app-media' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Add media columns to apps table
ALTER TABLE public.apps 
ADD COLUMN IF NOT EXISTS icon_url TEXT,
ADD COLUMN IF NOT EXISTS screenshots TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS media_urls JSONB DEFAULT '{}';

-- Update existing apps to have empty arrays/objects for new fields
UPDATE public.apps 
SET screenshots = '{}', media_urls = '{}'
WHERE screenshots IS NULL OR media_urls IS NULL;
