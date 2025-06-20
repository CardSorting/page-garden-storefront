
import React from 'react';
import { Heart, Eye, Star, TrendingUp } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppStatsProps {
  app: App;
}

const AppStats: React.FC<AppStatsProps> = ({ app }) => {
  return (
    <div className="flex items-center space-x-4 text-sm text-gray-500">
      <div className="flex items-center space-x-1">
        <Heart className="w-4 h-4" />
        <span>{app.like_count}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Eye className="w-4 h-4" />
        <span>{app.view_count}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Star className="w-4 h-4" />
        <span>{app.review_count}</span>
      </div>
      <div className="flex items-center space-x-1">
        <TrendingUp className="w-4 h-4" />
        <span>{app.like_count + app.view_count + app.review_count * 2}</span>
      </div>
    </div>
  );
};

export default AppStats;
