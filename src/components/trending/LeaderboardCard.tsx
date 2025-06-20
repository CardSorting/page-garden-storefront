
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { App } from '@/hooks/useApps';
import RankBadge from './RankBadge';
import AppImage from './AppImage';
import AppHeader from './AppHeader';
import DeveloperInfo from './DeveloperInfo';
import AppStats from './AppStats';
import AppActions from './AppActions';

interface LeaderboardCardProps {
  app: App;
  rank: number;
  user: any;
  showTrendingBadge?: boolean;
}

const LeaderboardCard: React.FC<LeaderboardCardProps> = ({
  app,
  rank,
  user,
  showTrendingBadge = false
}) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <RankBadge rank={rank} />
          <AppImage imageUrl={app.image_url} name={app.name} />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <AppHeader app={app} showTrendingBadge={showTrendingBadge} />
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {app.description}
                </p>

                <DeveloperInfo app={app} />
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <AppStats app={app} />
              <AppActions app={app} user={user} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeaderboardCard;
