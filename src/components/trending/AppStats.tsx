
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

  // Mobile stats - larger and simplified
  const mobileStats = [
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
      icon: TrendingUp,
      value: formatNumber(trendingScore),
      color: 'hover:text-green-500 hover:bg-green-50',
      iconColor: 'text-green-600',
      label: 'Score'
    }
  ];

  const desktopStats = [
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
    <>
      {/* Mobile Stats - Much larger and touch-friendly */}
      <div className="flex items-center justify-center space-x-6 lg:hidden">
        {mobileStats.map((stat, index) => (
          <div 
            key={index}
            className={`group flex flex-col items-center space-y-2 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer min-w-[60px] ${stat.color}`}
            title={stat.label}
          >
            <stat.icon className={`w-7 h-7 transition-all duration-300 ${stat.iconColor} group-hover:scale-110`} />
            <span className="font-bold text-gray-700 group-hover:text-current text-sm">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop Stats - Larger icons and better spacing */}
      <div className="hidden lg:flex items-center space-x-3 text-base">
        {desktopStats.map((stat, index) => (
          <div 
            key={index}
            className={`group flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 cursor-pointer min-h-[44px] ${stat.color}`}
            title={stat.label}
          >
            <stat.icon className={`w-5 h-5 transition-all duration-300 ${stat.iconColor} group-hover:scale-110`} />
            <span className="font-semibold text-gray-700 group-hover:text-current">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default AppStats;
