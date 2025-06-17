
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar } from 'lucide-react';
import FollowButton from './FollowButton';

interface ProfileHeaderProps {
  likedCount: number;
  bookmarkedCount: number;
  userId?: string; // Optional userId for viewing other profiles
}

const ProfileHeader = ({ likedCount, bookmarkedCount, userId }: ProfileHeaderProps) => {
  const { user } = useAuth();
  const targetUserId = userId || user?.id;
  const isOwnProfile = !userId || userId === user?.id;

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

  if (!user && isOwnProfile) return null;

  const displayUser = isOwnProfile ? user : null;
  const displayProfile = profileData;

  return (
    <div className="border-b border-gray-200">
      {/* Cover Photo Area */}
      <div className="h-32 sm:h-48 bg-gradient-to-r from-blue-400 to-purple-500"></div>
      
      {/* Profile Info */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-6">
        {/* Avatar and Follow Button */}
        <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-4">
          <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-white shadow-lg">
            <AvatarImage 
              src={displayUser?.user_metadata?.avatar_url || displayProfile?.avatar_url} 
              alt={displayUser?.email || displayProfile?.full_name} 
            />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl sm:text-4xl font-bold">
              {(displayUser?.email?.[0] || displayProfile?.full_name?.[0] || displayProfile?.username?.[0])?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          {!isOwnProfile && targetUserId && (
            <div className="mb-4">
              <FollowButton userId={targetUserId} />
            </div>
          )}
        </div>

        {/* User Details */}
        <div className="mb-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
            {displayProfile?.full_name || displayUser?.user_metadata?.full_name || displayUser?.email}
          </h1>
          <p className="text-gray-500 mb-3 text-sm sm:text-base">
            @{displayProfile?.username || displayUser?.email?.split('@')[0]}
          </p>
          
          <div className="flex items-center text-gray-500 text-xs sm:text-sm mb-4">
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
            <span>
              Joined {new Date(displayUser?.created_at || displayProfile?.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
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
    </div>
  );
};

export default ProfileHeader;
