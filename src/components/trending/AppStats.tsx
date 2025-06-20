
import React from 'react';
import { Heart, Eye, Star, TrendingUp } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppStatsProps {
  app: App;
}

const AppStats: React.FC<AppStatsProps> = ({ app }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const trendingScore = app.like_count + app.view_count + app.review_count * 2;

  return (
    <div className="flex items-center space-x-4 lg:space-x-6 text-sm text-gray-500">
      <div className="flex items-center space-x-1.5 hover:text-red-500 transition-colors">
        <Heart className="w-4 h-4" />
        <span className="font-medium">{formatNumber(app.like_count)}</span>
      </div>
      <div className="flex items-center space-x-1.5 hover:text-blue-500 transition-colors">
        <Eye className="w-4 h-4" />
        <span className="font-medium">{formatNumber(app.view_count)}</span>
      </div>
      <div className="flex items-center space-x-1.5 hover:text-yellow-500 transition-colors">
        <Star className="w-4 h-4" />
        <span className="font-medium">{formatNumber(app.review_count)}</span>
      </div>
      <div className="flex items-center space-x-1.5 hover:text-green-500 transition-colors">
        <TrendingUp className="w-4 h-4" />
        <span className="font-medium text-green-600">{formatNumber(trendingScore)}</span>
      </div>
    </div>
  );
};

export default AppStats;
