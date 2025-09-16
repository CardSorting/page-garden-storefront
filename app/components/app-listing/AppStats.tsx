
import React from 'react';
import { Eye, Heart, Bookmark, Download, Star, MessageSquare } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface AppStatsProps {
  app: App;
  isMobile?: boolean;
}

export const AppStats: React.FC<AppStatsProps> = ({ app, isMobile = false }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const stats = [
    {
      icon: Eye,
      value: formatNumber(app.view_count || 0),
      label: 'Views',
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    },
    {
      icon: Heart,
      value: formatNumber(app.like_count || 0),
      label: 'Likes',
      color: 'text-red-500',
      bg: 'bg-red-50'
    },
    {
      icon: Bookmark,
      value: formatNumber(app.bookmark_count || 0),
      label: 'Bookmarks',
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    },
    {
      icon: MessageSquare,
      value: formatNumber(app.review_count || 0),
      label: 'Reviews',
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      icon: Star,
      value: '4.5',
      label: 'Rating',
      color: 'text-amber-500',
      bg: 'bg-amber-50'
    }
  ];

  if (isMobile) {
    return (
      <div className="grid grid-cols-3 gap-3 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm">
        {stats.slice(0, 3).map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-10 h-10 ${stat.bg} rounded-xl mb-2`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-lg font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-5 gap-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="text-center group">
            <div className={`inline-flex items-center justify-center w-14 h-14 ${stat.bg} rounded-2xl mb-3 group-hover:scale-110 transition-transform duration-200`}>
              <Icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
};
