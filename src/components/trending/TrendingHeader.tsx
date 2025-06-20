
import React from 'react';
import { TrendingUp, Trophy, Flame, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TrendingHeader = () => {
  return (
    <div className="text-center relative">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-4 left-1/4 w-2 h-2 bg-orange-300 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-8 right-1/3 w-1 h-1 bg-red-400 rounded-full opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute bottom-4 left-1/3 w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-50 animate-pulse delay-500"></div>
      </div>
      
      <div className="flex flex-col items-center mb-6 lg:mb-8">
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-3 lg:p-4 rounded-2xl mb-4 shadow-lg">
          <TrendingUp className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
        </div>
        
        <div className="space-y-2 lg:space-y-3">
          <h1 className="text-3xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Trending Leaderboard
          </h1>
          <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Discover the hottest apps making waves in the community
          </p>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4">
        <Badge variant="secondary" className="bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 border-orange-200 px-3 py-1.5">
          <Flame className="w-4 h-4 mr-1.5" />
          Hot Today
        </Badge>
        <Badge variant="secondary" className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-200 px-3 py-1.5">
          <Trophy className="w-4 h-4 mr-1.5" />
          Top Rated
        </Badge>
        <Badge variant="secondary" className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border-blue-200 px-3 py-1.5">
          <Sparkles className="w-4 h-4 mr-1.5" />
          Rising Stars
        </Badge>
      </div>
    </div>
  );
};

export default TrendingHeader;
