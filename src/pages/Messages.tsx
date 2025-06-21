
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { User, ArrowLeft, MessageCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfileLayout from '@/components/profile/ProfileLayout';
import { useMessages } from '@/hooks/useMessages';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import MessagesList from '@/components/messaging/MessagesList';
import MessageInput from '@/components/messaging/MessageInput';
import ConversationsList from '@/components/messaging/ConversationsList';

const Messages = () => {
  const { user } = useAuth();
  const [selectedRecipientId, setSelectedRecipientId] = useState<string>();
  const [selectedConversationId, setSelectedConversationId] = useState<string>();
  
  const { 
    messages, 
    conversations, 
    messagesLoading, 
    conversationsLoading,
    sendMessage, 
    markAsRead,
    isSending,
    canMessage 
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

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <User className="w-16 h-16 text-gray-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">Please sign in to access your messages.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-black text-white hover:bg-gray-800 shadow-lg">
            <Link to="/auth">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleSendMessage = (content: string) => {
    if (selectedRecipientId && canMessage) {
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
    
    // Mark messages as read when selecting conversation
    if (otherUserId && messages.length > 0) {
      markAsRead(otherUserId);
    }
  };

  const handleBack = () => {
    setSelectedRecipientId(undefined);
    setSelectedConversationId(undefined);
  };

  return (
    <ProfileLayout hideRightSidebar={true}>
      <div className="h-screen flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 p-4 bg-white">
          <div className="flex items-center space-x-3">
            <MessageCircle className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Conversations Sidebar */}
          <div className={`w-80 border-r bg-gray-50 flex flex-col ${selectedRecipientId ? 'hidden lg:flex' : 'flex'}`}>
            <div className="p-4 border-b bg-white">
              <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto">
              {conversationsLoading ? (
                <div className="text-center text-gray-500 py-8">Loading conversations...</div>
              ) : conversations.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No conversations yet</p>
                  <p className="text-sm mt-2">Start a conversation from a user's profile</p>
                </div>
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
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                      {recipientProfile.full_name?.[0] || recipientProfile.username?.[0] || 'U'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {recipientProfile.full_name || recipientProfile.username || 'Unknown User'}
                      </h3>
                      <p className="text-sm text-gray-500">
                        @{recipientProfile.username || 'user'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                {!canMessage ? (
                  <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
                    <div className="text-center">
                      <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <h3 className="text-xl font-semibold mb-2">Cannot send messages</h3>
                      <p>You cannot message this user due to blocking restrictions</p>
                    </div>
                  </div>
                ) : messagesLoading ? (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-gray-500">Loading messages...</div>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 overflow-hidden">
                      <MessagesList
                        messages={messages}
                        otherUser={recipientProfile}
                      />
                    </div>
                    
                    <MessageInput
                      onSendMessage={handleSendMessage}
                      disabled={isSending || !canMessage}
                    />
                  </>
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
                  <p>Choose a conversation from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ProfileLayout>
  );
};

export default Messages;
