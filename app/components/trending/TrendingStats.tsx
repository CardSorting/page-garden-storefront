
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, Heart, Eye } from 'lucide-react';
import { App } from '@/hooks/useApps';

interface TrendingStatsProps {
  apps: App[];
}

const TrendingStats: React.FC<TrendingStatsProps> = ({ apps }) => {
  const totalLikes = apps.reduce((sum, app) => sum + app.like_count, 0);
  const totalViews = apps.reduce((sum, app) => sum + app.view_count, 0);
  const uniqueCreators = new Set(apps.map(app => app.user_id)).size;
  const trendingApps = apps.filter(app => {
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const appDate = new Date(app.created_at);
    return appDate > dayAgo && (app.like_count + app.view_count) > 10;
  }).length;

  const stats = [
    {
      title: 'Trending Today',
      value: trendingApps,
      icon: TrendingUp,
      color: 'text-orange-600'
    },
    {
      title: 'Total Creators',
      value: uniqueCreators,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Total Likes',
      value: totalLikes.toLocaleString(),
      icon: Heart,
      color: 'text-red-600'
    },
    {
      title: 'Total Views',
      value: totalViews.toLocaleString(),
      icon: Eye,
      color: 'text-green-600'
    }
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Community Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-sm text-gray-600">{stat.title}</span>
            </div>
            <span className="text-sm font-semibold">{stat.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default TrendingStats;
