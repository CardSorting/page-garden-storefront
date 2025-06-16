
-- Add new metrics columns to the apps table
ALTER TABLE public.apps 
ADD COLUMN view_count INTEGER DEFAULT 0,
ADD COLUMN like_count INTEGER DEFAULT 0,
ADD COLUMN bookmark_count INTEGER DEFAULT 0,
ADD COLUMN review_count INTEGER DEFAULT 0;

-- Create a table for tracking user interactions (likes, bookmarks, etc.)
CREATE TABLE public.app_interactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  app_id UUID REFERENCES public.apps(id) ON DELETE CASCADE,
  interaction_type TEXT NOT NULL CHECK (interaction_type IN ('like', 'bookmark', 'view')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, app_id, interaction_type)
);

-- Enable RLS on app_interactions table
ALTER TABLE public.app_interactions ENABLE ROW LEVEL SECURITY;

-- Create policies for app_interactions
CREATE POLICY "Anyone can view interactions" ON public.app_interactions
  FOR SELECT USING (true);

CREATE POLICY "Users can create their own interactions" ON public.app_interactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own interactions" ON public.app_interactions
  FOR DELETE USING (auth.uid() = user_id);

-- Create function to update app metrics when interactions change
CREATE OR REPLACE FUNCTION update_app_metrics()
RETURNS TRIGGER AS $$
BEGIN
  -- Update like count
  UPDATE public.apps 
  SET like_count = (
    SELECT COUNT(*) 
    FROM public.app_interactions 
    WHERE app_id = COALESCE(NEW.app_id, OLD.app_id) 
    AND interaction_type = 'like'
  )
  WHERE id = COALESCE(NEW.app_id, OLD.app_id);
  
  -- Update bookmark count
  UPDATE public.apps 
  SET bookmark_count = (
    SELECT COUNT(*) 
    FROM public.app_interactions 
    WHERE app_id = COALESCE(NEW.app_id, OLD.app_id) 
    AND interaction_type = 'bookmark'
  )
  WHERE id = COALESCE(NEW.app_id, OLD.app_id);
  
  -- Update view count
  UPDATE public.apps 
  SET view_count = (
    SELECT COUNT(*) 
    FROM public.app_interactions 
    WHERE app_id = COALESCE(NEW.app_id, OLD.app_id) 
    AND interaction_type = 'view'
  )
  WHERE id = COALESCE(NEW.app_id, OLD.app_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update metrics
CREATE TRIGGER update_app_metrics_trigger
  AFTER INSERT OR DELETE ON public.app_interactions
  FOR EACH ROW
  EXECUTE FUNCTION update_app_metrics();
