
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar } from 'lucide-react';

interface ProfileHeaderProps {
  likedCount: number;
  bookmarkedCount: number;
}

const ProfileHeader = ({ likedCount, bookmarkedCount }: ProfileHeaderProps) => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="border-b border-gray-200">
      {/* Cover Photo Area */}
      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500"></div>
      
      {/* Profile Info */}
      <div className="px-6 pb-6">
        {/* Avatar */}
        <div className="relative -mt-16 mb-4">
          <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
            <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-4xl font-bold">
              {user.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* User Details */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {user.user_metadata?.full_name || user.email}
          </h1>
          <p className="text-gray-500 mb-3">@{user.email?.split('@')[0]}</p>
          
          <div className="flex items-center text-gray-500 text-sm mb-4">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Joined {new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-1">
            <span className="font-bold text-gray-900">{likedCount}</span>
            <span className="text-gray-500">Likes</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="font-bold text-gray-900">{bookmarkedCount}</span>
            <span className="text-gray-500">Bookmarks</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
