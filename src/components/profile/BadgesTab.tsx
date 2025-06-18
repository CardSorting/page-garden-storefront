
import React from 'react';
import { useBadges } from '@/hooks/useBadges';
import { MILESTONE_BADGES } from '@/config/badges';
import BadgesHero from './badges/BadgesHero';
import NextGoalCard from './badges/NextGoalCard';
import AnalyticsDashboard from './analytics/AnalyticsDashboard';
import EarnedBadgesGrid from './badges/EarnedBadgesGrid';

interface BadgesTabProps {
  userId?: string;
}

const BadgesTab: React.FC<BadgesTabProps> = ({ userId }) => {
  const { earnedBadges, userStats, isLoading } = useBadges(userId);

  const nextBadge = MILESTONE_BADGES.find(badge => {
    if (!userStats) return null;
    const userValue = userStats[badge.requirement.type];
    return userValue < badge.requirement.threshold;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading your achievements...</p>
        </div>
      </div>
    );
  }

  if (!userStats) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <BadgesHero earnedBadgesCount={earnedBadges.length} userStats={userStats} />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Next Goal Section */}
        {nextBadge && (
          <NextGoalCard nextBadge={nextBadge} userStats={userStats} />
        )}

        {/* Analytics Dashboard */}
        <AnalyticsDashboard userStats={userStats} />

        {/* Earned Badges Section */}
        <EarnedBadgesGrid earnedBadges={earnedBadges} userStats={userStats} />
      </div>
    </div>
  );
};

export default BadgesTab;
