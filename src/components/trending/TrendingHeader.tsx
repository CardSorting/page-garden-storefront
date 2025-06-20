
import React from 'react';
import { TrendingUp, Trophy, Flame } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TrendingHeader = () => {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center mb-4">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-full mr-4">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Trending Leaderboard
          </h1>
          <p className="text-lg text-gray-600">
            Discover the hottest apps making waves in the community
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center space-x-4 mt-6">
        <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          <Flame className="w-4 h-4 mr-1" />
          Hot Today
        </Badge>
        <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-purple-200">
          <Trophy className="w-4 h-4 mr-1" />
          Top Rated
        </Badge>
      </div>
    </div>
  );
};

export default TrendingHeader;
