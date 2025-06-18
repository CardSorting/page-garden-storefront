
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Target } from 'lucide-react';
import { BadgeConfig } from '@/config/badges';

interface NextGoalCardProps {
  nextBadge: BadgeConfig;
  userStats: {
    apps_published: number;
    total_likes: number;
    total_views: number;
    followers: number;
    reviews_received: number;
  };
}

const NextGoalCard: React.FC<NextGoalCardProps> = ({ nextBadge, userStats }) => {
  return (
    <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-amber-50">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-orange-800">
          <Target className="w-5 h-5" />
          <span>Next Achievement Goal</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 ${nextBadge.bgColor} ${nextBadge.color} rounded-full flex items-center justify-center`}>
            <nextBadge.icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{nextBadge.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{nextBadge.description}</p>
            <div className="flex items-center space-x-4">
              <Progress 
                value={(userStats[nextBadge.requirement.type] / nextBadge.requirement.threshold) * 100} 
                className="flex-1"
              />
              <span className="text-sm font-medium text-gray-700">
                {userStats[nextBadge.requirement.type]} / {nextBadge.requirement.threshold}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NextGoalCard;
