
import React from 'react';
import { TrendingUp, Trophy, Flame, Sparkles, Zap, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TrendingHeader = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 opacity-60"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,theme(colors.orange.100),transparent_70%)] opacity-40"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,theme(colors.red.100),transparent_70%)] opacity-40"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-2 h-2 bg-orange-400 rounded-full opacity-30 animate-[float_6s_ease-in-out_infinite]"></div>
        <div className="absolute top-[60%] left-[25%] w-1 h-1 bg-red-400 rounded-full opacity-40 animate-[float_4s_ease-in-out_infinite_1s]"></div>
        <div className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-pink-400 rounded-full opacity-35 animate-[float_5s_ease-in-out_infinite_2s]"></div>
        <div className="absolute bottom-[20%] right-[35%] w-2 h-2 bg-yellow-400 rounded-full opacity-25 animate-[float_7s_ease-in-out_infinite_0.5s]"></div>
        <div className="absolute top-[45%] right-[10%] w-1 h-1 bg-purple-400 rounded-full opacity-30 animate-[float_6s_ease-in-out_infinite_3s]"></div>
      </div>
      
      <div className="relative text-center py-12 lg:py-16">
        <div className="flex flex-col items-center mb-8 lg:mb-10">
          {/* Icon with modern styling */}
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl blur-xl opacity-20 scale-110 animate-pulse"></div>
            <div className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-4 lg:p-5 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300">
              <TrendingUp className="w-10 h-10 lg:w-12 lg:h-12 text-white drop-shadow-sm" />
            </div>
          </div>
          
          {/* Enhanced typography */}
          <div className="space-y-3 lg:space-y-4 max-w-4xl mx-auto px-4">
            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight tracking-tight">
              Trending Apps
            </h1>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-orange-500 animate-pulse" />
              <span className="text-lg lg:text-xl font-semibold text-orange-600">Live Dashboard</span>
              <Star className="w-5 h-5 text-orange-500 animate-pulse" />
            </div>
            <p className="text-lg lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Discover the hottest apps making waves in our community
            </p>
            <p className="text-base lg:text-lg text-gray-500 max-w-2xl mx-auto">
              Real-time rankings • Community driven • Updated live
            </p>
          </div>
        </div>
        
        {/* Enhanced badges with better spacing and animations */}
        <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4 px-4">
          <Badge 
            variant="secondary" 
            className="bg-gradient-to-r from-orange-100 to-red-100 text-orange-800 border-orange-200 px-4 py-2 text-sm lg:text-base font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Flame className="w-4 h-4 mr-2 animate-pulse" />
            Hot Today
          </Badge>
          <Badge 
            variant="secondary" 
            className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-200 px-4 py-2 text-sm lg:text-base font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Trophy className="w-4 h-4 mr-2" />
            Top Rated
          </Badge>
          <Badge 
            variant="secondary" 
            className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border-blue-200 px-4 py-2 text-sm lg:text-base font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            Rising Stars
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default TrendingHeader;
