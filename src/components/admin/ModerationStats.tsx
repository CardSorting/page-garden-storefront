
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Star, 
  Upload, 
  Flag, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  TrendingUp,
  Users,
  Eye
} from 'lucide-react';

interface StatCard {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color: string;
}

const ModerationStats = () => {
  const stats: StatCard[] = [
    {
      title: 'Pending Reviews',
      value: 12,
      change: '+3 today',
      trend: 'up',
      icon: <Clock className="w-5 h-5" />,
      color: 'text-yellow-600'
    },
    {
      title: 'Flagged Content',
      value: 5,
      change: '-2 resolved',
      trend: 'down',
      icon: <Flag className="w-5 h-5" />,
      color: 'text-red-600'
    },
    {
      title: 'Auto-Approved',
      value: 89,
      change: '+15 today',
      trend: 'up',
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'text-green-600'
    },
    {
      title: 'Response Time',
      value: '2.3h',
      change: '-30min avg',
      trend: 'down',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-blue-600'
    }
  ];

  const contentBreakdown = [
    { type: 'Comments', pending: 8, approved: 156, rejected: 12, total: 176 },
    { type: 'Reviews', pending: 4, approved: 89, rejected: 7, total: 100 },
    { type: 'Apps', pending: 2, approved: 45, rejected: 3, total: 50 }
  ];

  const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return '↗';
      case 'down':
        return '↘';
      default:
        return '→';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'neutral', isPositive: boolean) => {
    if (trend === 'neutral') return 'text-gray-500';
    const isGood = (trend === 'up' && isPositive) || (trend === 'down' && !isPositive);
    return isGood ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  {stat.change && (
                    <p className={`text-xs flex items-center gap-1 ${getTrendColor(stat.trend!, stat.title.includes('Approved') || stat.title.includes('resolved'))}`}>
                      <span>{getTrendIcon(stat.trend!)}</span>
                      {stat.change}
                    </p>
                  )}
                </div>
                <div className={`${stat.color} bg-opacity-10 p-3 rounded-full`}>
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Content Moderation Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contentBreakdown.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.type}</span>
                  <Badge variant="outline">{item.total} total</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Pending: {item.pending}</span>
                    <span>Approved: {item.approved}</span>
                    <span>Rejected: {item.rejected}</span>
                  </div>
                  <Progress 
                    value={(item.approved / item.total) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Moderation Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                <Flag className="w-4 h-4 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">High Priority</p>
                  <p className="text-xs text-red-700">3 comments flagged for harassment</p>
                </div>
                <Badge variant="destructive">Urgent</Badge>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                <Clock className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">Review Backlog</p>
                  <p className="text-xs text-yellow-700">12 items pending for 24+ hours</p>
                </div>
                <Badge variant="secondary">Medium</Badge>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                <Users className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-800">User Reports</p>
                  <p className="text-xs text-blue-700">New spam detection patterns identified</p>
                </div>
                <Badge variant="outline">Info</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Quick Moderation Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <MessageSquare className="w-8 h-8 text-blue-600" />
                <Badge variant="destructive">5</Badge>
              </div>
              <h3 className="font-medium">Review Flagged Comments</h3>
              <p className="text-sm text-gray-600">Handle reported content quickly</p>
            </div>
            
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <Star className="w-8 h-8 text-yellow-600" />
                <Badge variant="secondary">12</Badge>
              </div>
              <h3 className="font-medium">Approve Pending Reviews</h3>
              <p className="text-sm text-gray-600">Batch approve quality reviews</p>
            </div>
            
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between mb-2">
                <Upload className="w-8 h-8 text-green-600" />
                <Badge variant="outline">2</Badge>
              </div>
              <h3 className="font-medium">Review App Submissions</h3>
              <p className="text-sm text-gray-600">Evaluate new app submissions</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ModerationStats;
