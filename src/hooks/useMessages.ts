
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';

export interface DirectMessage {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  message_type: 'text' | 'image' | 'file';
  attachment_url?: string;
  is_read: boolean;
  is_deleted_by_sender: boolean;
  is_deleted_by_recipient: boolean;
  created_at: string;
  updated_at: string;
}

export interface MessageConversation {
  id: string;
  user1_id: string;
  user2_id: string;
  last_message_id?: string;
  last_message_at?: string;
  user1_unread_count: number;
  user2_unread_count: number;
  created_at: string;
  updated_at: string;
  last_message?: DirectMessage;
  other_user?: {
    id: string;
    full_name?: string;
    username?: string;
    avatar_url?: string;
  };
}

export const useMessages = (recipientId?: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get messages for a specific conversation
  const { data: messages = [], isLoading: messagesLoading } = useQuery({
    queryKey: ['messages', user?.id, recipientId],
    queryFn: async (): Promise<DirectMessage[]> => {
      if (!user?.id || !recipientId) return [];

      const { data, error } = await supabase
        .from('direct_messages')
        .select('*')
        .or(`and(sender_id.eq.${user.id},recipient_id.eq.${recipientId}),and(sender_id.eq.${recipientId},recipient_id.eq.${user.id})`)
        .order('created_at', { ascending: true });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.id && !!recipientId
  });

  // Get all conversations for the current user
  const { data: conversations = [], isLoading: conversationsLoading } = useQuery({
    queryKey: ['conversations', user?.id],
    queryFn: async (): Promise<MessageConversation[]> => {
      if (!user?.id) return [];

      const { data: convos, error } = await supabase
        .from('message_conversations')
        .select(`
          *,
          last_message:direct_messages(*)
        `)
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .order('last_message_at', { ascending: false });

      if (error) throw error;

      // Get profile info for other users in conversations
      const otherUserIds = convos?.map(convo => 
        convo.user1_id === user.id ? convo.user2_id : convo.user1_id
      ) || [];

      if (otherUserIds.length === 0) return [];

      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .in('id', otherUserIds);

      return convos?.map(convo => ({
        ...convo,
        other_user: profiles?.find(profile => 
          profile.id === (convo.user1_id === user.id ? convo.user2_id : convo.user1_id)
        )
      })) || [];
    },
    enabled: !!user?.id
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ recipientId, content, messageType = 'text', attachmentUrl }: {
      recipientId: string;
      content: string;
      messageType?: 'text' | 'image' | 'file';
      attachmentUrl?: string;
    }) => {
      if (!user?.id) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('direct_messages')
        .insert({
          sender_id: user.id,
          recipient_id: recipientId,
          content,
          message_type: messageType,
          attachment_url: attachmentUrl
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    }
  });

  // Mark messages as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: async (conversationUserId: string) => {
      const { error } = await supabase.rpc('mark_messages_as_read', {
        conversation_user_id: conversationUserId
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    }
  });

  // Set up real-time subscriptions
  useEffect(() => {
    if (!user?.id) return;

    const messageChannel = supabase
      .channel('direct-messages')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'direct_messages',
          filter: `or(sender_id.eq.${user.id},recipient_id.eq.${user.id})`
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['messages'] });
          queryClient.invalidateQueries({ queryKey: ['conversations'] });
        }
      )
      .subscribe();

    const conversationChannel = supabase
      .channel('message-conversations')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'message_conversations',
          filter: `or(user1_id.eq.${user.id},user2_id.eq.${user.id})`
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['conversations'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(messageChannel);
      supabase.removeChannel(conversationChannel);
    };
  }, [user?.id, queryClient]);

  return {
    messages,
    conversations,
    messagesLoading,
    conversationsLoading,
    sendMessage: sendMessageMutation.mutate,
    markAsRead: markAsReadMutation.mutate,
    isSending: sendMessageMutation.isPending,
    isMarkingRead: markAsReadMutation.isPending
  };
};
