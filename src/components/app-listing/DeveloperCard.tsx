import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Globe, Users, Heart } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { BadgeDisplay } from '@/components/profile/BadgeDisplay';

interface DeveloperCardProps {
  app: App;
}

export const DeveloperCard: React.FC<DeveloperCardProps> = ({ app }) => {
  const navigate = useNavigate();

  // Get developer profile data
  const { data: profileData } = useQuery({
    queryKey: ['developer-profile', app.user_id],
    queryFn: async () => {
      if (!app.user_id) return null;
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', app.user_id)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!app.user_id
  });

  const handleProfileClick = () => {
    if (profileData?.username) {
      navigate(`/profile/${profileData.username}`);
    } else if (app.user_id) {
      navigate(`/profile/${app.user_id}`);
    }
  };

  const handleWebsiteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (profileData?.website) {
      const websiteUrl = profileData.website.startsWith('http') 
        ? profileData.website 
        : `https://${profileData.website}`;
      window.open(websiteUrl, '_blank');
    }
  };

  // Use GitHub avatar if available, fall back to regular avatar
  const displayName = profileData?.full_name || profileData?.username || 'Anonymous Developer';
  const displayUsername = profileData?.username || 'developer';
  const displayAvatar = profileData?.github_avatar_url || profileData?.avatar_url;
  const displayBio = profileData?.bio;
  const displayLocation = profileData?.location;
  const displayWebsite = profileData?.website;
  const joinedDate = profileData?.created_at ? new Date(profileData.created_at) : new Date();
  const followingCount = profileData?.following_count || 0;
  const followerCount = profileData?.follower_count || 0;

  return (
    <Card className="overflow-hidden border-0 bg-white/95 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:scale-[1.02] active:scale-[0.98]">
      <CardContent className="p-0">
        {/* Header */}
        <div className="px-5 pt-5 pb-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 tracking-tight">Developer</h3>
            <div className="w-2 h-2 bg-green-500 rounded-full shadow-sm"></div>
          </div>
          
          {/* Main Profile Section */}
          <div 
            className="group cursor-pointer"
            onClick={handleProfileClick}
          >
            <div className="flex items-start space-x-4 mb-4">
              {/* Avatar with enhanced styling */}
              <div className="relative">
                <Avatar className="w-14 h-14 ring-3 ring-white shadow-lg group-hover:ring-blue-100 transition-all duration-200">
                  <AvatarImage 
                    src={displayAvatar} 
                    alt={displayName}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg font-semibold">
                    {displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                {/* Online indicator */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
              </div>
              
              {/* Name and username */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-0.5">
                  <h4 className="text-base font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-200">
                    {displayName}
                  </h4>
                  <BadgeDisplay userId={app.user_id} size="sm" maxVisible={1} />
                </div>
                <p className="text-sm text-gray-500 mb-2 truncate">
                  @{displayUsername}
                </p>
                
                {/* Quick stats */}
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span className="font-medium text-gray-900">{followerCount}</span>
                    <span>followers</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-gray-900">{followingCount}</span>
                    <span>following</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            {displayBio && (
              <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-2 group-hover:text-gray-900 transition-colors duration-200">
                {displayBio}
              </p>
            )}

            {/* Meta information */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3 text-gray-400" />
                <span>Joined {joinedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
              </div>
              
              {displayLocation && (
                <>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span className="truncate max-w-[120px]">{displayLocation}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-5 pb-5 space-y-2">
          <Button 
            onClick={handleProfileClick}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          >
            View Profile
          </Button>
          
          {displayWebsite && (
            <Button 
              variant="outline" 
              onClick={handleWebsiteClick}
              className="w-full border-gray-200 hover:bg-gray-50 text-gray-700 font-medium py-2.5 rounded-xl transition-all duration-200 hover:border-gray-300 active:scale-95"
            >
              <Globe className="w-4 h-4 mr-2 text-gray-500" />
              Visit Website
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
