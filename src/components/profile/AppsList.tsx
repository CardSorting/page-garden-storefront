
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Bookmark, ExternalLink, Code } from 'lucide-react';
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
  publishedApps: AppWithProfile[];
  isLoading: boolean;
}

const AppsList = ({ likedApps, bookmarkedApps, publishedApps, isLoading }: AppsListProps) => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'published';
  
  let currentApps: AppWithProfile[];
  let emptyStateIcon;
  let emptyStateText: string;
  
  switch (activeTab) {
    case 'likes':
      currentApps = likedApps;
      emptyStateIcon = Heart;
      emptyStateText = 'liked';
      break;
    case 'bookmarks':
      currentApps = bookmarkedApps;
      emptyStateIcon = Bookmark;
      emptyStateText = 'bookmarked';
      break;
    case 'published':
    default:
      currentApps = publishedApps;
      emptyStateIcon = Code;
      emptyStateText = 'published';
      break;
  }

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-xl h-24 sm:h-32"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (currentApps.length === 0) {
    const EmptyIcon = emptyStateIcon;
    const getEmptyStateMessage = () => {
      switch (emptyStateText) {
        case 'published':
          return 'No published apps yet';
        case 'liked':
          return 'No liked apps yet';
        case 'bookmarked':
          return 'No bookmarked apps yet';
        default:
          return `No ${emptyStateText} apps yet`;
      }
    };

    const getEmptyStateDescription = () => {
      switch (emptyStateText) {
        case 'published':
          return 'Start creating and sharing your apps with the community!';
        case 'liked':
          return 'Start exploring and like apps you find interesting!';
        case 'bookmarked':
          return 'Start exploring and bookmark apps you find interesting!';
        default:
          return `Start exploring and ${emptyStateText === 'liked' ? 'like' : 'bookmark'} apps you find interesting!`;
      }
    };

    const getActionText = () => {
      switch (emptyStateText) {
        case 'published':
          return 'Submit App';
        default:
          return 'Explore Apps';
      }
    };

    const getActionLink = () => {
      switch (emptyStateText) {
        case 'published':
          return '/submit-app';
        default:
          return '/';
      }
    };

    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 sm:px-6">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 sm:mb-6">
          <EmptyIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
          {getEmptyStateMessage()}
        </h3>
        <p className="text-gray-600 text-center mb-4 sm:mb-6 max-w-md text-sm sm:text-base">
          {getEmptyStateDescription()}
        </p>
        <Link
          to={getActionLink()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-colors text-sm sm:text-base"
        >
          {getActionText()}
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="space-y-3 sm:space-y-4">
        {currentApps.map((app) => (
          <Card key={app.id} className="hover:shadow-lg transition-shadow duration-200 border border-gray-200">
            <CardContent className="p-0">
              <Link to={`/app/${generateSlug(app.name)}`} className="block">
                <div className="flex">
                  {/* App Image */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden rounded-l-lg flex-shrink-0">
                    {app.image_url ? (
                      <img 
                        src={app.image_url} 
                        alt={app.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                        <ExternalLink className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                      </div>
                    )}
                  </div>
                  
                  {/* App Info */}
                  <div className="flex-1 p-3 sm:p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-1 text-sm sm:text-base truncate">
                          {app.name}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm line-clamp-2 mb-2">
                          {app.description}
                        </p>
                      </div>
                      <span className="text-xs px-2 sm:px-3 py-1 bg-blue-100 text-blue-700 rounded-full ml-2 sm:ml-3 flex-shrink-0">
                        {app.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-3 sm:space-x-4">
                        <span className="flex items-center space-x-1">
                          <Heart className="w-3 h-3" />
                          <span>{app.like_count || 0}</span>
                        </span>
                        <span>{app.view_count || 0} views</span>
                      </div>
                      <span className="truncate max-w-20 sm:max-w-none">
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
