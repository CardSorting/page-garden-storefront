
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Eye, Heart, Users, Star } from 'lucide-react';

interface UserStats {
  apps_published: number;
  total_likes: number;
  total_views: number;
  followers: number;
  reviews_received: number;
}

interface AnalyticsOverviewProps {
  userStats: UserStats;
}

const AnalyticsOverview: React.FC<AnalyticsOverviewProps> = ({ userStats }) => {
  const metrics = [
    {
      title: "Apps Published",
      value: userStats.apps_published,
      icon: TrendingUp,
      color: "blue",
      bgColor: "from-blue-50 to-blue-100",
      iconBg: "bg-blue-600"
    },
    {
      title: "Total Views",
      value: userStats.total_views.toLocaleString(),
      icon: Eye,
      color: "green",
      bgColor: "from-green-50 to-green-100",
      iconBg: "bg-green-600"
    },
    {
      title: "Total Likes",
      value: userStats.total_likes.toLocaleString(),
      icon: Heart,
      color: "red",
      bgColor: "from-red-50 to-red-100",
      iconBg: "bg-red-600"
    },
    {
      title: "Followers",
      value: userStats.followers.toLocaleString(),
      icon: Users,
      color: "purple",
      bgColor: "from-purple-50 to-purple-100",
      iconBg: "bg-purple-600"
    },
    {
      title: "Reviews",
      value: userStats.reviews_received.toLocaleString(),
      icon: Star,
      color: "orange",
      bgColor: "from-orange-50 to-orange-100",
      iconBg: "bg-orange-600"
    }
  ];

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-gray-700" />
          <span>Performance Overview</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {metrics.map((metric) => (
            <div key={metric.title} className={`text-center p-6 bg-gradient-to-br ${metric.bgColor} rounded-xl`}>
              <div className={`w-12 h-12 ${metric.iconBg} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`text-2xl font-bold text-${metric.color}-600 mb-1`}>{metric.value}</div>
              <div className={`text-xs text-${metric.color}-700 font-medium`}>{metric.title}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyticsOverview;
