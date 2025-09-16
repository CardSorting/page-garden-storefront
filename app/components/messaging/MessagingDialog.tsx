
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useMessages } from '@/hooks/useMessages';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import MessagesList from './MessagesList';
import MessageInput from './MessageInput';
import ConversationsList from './ConversationsList';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MessagingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialRecipientId?: string;
}

const MessagingDialog = ({ open, onOpenChange, initialRecipientId }: MessagingDialogProps) => {
  const [selectedRecipientId, setSelectedRecipientId] = useState<string | undefined>(initialRecipientId);
  const [selectedConversationId, setSelectedConversationId] = useState<string>();
  
  const { 
    messages, 
    conversations, 
    messagesLoading, 
    conversationsLoading,
    sendMessage, 
    markAsRead,
    isSending 
  } = useMessages(selectedRecipientId);

  // Get recipient profile info
  const { data: recipientProfile } = useQuery({
    queryKey: ['profile', selectedRecipientId],
    queryFn: async () => {
      if (!selectedRecipientId) return null;
      
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .eq('id', selectedRecipientId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!selectedRecipientId
  });

  useEffect(() => {
    if (initialRecipientId) {
      setSelectedRecipientId(initialRecipientId);
    }
  }, [initialRecipientId]);

  useEffect(() => {
    if (selectedRecipientId && messages.length > 0) {
      markAsRead(selectedRecipientId);
    }
  }, [selectedRecipientId, messages.length, markAsRead]);

  const handleSendMessage = (content: string) => {
    if (selectedRecipientId) {
      sendMessage({
        recipientId: selectedRecipientId,
        content
      });
    }
  };

  const handleSelectConversation = (conversation: any) => {
    const otherUserId = conversation.other_user?.id;
    setSelectedRecipientId(otherUserId);
    setSelectedConversationId(conversation.id);
  };

  const handleBack = () => {
    setSelectedRecipientId(undefined);
    setSelectedConversationId(undefined);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[600px] p-0">
        <div className="flex h-full">
          {/* Conversations Sidebar */}
          <div className={`w-80 border-r bg-gray-50 ${selectedRecipientId ? 'hidden lg:block' : 'block'}`}>
            <DialogHeader className="p-4 border-b bg-white">
              <DialogTitle className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5" />
                <span>Messages</span>
              </DialogTitle>
            </DialogHeader>
            
            <div className="p-4 overflow-y-auto h-full">
              {conversationsLoading ? (
                <div className="text-center text-gray-500">Loading conversations...</div>
              ) : conversations.length === 0 ? (
                <div className="text-center text-gray-500">No conversations yet</div>
              ) : (
                <ConversationsList
                  conversations={conversations}
                  selectedConversationId={selectedConversationId}
                  onSelectConversation={handleSelectConversation}
                />
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex flex-col ${!selectedRecipientId ? 'hidden lg:flex' : 'flex'}`}>
            {selectedRecipientId && recipientProfile ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b bg-white flex items-center space-x-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleBack}
                    className="lg:hidden"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                      {recipientProfile.full_name?.[0] || recipientProfile.username?.[0] || 'U'}
                    </div>
                    <div>
                      <h3 className="font-medium">
                        {recipientProfile.full_name || recipientProfile.username || 'Unknown User'}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                {messagesLoading ? (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-gray-500">Loading messages...</div>
                  </div>
                ) : (
                  <>
                    <MessagesList
                      messages={messages}
                      otherUser={recipientProfile}
                    />
                    
                    <MessageInput
                      onSendMessage={handleSendMessage}
                      disabled={isSending}
                    />
                  </>
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select a conversation to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MessagingDialog;
