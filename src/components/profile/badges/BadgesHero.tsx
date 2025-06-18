
import React from 'react';
import { Trophy } from 'lucide-react';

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
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Trophy className="w-5 h-5" />
            <span className="font-medium">Achievement Center</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Your Developer Journey</h1>
          <p className="text-xl text-blue-100 mb-8">Track your progress and celebrate your milestones</p>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold">{earnedBadgesCount}</div>
              <div className="text-blue-100">Badges Earned</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold">{userStats.apps_published}</div>
              <div className="text-blue-100">Apps Published</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold">{userStats.total_views}</div>
              <div className="text-blue-100">Total Views</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="text-2xl font-bold">{userStats.total_likes}</div>
              <div className="text-blue-100">Total Likes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BadgesHero;
