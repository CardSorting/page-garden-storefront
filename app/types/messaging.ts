
export type MessageType = 'text' | 'image' | 'file';

export interface DirectMessage {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  message_type: MessageType;
  attachment_url?: string;
  is_read: boolean;
  is_deleted_by_sender: boolean;
  is_deleted_by_recipient: boolean;
  created_at: string;
  updated_at: string;
}

export interface MessageUser {
  id: string;
  full_name?: string;
  username?: string;
  avatar_url?: string;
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
  other_user?: MessageUser;
}
