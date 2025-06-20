
import React, { useEffect, useRef } from 'react';
import { DirectMessage } from '@/hooks/useMessages';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface MessagesListProps {
  messages: DirectMessage[];
  otherUser: {
    id: string;
    full_name?: string;
    username?: string;
    avatar_url?: string;
  };
}

const MessagesList = ({ messages, otherUser }: MessagesListProps) => {
  const { user } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!user) return null;

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message) => {
        const isOwnMessage = message.sender_id === user.id;
        const senderInfo = isOwnMessage ? {
          name: user.user_metadata?.full_name || user.email || 'You',
          avatar: user.user_metadata?.avatar_url
        } : {
          name: otherUser.full_name || otherUser.username || 'User',
          avatar: otherUser.avatar_url
        };

        return (
          <div
            key={message.id}
            className={cn(
              "flex items-start space-x-3",
              isOwnMessage ? "flex-row-reverse space-x-reverse" : "flex-row"
            )}
          >
            <Avatar className="w-8 h-8">
              <AvatarImage src={senderInfo.avatar} alt={senderInfo.name} />
              <AvatarFallback className="text-xs">
                {senderInfo.name[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className={cn(
              "max-w-xs lg:max-w-md px-4 py-2 rounded-lg",
              isOwnMessage 
                ? "bg-blue-500 text-white" 
                : "bg-gray-100 text-gray-900"
            )}>
              <p className="text-sm">{message.content}</p>
              <p className={cn(
                "text-xs mt-1",
                isOwnMessage ? "text-blue-100" : "text-gray-500"
              )}>
                {new Date(message.created_at).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessagesList;
