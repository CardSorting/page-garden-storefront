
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
    <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white/90 backdrop-blur-xl hover:bg-white hover:scale-[1.02] transform-gpu">
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
      <div className="absolute inset-[1px] bg-white rounded-lg"></div>
      
      {/* Ranking glow effect */}
      {rank <= 3 && (
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-lg opacity-20 blur-md animate-pulse"></div>
      )}
      
      <CardContent className="relative p-4 lg:p-6 z-10">
        {/* Mobile Layout - Simplified and Vertical */}
        <div className="lg:hidden">
          <div className="flex flex-col space-y-4">
            {/* Top row - Rank and Image centered */}
            <div className="flex items-center justify-between">
              <div className="flex-shrink-0">
                <RankBadge rank={rank} />
              </div>
              
              <div className="flex-shrink-0 relative group">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shadow-lg">
                  <img
                    src={app.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=80&h=80&fit=crop'}
                    alt={app.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* App name - larger and more prominent */}
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
                {app.name}
              </h3>
              {showTrendingBadge && (
                <div className="flex justify-center">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    🔥 Hot
                  </span>
                </div>
              )}
            </div>
            
            {/* Stats - simplified and larger */}
            <div className="flex justify-center">
              <AppStats app={app} />
            </div>
          </div>
        </div>

        {/* Desktop Layout - Full */}
        <div className="hidden lg:block">
          <div className="flex items-start space-x-3 lg:space-x-4">
            <div className="flex-shrink-0 relative">
              <RankBadge rank={rank} />
              {/* Rank glow */}
              {rank <= 3 && (
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-30 blur-lg scale-150 animate-pulse"></div>
              )}
            </div>
            
            <div className="flex-shrink-0 relative group">
              <AppImage imageUrl={app.image_url} name={app.name} />
              {/* Image hover effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1 min-w-0">
                  <AppHeader app={app} showTrendingBadge={showTrendingBadge} />
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2 lg:line-clamp-1 leading-relaxed">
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
        </div>
      </CardContent>
    </Card>
  );
};

export default LeaderboardCard;
