
-- Create a table for direct messages between users
CREATE TABLE public.direct_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'file')),
  attachment_url TEXT,
  is_read BOOLEAN DEFAULT false,
  is_deleted_by_sender BOOLEAN DEFAULT false,
  is_deleted_by_recipient BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Prevent users from messaging themselves
  CONSTRAINT no_self_messaging CHECK (sender_id != recipient_id)
);

-- Create a table for message conversations (to track last message, unread counts, etc.)
CREATE TABLE public.message_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user1_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  user2_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  last_message_id UUID REFERENCES public.direct_messages(id),
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  user1_unread_count INTEGER DEFAULT 0,
  user2_unread_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Ensure user1_id is always less than user2_id for consistency
  CONSTRAINT ordered_users CHECK (user1_id < user2_id),
  -- Unique constraint to prevent duplicate conversations
  CONSTRAINT unique_conversation UNIQUE (user1_id, user2_id)
);

-- Add Row Level Security (RLS) policies for direct_messages
ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;

-- Users can view messages they sent or received
CREATE POLICY "Users can view their own messages" 
  ON public.direct_messages 
  FOR SELECT 
  USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- Users can send messages
CREATE POLICY "Users can send messages" 
  ON public.direct_messages 
  FOR INSERT 
  WITH CHECK (auth.uid() = sender_id);

-- Users can update their own messages (for editing/deleting)
CREATE POLICY "Users can update their own messages" 
  ON public.direct_messages 
  FOR UPDATE 
  USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

-- Add RLS policies for message_conversations
ALTER TABLE public.message_conversations ENABLE ROW LEVEL SECURITY;

-- Users can view conversations they're part of
CREATE POLICY "Users can view their conversations" 
  ON public.message_conversations 
  FOR SELECT 
  USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Users can create conversations they're part of
CREATE POLICY "Users can create conversations" 
  ON public.message_conversations 
  FOR INSERT 
  WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Users can update conversations they're part of
CREATE POLICY "Users can update conversations" 
  ON public.message_conversations 
  FOR UPDATE 
  USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Create function to update conversation when new message is sent
CREATE OR REPLACE FUNCTION public.update_conversation_on_message()
RETURNS TRIGGER
LANGUAGE plpgsql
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

-- Create trigger to update conversation when message is sent
CREATE TRIGGER update_conversation_trigger
  AFTER INSERT ON public.direct_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_conversation_on_message();

-- Create function to mark messages as read
CREATE OR REPLACE FUNCTION public.mark_messages_as_read(conversation_user_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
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

-- Enable realtime for direct messages and conversations
ALTER TABLE public.direct_messages REPLICA IDENTITY FULL;
ALTER TABLE public.message_conversations REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER publication supabase_realtime ADD TABLE public.direct_messages;
ALTER publication supabase_realtime ADD TABLE public.message_conversations;
