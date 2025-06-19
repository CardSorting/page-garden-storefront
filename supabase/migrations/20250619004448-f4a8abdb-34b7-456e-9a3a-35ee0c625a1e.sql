
-- Add moderation fields to app_comments table
ALTER TABLE public.app_comments 
ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS deleted_by UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS is_flagged BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS flag_count INTEGER DEFAULT 0;

-- Add moderation fields to reviews table
ALTER TABLE public.reviews 
ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS deleted_by UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS is_flagged BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS flag_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'));

-- Create comment flags table
CREATE TABLE IF NOT EXISTS public.comment_flags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  comment_id UUID REFERENCES public.app_comments(id) ON DELETE CASCADE NOT NULL,
  flagger_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(comment_id, flagger_id)
);

-- Create review flags table
CREATE TABLE IF NOT EXISTS public.review_flags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  review_id UUID REFERENCES public.reviews(id) ON DELETE CASCADE NOT NULL,
  flagger_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(review_id, flagger_id)
);

-- Enable RLS on new tables
ALTER TABLE public.comment_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_flags ENABLE ROW LEVEL SECURITY;

-- Create policies for comment_flags
CREATE POLICY "Users can view comment flags" ON public.comment_flags
  FOR SELECT USING (true);

CREATE POLICY "Users can create comment flags" ON public.comment_flags
  FOR INSERT WITH CHECK (auth.uid() = flagger_id);

-- Create policies for review_flags
CREATE POLICY "Users can view review flags" ON public.review_flags
  FOR SELECT USING (true);

CREATE POLICY "Users can create review flags" ON public.review_flags
  FOR INSERT WITH CHECK (auth.uid() = flagger_id);

-- Function to update comment flag counts
CREATE OR REPLACE FUNCTION public.update_comment_flag_counts()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.app_comments 
  SET flag_count = (
    SELECT COUNT(*) 
    FROM public.comment_flags 
    WHERE comment_id = COALESCE(NEW.comment_id, OLD.comment_id)
  ),
  is_flagged = (
    SELECT COUNT(*) > 0
    FROM public.comment_flags 
    WHERE comment_id = COALESCE(NEW.comment_id, OLD.comment_id)
  )
  WHERE id = COALESCE(NEW.comment_id, OLD.comment_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Function to update review flag counts
CREATE OR REPLACE FUNCTION public.update_review_flag_counts()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.reviews 
  SET flag_count = (
    SELECT COUNT(*) 
    FROM public.review_flags 
    WHERE review_id = COALESCE(NEW.review_id, OLD.review_id)
  ),
  is_flagged = (
    SELECT COUNT(*) > 0
    FROM public.review_flags 
    WHERE review_id = COALESCE(NEW.review_id, OLD.review_id)
  )
  WHERE id = COALESCE(NEW.review_id, OLD.review_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers for flag count updates
CREATE TRIGGER update_comment_flag_counts_trigger
  AFTER INSERT OR DELETE ON public.comment_flags
  FOR EACH ROW
  EXECUTE FUNCTION public.update_comment_flag_counts();

CREATE TRIGGER update_review_flag_counts_trigger
  AFTER INSERT OR DELETE ON public.review_flags
  FOR EACH ROW
  EXECUTE FUNCTION public.update_review_flag_counts();

-- Admin policies for moderation actions (only admins can moderate)
CREATE POLICY "Admins can update comment moderation status" ON public.app_comments
  FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update review moderation status" ON public.reviews
  FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));
