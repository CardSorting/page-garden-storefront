
-- Create app_comments table for storing user comments on apps
CREATE TABLE public.app_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  app_id UUID REFERENCES public.apps(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on app_comments table
ALTER TABLE public.app_comments ENABLE ROW LEVEL SECURITY;

-- Create policies for app_comments
CREATE POLICY "Anyone can view comments" ON public.app_comments
  FOR SELECT USING (true);

CREATE POLICY "Users can create their own comments" ON public.app_comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own comments" ON public.app_comments
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comments" ON public.app_comments
  FOR DELETE USING (auth.uid() = user_id);

-- Create trigger for updated_at timestamp
CREATE TRIGGER handle_app_comments_updated_at
  BEFORE UPDATE ON public.app_comments
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
