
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
    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 bg-white/80 backdrop-blur-sm hover:bg-white hover:scale-[1.01]">
      <CardContent className="p-4 lg:p-6">
        <div className="flex items-start space-x-3 lg:space-x-4">
          <div className="flex-shrink-0">
            <RankBadge rank={rank} />
          </div>
          
          <div className="flex-shrink-0">
            <AppImage imageUrl={app.image_url} name={app.name} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1 min-w-0">
                <AppHeader app={app} showTrendingBadge={showTrendingBadge} />
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2 lg:line-clamp-1">
                  {app.description}
                </p>

                <DeveloperInfo app={app} />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mt-4 space-y-3 lg:space-y-0">
              <AppStats app={app} />
              <div className="flex-shrink-0">
                <AppActions app={app} user={user} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeaderboardCard;
