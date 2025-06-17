
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Bookmark, ExternalLink } from 'lucide-react';
import { generateSlug } from '@/utils/slugUtils';

interface AppWithProfile {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string | null;
  like_count: number | null;
  view_count: number | null;
  created_at: string;
  user_id: string;
  profiles: {
    full_name: string | null;
    username: string | null;
    avatar_url: string | null;
  } | null;
}

interface AppsListProps {
  likedApps: AppWithProfile[];
  bookmarkedApps: AppWithProfile[];
  isLoading: boolean;
}

const AppsList = ({ likedApps, bookmarkedApps, isLoading }: AppsListProps) => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'likes';
  
  const currentApps = activeTab === 'likes' ? likedApps : bookmarkedApps;
  const emptyStateIcon = activeTab === 'likes' ? Heart : Bookmark;
  const emptyStateText = activeTab === 'likes' ? 'liked' : 'bookmarked';

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-xl h-32"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentApps.length === 0) {
    const EmptyIcon = emptyStateIcon;
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <EmptyIcon className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No {emptyStateText} apps yet
        </h3>
        <p className="text-gray-600 text-center mb-6 max-w-md">
          Start exploring and {emptyStateText === 'liked' ? 'like' : 'bookmark'} apps you find interesting!
        </p>
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
        >
          Explore Apps
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="space-y-4">
        {currentApps.map((app) => (
          <Card key={app.id} className="hover:shadow-lg transition-shadow duration-200 border border-gray-200">
            <CardContent className="p-0">
              <Link to={`/app/${generateSlug(app.name)}`} className="block">
                <div className="flex">
                  {/* App Image */}
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden rounded-l-lg flex-shrink-0">
                    {app.image_url ? (
                      <img 
                        src={app.image_url} 
                        alt={app.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                        <ExternalLink className="w-8 h-8 text-white" />
                      </div>
                    )}
                  </div>
                  
                  {/* App Info */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-1">
                          {app.name}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                          {app.description}
                        </p>
                      </div>
                      <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full ml-3 flex-shrink-0">
                        {app.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Heart className="w-3 h-3" />
                          <span>{app.like_count || 0}</span>
                        </span>
                        <span>{app.view_count || 0} views</span>
                      </div>
                      <span>
                        by {app.profiles?.full_name || app.profiles?.username || 'Anonymous'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AppsList;
