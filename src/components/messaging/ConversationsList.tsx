
import React from 'react';
import { MessageConversation } from '@/hooks/useMessages';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ConversationsListProps {
  conversations: MessageConversation[];
  selectedConversationId?: string;
  onSelectConversation: (conversation: MessageConversation) => void;
}

const ConversationsList = ({ 
  conversations, 
  selectedConversationId, 
  onSelectConversation 
}: ConversationsListProps) => {
  return (
    <div className="space-y-1">
      {conversations.map((conversation) => {
        const unreadCount = conversation.user1_unread_count + conversation.user2_unread_count;
        const isSelected = selectedConversationId === conversation.id;
        
        return (
          <button
            key={conversation.id}
            onClick={() => onSelectConversation(conversation)}
            className={cn(
              "w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors",
              isSelected && "bg-blue-50 border-l-4 border-blue-500"
            )}
          >
            <div className="flex items-center space-x-3">
              <Avatar className="w-10 h-10">
                <AvatarImage 
                  src={conversation.other_user?.avatar_url} 
                  alt={conversation.other_user?.full_name} 
                />
                <AvatarFallback>
                  {conversation.other_user?.full_name?.[0] || 
                   conversation.other_user?.username?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900 truncate">
                    {conversation.other_user?.full_name || 
                     conversation.other_user?.username || 'Unknown User'}
                  </p>
                  {unreadCount > 0 && (
                    <Badge variant="default" className="ml-2 px-1.5 py-0.5 text-xs">
                      {unreadCount}
                    </Badge>
                  )}
                </div>
                
                {conversation.last_message && (
                  <p className="text-sm text-gray-500 truncate mt-1">
                    {conversation.last_message.content}
                  </p>
                )}
                
                {conversation.last_message_at && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(conversation.last_message_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default ConversationsList;
