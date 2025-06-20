import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Globe, Edit3 } from 'lucide-react';
import FollowButton from './FollowButton';
import EditProfileDialog from './EditProfileDialog';
import { BadgeDisplay } from './BadgeDisplay';
import MessageButton from '@/components/messaging/MessageButton';
import MessagingDialog from '@/components/messaging/MessagingDialog';

interface ProfileHeaderProps {
  likedCount: number;
  bookmarkedCount: number;
  userId?: string; // Optional userId for viewing other profiles
}

const ProfileHeader = ({ likedCount, bookmarkedCount, userId }: ProfileHeaderProps) => {
  const { user } = useAuth();
  const targetUserId = userId || user?.id;
  const isOwnProfile = !userId || userId === user?.id;
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [messagingDialogOpen, setMessagingDialogOpen] = useState(false);
  const [messagingRecipientId, setMessagingRecipientId] = useState<string>();

  // Get user profile data including follower/following counts
  const { data: profileData } = useQuery({
    queryKey: ['user-profile', targetUserId],
    queryFn: async () => {
      if (!targetUserId) return null;
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', targetUserId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!targetUserId
  });

  const handleStartConversation = (recipientId: string) => {
    setMessagingRecipientId(recipientId);
    setMessagingDialogOpen(true);
  };

  if (!user && isOwnProfile) return null;

  const displayUser = isOwnProfile ? user : null;
  const displayProfile = profileData;

  return (
    <>
      <div className="border-b border-gray-200">
        {/* Cover Photo Area */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-blue-400 to-purple-500"></div>
        
        {/* Profile Info */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6">
          {/* Avatar and Follow/Edit/Message Buttons */}
          <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-4">
            <div className="relative">
              <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-white shadow-lg">
                <AvatarImage 
                  src={displayUser?.user_metadata?.avatar_url || displayProfile?.avatar_url} 
                  alt={displayUser?.email || displayProfile?.full_name} 
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl sm:text-4xl font-bold">
                  {(displayUser?.email?.[0] || displayProfile?.full_name?.[0] || displayProfile?.username?.[0])?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              {/* Badges positioned next to avatar */}
              <div className="absolute -bottom-2 -right-2">
                <BadgeDisplay userId={targetUserId} size="sm" maxVisible={2} />
              </div>
            </div>
            
            <div className="mb-4 flex items-center space-x-2">
              {isOwnProfile ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditDialogOpen(true)}
                  className="flex items-center space-x-2"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </Button>
              ) : targetUserId ? (
                <>
                  <MessageButton
                    userId={targetUserId}
                    onStartConversation={handleStartConversation}
                  />
                  <FollowButton userId={targetUserId} />
                </>
              ) : null}
            </div>
          </div>

          {/* User Details */}
          <div className="mb-4">
            <div className="flex items-center space-x-3 mb-1">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                {displayProfile?.full_name || displayUser?.user_metadata?.full_name || displayUser?.email}
              </h1>
              <BadgeDisplay userId={targetUserId} size="sm" maxVisible={3} />
            </div>
            
            {/* Username */}
            <p className="text-gray-500 mb-3 text-sm sm:text-base">
              @{displayProfile?.username || displayUser?.email?.split('@')[0]}
            </p>
            
            {/* Bio */}
            {displayProfile?.bio && (
              <p className="text-gray-700 mb-3 text-sm sm:text-base">
                {displayProfile.bio}
              </p>
            )}

            {/* Profile Details */}
            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-xs sm:text-sm mb-4">
              <div className="flex items-center">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                <span>
                  Joined {new Date(displayUser?.created_at || displayProfile?.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
              </div>
              
              {displayProfile?.location && (
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  <span>{displayProfile.location}</span>
                </div>
              )}
              
              {displayProfile?.website && (
                <div className="flex items-center">
                  <Globe className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  <a 
                    href={displayProfile.website.startsWith('http') ? displayProfile.website : `https://${displayProfile.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {displayProfile.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm">
            <div className="flex items-center space-x-1">
              <span className="font-bold text-gray-900">{displayProfile?.following_count || 0}</span>
              <span className="text-gray-500">Following</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-gray-900">{displayProfile?.follower_count || 0}</span>
              <span className="text-gray-500">Followers</span>
            </div>
            {isOwnProfile && (
              <>
                <div className="flex items-center space-x-1">
                  <span className="font-bold text-gray-900">{likedCount}</span>
                  <span className="text-gray-500">Likes</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="font-bold text-gray-900">{bookmarkedCount}</span>
                  <span className="text-gray-500">Bookmarks</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Edit Profile Dialog */}
        {isOwnProfile && (
          <EditProfileDialog
            open={editDialogOpen}
            onOpenChange={setEditDialogOpen}
            initialData={{
              bio: displayProfile?.bio,
              location: displayProfile?.location,
              website: displayProfile?.website,
            }}
          />
        )}
      </div>

      {/* Messaging Dialog */}
      <MessagingDialog
        open={messagingDialogOpen}
        onOpenChange={setMessagingDialogOpen}
        initialRecipientId={messagingRecipientId}
      />
    </>
  );
};

export default ProfileHeader;
