
-- Create a table for comment votes
CREATE TABLE public.comment_votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  comment_id UUID REFERENCES public.app_comments(id) ON DELETE CASCADE NOT NULL,
  vote_type TEXT NOT NULL CHECK (vote_type IN ('upvote', 'downvote')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, comment_id)
);

-- Enable RLS on comment_votes table
ALTER TABLE public.comment_votes ENABLE ROW LEVEL SECURITY;

-- Create policies for comment_votes
CREATE POLICY "Anyone can view comment votes" ON public.comment_votes
  FOR SELECT USING (true);

CREATE POLICY "Users can create their own votes" ON public.comment_votes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own votes" ON public.comment_votes
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own votes" ON public.comment_votes
  FOR DELETE USING (auth.uid() = user_id);

-- Add vote count columns to app_comments table
ALTER TABLE public.app_comments 
ADD COLUMN upvote_count INTEGER DEFAULT 0,
ADD COLUMN downvote_count INTEGER DEFAULT 0;

-- Create function to update comment vote counts
CREATE OR REPLACE FUNCTION public.update_comment_vote_counts()
RETURNS TRIGGER AS $$
BEGIN
  -- Update upvote count
  UPDATE public.app_comments 
  SET upvote_count = (
    SELECT COUNT(*) 
    FROM public.comment_votes 
    WHERE comment_id = COALESCE(NEW.comment_id, OLD.comment_id) 
    AND vote_type = 'upvote'
  )
  WHERE id = COALESCE(NEW.comment_id, OLD.comment_id);
  
  -- Update downvote count
  UPDATE public.app_comments 
  SET downvote_count = (
    SELECT COUNT(*) 
    FROM public.comment_votes 
    WHERE comment_id = COALESCE(NEW.comment_id, OLD.comment_id) 
    AND vote_type = 'downvote'
  )
  WHERE id = COALESCE(NEW.comment_id, OLD.comment_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update vote counts
CREATE TRIGGER update_comment_vote_counts_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.comment_votes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_comment_vote_counts();

-- Create trigger for updated_at timestamp on comment_votes
CREATE TRIGGER handle_comment_votes_updated_at
  BEFORE UPDATE ON public.comment_votes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
