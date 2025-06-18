
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Calendar } from 'lucide-react';
import { ProfileBadge } from '@/components/ui/profile-badge';
import { BadgeConfig } from '@/config/badges';

interface EarnedBadgesGridProps {
  earnedBadges: BadgeConfig[];
  userStats: {
    apps_published: number;
    total_likes: number;
    total_views: number;
    followers: number;
    reviews_received: number;
  };
}

const EarnedBadgesGrid: React.FC<EarnedBadgesGridProps> = ({ earnedBadges, userStats }) => {
  if (earnedBadges.length === 0) {
    return (
      <Card className="border-0 shadow-lg">
        <CardContent className="text-center py-12">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Journey</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            Create and publish your first app to begin earning badges and tracking your developer progress!
          </p>
          <Badge variant="secondary" className="px-4 py-2">
            No badges yet
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-600" />
          <span>Earned Achievements</span>
          <Badge variant="secondary" className="ml-auto">
            {earnedBadges.length} Badges
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {earnedBadges.map((badge) => (
            <div
              key={badge.id}
              className="group relative bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className="relative">
                  <ProfileBadge badge={badge} size="lg" showTooltip={false} />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{badge.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500">Earned recently</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-500">
                  {badge.requirement.type === 'apps_published' && `${userStats?.apps_published || 0} apps published`}
                  {badge.requirement.type === 'total_likes' && `${userStats?.total_likes || 0} total likes`}
                  {badge.requirement.type === 'total_views' && `${userStats?.total_views || 0} total views`}
                  {badge.requirement.type === 'followers' && `${userStats?.followers || 0} followers`}
                  {badge.requirement.type === 'reviews_received' && `${userStats?.reviews_received || 0} reviews received`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default EarnedBadgesGrid;
