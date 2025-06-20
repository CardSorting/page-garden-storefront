
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { DirectMessage, MessageConversation, MessageType } from '@/types/messaging';
import { messagingService } from '@/services/messagingService';

export * from '@/types/messaging';

export const useMessages = (recipientId?: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get messages for a specific conversation
  const { data: messages = [], isLoading: messagesLoading } = useQuery({
    queryKey: ['messages', user?.id, recipientId],
    queryFn: async (): Promise<DirectMessage[]> => {
      if (!user?.id || !recipientId) return [];
      return messagingService.getMessages(user.id, recipientId);
    },
    enabled: !!user?.id && !!recipientId
  });

  // Get all conversations for the current user
  const { data: conversations = [], isLoading: conversationsLoading } = useQuery({
    queryKey: ['conversations', user?.id],
    queryFn: async (): Promise<MessageConversation[]> => {
      if (!user?.id) return [];
      return messagingService.getConversations(user.id);
    },
    enabled: !!user?.id
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({ recipientId, content, messageType = 'text', attachmentUrl }: {
      recipientId: string;
      content: string;
      messageType?: MessageType;
      attachmentUrl?: string;
    }) => {
      if (!user?.id) throw new Error('User not authenticated');

      return messagingService.sendMessage({
        senderId: user.id,
        recipientId,
        content,
        messageType,
        attachmentUrl
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    }
  });

  // Mark messages as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: messagingService.markAsRead,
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
