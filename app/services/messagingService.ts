
import { supabase } from '@/integrations/supabase/client';
import { DirectMessage, MessageConversation, MessageType } from '@/types/messaging';

export const messagingService = {
  async getMessages(userId: string, recipientId: string): Promise<DirectMessage[]> {
    const { data, error } = await supabase
      .from('direct_messages')
      .select('*')
      .or(`and(sender_id.eq.${userId},recipient_id.eq.${recipientId}),and(sender_id.eq.${recipientId},recipient_id.eq.${userId})`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    
    return (data || []).map(message => ({
      ...message,
      message_type: message.message_type as MessageType
    }));
  },

  async getConversations(userId: string): Promise<MessageConversation[]> {
    const { data: convos, error } = await supabase
      .from('message_conversations')
      .select(`
        *,
        last_message:direct_messages(*)
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .order('last_message_at', { ascending: false });

    if (error) throw error;

    // Get profile info for other users in conversations
    const otherUserIds = convos?.map(convo => 
      convo.user1_id === userId ? convo.user2_id : convo.user1_id
    ) || [];

    if (otherUserIds.length === 0) return [];

    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, full_name, username, avatar_url')
      .in('id', otherUserIds);

    return convos?.map(convo => ({
      ...convo,
      last_message: convo.last_message ? {
        ...convo.last_message,
        message_type: convo.last_message.message_type as MessageType
      } : undefined,
      other_user: profiles?.find(profile => 
        profile.id === (convo.user1_id === userId ? convo.user2_id : convo.user1_id)
      )
    })) || [];
  },

  async sendMessage(params: {
    senderId: string;
    recipientId: string;
    content: string;
    messageType?: MessageType;
    attachmentUrl?: string;
  }) {
    const { data, error } = await supabase
      .from('direct_messages')
      .insert({
        sender_id: params.senderId,
        recipient_id: params.recipientId,
        content: params.content,
        message_type: params.messageType || 'text',
        attachment_url: params.attachmentUrl
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async markAsRead(conversationUserId: string) {
    const { error } = await supabase.rpc('mark_messages_as_read', {
      conversation_user_id: conversationUserId
    });
    if (error) throw error;
  }
};
