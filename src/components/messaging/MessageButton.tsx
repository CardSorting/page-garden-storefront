
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

interface MessageButtonProps {
  userId: string;
  onStartConversation: (userId: string) => void;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
}

const MessageButton = ({ userId, onStartConversation, variant = 'outline', size = 'sm' }: MessageButtonProps) => {
  const { user } = useAuth();

  if (!user || user.id === userId) return null;

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => onStartConversation(userId)}
      className="flex items-center space-x-2"
    >
      <MessageCircle className="w-4 h-4" />
      <span>Message</span>
    </Button>
  );
};

export default MessageButton;
