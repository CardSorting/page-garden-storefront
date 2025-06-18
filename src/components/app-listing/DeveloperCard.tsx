
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Globe, Github } from 'lucide-react';
import { App } from '@/hooks/useApps';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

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
    if (app.user_id) {
      navigate(`/profile/${app.user_id}`);
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-200">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Developer</h3>
        
        {/* Mini Profile Card */}
        <div className="space-y-4">
          {/* Cover area (mini version) */}
          <div className="h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg"></div>
          
          {/* Profile info */}
          <div className="relative -mt-8 px-4">
            {/* Avatar */}
            <div className="flex items-end justify-between mb-3">
              <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                <AvatarImage 
                  src={profileData?.avatar_url || app.owner?.avatar} 
                  alt={profileData?.full_name || app.owner?.name} 
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg font-bold">
                  {(profileData?.full_name?.[0] || profileData?.username?.[0] || app.owner?.name?.[0])?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleProfileClick}
                className="text-xs"
              >
                View Profile
              </Button>
            </div>

            {/* User details */}
            <div className="mb-3">
              <h4 className="text-base font-bold text-gray-900 mb-1">
                {profileData?.full_name || app.owner?.name || 'Anonymous'}
              </h4>
              <p className="text-gray-500 text-sm">
                @{profileData?.username || 'developer'}
              </p>
              
              {/* Bio */}
              {profileData?.bio && (
                <p className="text-gray-700 text-sm mt-2 line-clamp-2">
                  {profileData.bio}
                </p>
              )}
            </div>

            {/* Profile details */}
            <div className="flex flex-wrap items-center gap-3 text-gray-500 text-xs mb-3">
              <div className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                <span>
                  Joined {new Date(profileData?.created_at || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
              
              {profileData?.location && (
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{profileData.location}</span>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs mb-4">
              <div className="flex items-center space-x-1">
                <span className="font-bold text-gray-900">{profileData?.following_count || 0}</span>
                <span className="text-gray-500">Following</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="font-bold text-gray-900">{profileData?.follower_count || 0}</span>
                <span className="text-gray-500">Followers</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-2">
              {app.github_url && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(app.github_url, '_blank');
                  }}
                >
                  <Github className="w-3 h-3 mr-1" />
                  GitHub
                </Button>
              )}
              
              {profileData?.website && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    const websiteUrl = profileData.website.startsWith('http') 
                      ? profileData.website 
                      : `https://${profileData.website}`;
                    window.open(websiteUrl, '_blank');
                  }}
                >
                  <Globe className="w-3 h-3 mr-1" />
                  Website
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
