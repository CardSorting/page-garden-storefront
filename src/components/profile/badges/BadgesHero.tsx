
import React from 'react';
import { Trophy, TrendingUp } from 'lucide-react';

interface BadgesHeroProps {
  earnedBadgesCount: number;
  userStats: {
    apps_published: number;
    total_likes: number;
    total_views: number;
    followers: number;
  };
}

const BadgesHero: React.FC<BadgesHeroProps> = ({ earnedBadgesCount, userStats }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      
      {/* Simplified hero content */}
      <div className="relative px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Trophy className="w-5 h-5" />
              <span className="font-medium">Developer Dashboard</span>
            </div>
            <h1 className="text-5xl font-bold mb-4">Your Journey</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Track your progress, celebrate achievements, and analyze your app performance
            </p>
          </div>
          
          {/* Key Stats - Simplified */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
              <div className="text-3xl font-bold mb-1">{earnedBadgesCount}</div>
              <div className="text-blue-100 text-sm font-medium">Badges</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
              <div className="text-3xl font-bold mb-1">{userStats.apps_published}</div>
              <div className="text-blue-100 text-sm font-medium">Apps</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
              <div className="text-3xl font-bold mb-1">{userStats.total_views.toLocaleString()}</div>
              <div className="text-blue-100 text-sm font-medium">Views</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
              <div className="text-3xl font-bold mb-1">{userStats.total_likes.toLocaleString()}</div>
              <div className="text-blue-100 text-sm font-medium">Likes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgesHero;
