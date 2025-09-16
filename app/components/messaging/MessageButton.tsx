
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFlagBlock } from '@/contexts/FlagBlockContext';

interface MessageButtonProps {
  userId: string;
  onStartConversation: (userId: string) => void;
  size?: 'sm' | 'default' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
}

const MessageButton: React.FC<MessageButtonProps> = ({
  userId,
  onStartConversation,
  size = 'sm',
  variant = 'outline'
}) => {
  const { canInteractWithUser } = useFlagBlock();

  if (!canInteractWithUser(userId)) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => onStartConversation(userId)}
    >
      <MessageCircle className="w-4 h-4 mr-2" />
      Message
    </Button>
  );
};

export default MessageButton;
