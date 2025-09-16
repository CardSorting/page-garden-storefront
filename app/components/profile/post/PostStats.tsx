
import React from 'react';
import { Eye, Heart, Star } from 'lucide-react';
import { formatNumber } from '@/utils/formatUtils';
import { App } from '@/hooks/useApps';

interface PostStatsProps {
  app: App;
}

export const PostStats: React.FC<PostStatsProps> = ({ app }) => {
  return (
    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-1">
          <Eye className="w-4 h-4" />
          <span>{formatNumber(app.view_count || 0)}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(app.like_count || 0)}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4" />
          <span>{formatNumber(app.review_count || 0)}</span>
        </div>
      </div>
    </div>
  );
};
