
import React from 'react';
import { Eye, Heart, Bookmark, Calendar, MessageSquare } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppStatsProps {
  app: App;
  isMobile?: boolean;
}

export const AppStats: React.FC<AppStatsProps> = ({ app, isMobile = false }) => {
  // Format the date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  if (isMobile) {
    return (
      <div className="grid grid-cols-2 gap-4 mb-6 px-4 py-3 bg-gray-50 rounded-2xl">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Eye className="w-4 h-4 text-blue-600" />
            <span className="text-lg font-bold text-gray-900">{formatNumber(app.view_count || 0)}</span>
          </div>
          <span className="text-xs text-gray-600">Views</span>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-lg font-bold text-gray-900">{formatNumber(app.like_count || 0)}</span>
          </div>
          <span className="text-xs text-gray-600">Likes</span>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Bookmark className="w-4 h-4 text-yellow-600" />
            <span className="text-lg font-bold text-gray-900">{formatNumber(app.bookmark_count || 0)}</span>
          </div>
          <span className="text-xs text-gray-600">Bookmarks</span>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Calendar className="w-4 h-4 text-green-600" />
            <span className="text-sm font-bold text-gray-900">{formatDate(app.created_at)}</span>
          </div>
          <span className="text-xs text-gray-600">Created</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-5 gap-8 py-8 border-y border-gray-100">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Eye className="w-6 h-6 text-blue-600" />
          <span className="text-3xl font-bold text-gray-900">{formatNumber(app.view_count || 0)}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Views</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Heart className="w-6 h-6 text-red-500" />
          <span className="text-3xl font-bold text-gray-900">{formatNumber(app.like_count || 0)}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Likes</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Bookmark className="w-6 h-6 text-yellow-600" />
          <span className="text-3xl font-bold text-gray-900">{formatNumber(app.bookmark_count || 0)}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Bookmarks</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <MessageSquare className="w-6 h-6 text-purple-600" />
          <span className="text-3xl font-bold text-gray-900">{formatNumber(app.review_count || 0)}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Reviews</p>
      </div>
      
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Calendar className="w-6 h-6 text-green-600" />
          <span className="text-lg font-bold text-gray-900">{formatDate(app.created_at)}</span>
        </div>
        <p className="text-sm text-gray-600 font-medium">Created</p>
      </div>
    </div>
  );
};
