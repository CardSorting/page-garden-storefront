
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

  const stats = [
    {
      icon: Heart,
      value: formatNumber(app.like_count),
      color: 'hover:text-red-500 hover:bg-red-50',
      iconColor: 'text-red-500',
      label: 'Likes'
    },
    {
      icon: Eye,
      value: formatNumber(app.view_count),
      color: 'hover:text-blue-500 hover:bg-blue-50',
      iconColor: 'text-blue-500',
      label: 'Views'
    },
    {
      icon: Star,
      value: formatNumber(app.review_count),
      color: 'hover:text-yellow-500 hover:bg-yellow-50',
      iconColor: 'text-yellow-500',
      label: 'Reviews'
    },
    {
      icon: TrendingUp,
      value: formatNumber(trendingScore),
      color: 'hover:text-green-500 hover:bg-green-50',
      iconColor: 'text-green-600',
      label: 'Trending Score'
    }
  ];

  return (
    <div className="flex items-center space-x-1 lg:space-x-2 text-sm">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className={`group flex items-center space-x-1.5 px-2 py-1 rounded-lg transition-all duration-300 cursor-pointer ${stat.color}`}
          title={stat.label}
        >
          <stat.icon className={`w-4 h-4 transition-all duration-300 ${stat.iconColor} group-hover:scale-110`} />
          <span className="font-semibold text-gray-700 group-hover:text-current">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AppStats;
