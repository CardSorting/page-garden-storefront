
-- Create a reviews table for storing user reviews
CREATE TABLE public.reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  app_id UUID REFERENCES public.apps(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, app_id)
);

-- Enable RLS on reviews table
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Create policies for reviews
CREATE POLICY "Anyone can view reviews" ON public.reviews
  FOR SELECT USING (true);

CREATE POLICY "Users can create their own reviews" ON public.reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reviews" ON public.reviews
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own reviews" ON public.reviews
  FOR DELETE USING (auth.uid() = user_id);

-- Update the existing update_app_metrics function to include review count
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

-- Create function to update review count
CREATE OR REPLACE FUNCTION update_review_metrics()
RETURNS TRIGGER AS $$
BEGIN
  -- Update review count
  UPDATE public.apps 
  SET review_count = (
    SELECT COUNT(*) 
    FROM public.reviews 
    WHERE app_id = COALESCE(NEW.app_id, OLD.app_id)
  )
  WHERE id = COALESCE(NEW.app_id, OLD.app_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update review metrics
CREATE TRIGGER update_review_metrics_trigger
  AFTER INSERT OR DELETE OR UPDATE ON public.reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_review_metrics();
