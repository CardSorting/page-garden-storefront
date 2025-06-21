
-- Create user_flags table for flagging profiles
CREATE TABLE public.user_flags (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  flagged_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  flagger_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('spam', 'harassment', 'inappropriate_content', 'fake_profile', 'other')),
  details TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'dismissed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(flagged_user_id, flagger_id)
);

-- Create user_blocks table for blocking users
CREATE TABLE public.user_blocks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  blocker_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  blocked_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(blocker_id, blocked_user_id),
  CHECK (blocker_id != blocked_user_id)
);

-- Enable RLS on both tables
ALTER TABLE public.user_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_blocks ENABLE ROW LEVEL SECURITY;

-- RLS policies for user_flags
CREATE POLICY "Users can view flags they created" 
  ON public.user_flags 
  FOR SELECT 
  USING (auth.uid() = flagger_id);

CREATE POLICY "Users can create flags" 
  ON public.user_flags 
  FOR INSERT 
  WITH CHECK (auth.uid() = flagger_id);

CREATE POLICY "Admins can view all flags" 
  ON public.user_flags 
  FOR ALL 
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS policies for user_blocks
CREATE POLICY "Users can view their own blocks" 
  ON public.user_blocks 
  FOR SELECT 
  USING (auth.uid() = blocker_id);

CREATE POLICY "Users can create blocks" 
  ON public.user_blocks 
  FOR INSERT 
  WITH CHECK (auth.uid() = blocker_id);

CREATE POLICY "Users can delete their own blocks" 
  ON public.user_blocks 
  FOR DELETE 
  USING (auth.uid() = blocker_id);

-- Create indexes for better performance
CREATE INDEX idx_user_flags_flagged_user_id ON public.user_flags(flagged_user_id);
CREATE INDEX idx_user_flags_flagger_id ON public.user_flags(flagger_id);
CREATE INDEX idx_user_blocks_blocker_id ON public.user_blocks(blocker_id);
CREATE INDEX idx_user_blocks_blocked_user_id ON public.user_blocks(blocked_user_id);

-- Add flag_count to profiles table
ALTER TABLE public.profiles ADD COLUMN flag_count INTEGER DEFAULT 0;

-- Function to update flag counts
CREATE OR REPLACE FUNCTION update_profile_flag_counts()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.profiles 
  SET flag_count = (
    SELECT COUNT(*) 
    FROM public.user_flags 
    WHERE flagged_user_id = COALESCE(NEW.flagged_user_id, OLD.flagged_user_id)
    AND status = 'pending'
  )
  WHERE id = COALESCE(NEW.flagged_user_id, OLD.flagged_user_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create trigger for flag count updates
CREATE TRIGGER user_flags_count_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.user_flags
  FOR EACH ROW
  EXECUTE FUNCTION update_profile_flag_counts();
