-- Fix security warnings from database linter
-- This migration addresses function search_path mutable warnings and provides auth configuration guidance

-- 1. Fix function search_path mutable warnings by adding SECURITY DEFINER and SET search_path

-- Fix update_notifications_updated_at function
CREATE OR REPLACE FUNCTION public.update_notifications_updated_at()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Fix update_profile_flag_counts function
CREATE OR REPLACE FUNCTION public.update_profile_flag_counts()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- Fix update_follow_counts function
CREATE OR REPLACE FUNCTION public.update_follow_counts()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update following count for follower
  UPDATE public.profiles 
  SET following_count = (
    SELECT COUNT(*) 
    FROM public.user_follows 
    WHERE follower_id = COALESCE(NEW.follower_id, OLD.follower_id)
  )
  WHERE id = COALESCE(NEW.follower_id, OLD.follower_id);
  
  -- Update follower count for the person being followed
  UPDATE public.profiles 
  SET follower_count = (
    SELECT COUNT(*) 
    FROM public.user_follows 
    WHERE following_id = COALESCE(NEW.following_id, OLD.following_id)
  )
  WHERE id = COALESCE(NEW.following_id, OLD.following_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$;

-- Fix update_comment_vote_counts function
CREATE OR REPLACE FUNCTION public.update_comment_vote_counts()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- Fix has_role function (already has SECURITY DEFINER, but add SET search_path)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
    AND role = _role
  )
$$;

-- Fix get_user_roles function (already has SECURITY DEFINER, but add SET search_path)
CREATE OR REPLACE FUNCTION public.get_user_roles(_user_id UUID)
RETURNS SETOF app_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
$$;

-- Fix update_comment_flag_counts function
CREATE OR REPLACE FUNCTION public.update_comment_flag_counts()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- Fix update_review_flag_counts function
CREATE OR REPLACE FUNCTION public.update_review_flag_counts()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- Fix update_conversation_on_message function
CREATE OR REPLACE FUNCTION public.update_conversation_on_message()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  conv_user1_id UUID;
  conv_user2_id UUID;
  conversation_id UUID;
BEGIN
  -- Determine user1 and user2 (user1 should be the smaller UUID)
  IF NEW.sender_id < NEW.recipient_id THEN
    conv_user1_id := NEW.sender_id;
    conv_user2_id := NEW.recipient_id;
  ELSE
    conv_user1_id := NEW.recipient_id;
    conv_user2_id := NEW.sender_id;
  END IF;

  -- Insert or update conversation
  INSERT INTO public.message_conversations (
    user1_id, 
    user2_id, 
    last_message_id, 
    last_message_at,
    user1_unread_count,
    user2_unread_count
  )
  VALUES (
    conv_user1_id,
    conv_user2_id,
    NEW.id,
    NEW.created_at,
    CASE WHEN NEW.recipient_id = conv_user1_id THEN 1 ELSE 0 END,
    CASE WHEN NEW.recipient_id = conv_user2_id THEN 1 ELSE 0 END
  )
  ON CONFLICT (user1_id, user2_id)
  DO UPDATE SET
    last_message_id = NEW.id,
    last_message_at = NEW.created_at,
    user1_unread_count = CASE 
      WHEN NEW.recipient_id = message_conversations.user1_id 
      THEN message_conversations.user1_unread_count + 1 
      ELSE message_conversations.user1_unread_count 
    END,
    user2_unread_count = CASE 
      WHEN NEW.recipient_id = message_conversations.user2_id 
      THEN message_conversations.user2_unread_count + 1 
      ELSE message_conversations.user2_unread_count 
    END,
    updated_at = now();

  RETURN NEW;
END;
$$;

-- Fix mark_messages_as_read function (already has SECURITY DEFINER, but add SET search_path)
CREATE OR REPLACE FUNCTION public.mark_messages_as_read(conversation_user_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update unread count for the current user in the conversation
  UPDATE public.message_conversations
  SET 
    user1_unread_count = CASE WHEN user1_id = auth.uid() THEN 0 ELSE user1_unread_count END,
    user2_unread_count = CASE WHEN user2_id = auth.uid() THEN 0 ELSE user2_unread_count END,
    updated_at = now()
  WHERE (user1_id = auth.uid() AND user2_id = conversation_user_id)
     OR (user2_id = auth.uid() AND user1_id = conversation_user_id);
     
  -- Mark messages as read
  UPDATE public.direct_messages
  SET is_read = true
  WHERE recipient_id = auth.uid() 
    AND sender_id = conversation_user_id
    AND is_read = false;
END;
$$;

-- Fix update_app_metrics function
CREATE OR REPLACE FUNCTION public.update_app_metrics()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- Fix update_review_metrics function
CREATE OR REPLACE FUNCTION public.update_review_metrics()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;

-- 2. Comments for Auth Configuration Issues
-- These need to be fixed in the Supabase Dashboard Auth settings:

/*
AUTH CONFIGURATION FIXES NEEDED:

1. OTP Long Expiry Warning:
   - Go to Supabase Dashboard > Authentication > Settings
   - Under "Email" provider settings
   - Set "OTP expiry" to 3600 seconds (1 hour) or less
   - Currently it's set to more than 1 hour which is a security risk

2. Leaked Password Protection:
   - Go to Supabase Dashboard > Authentication > Settings  
   - Under "Password Protection" section
   - Enable "Leaked password protection"
   - This will check passwords against HaveIBeenPwned.org database

These settings cannot be changed via SQL migrations and must be configured
through the Supabase Dashboard interface.
*/

-- Add a comment to track this migration
COMMENT ON SCHEMA public IS 'Security fixes applied: function search_path mutable warnings resolved. Auth settings require manual dashboard configuration.';
