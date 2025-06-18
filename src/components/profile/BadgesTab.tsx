
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useBadges } from '@/hooks/useBadges';
import { MILESTONE_BADGES } from '@/config/badges';
import { App } from '@/hooks/useApps';
import BadgesHero from './badges/BadgesHero';
import NextGoalCard from './badges/NextGoalCard';
import AnalyticsDashboard from './analytics/AnalyticsDashboard';
import EarnedBadgesGrid from './badges/EarnedBadgesGrid';
import PublishedAppsAnalytics from './analytics/PublishedAppsAnalytics';

interface BadgesTabProps {
  userId?: string;
}

const BadgesTab: React.FC<BadgesTabProps> = ({ userId }) => {
  const { earnedBadges, userStats, isLoading } = useBadges(userId);

  // Get user's published apps with detailed analytics
  const { data: publishedApps = [], isLoading: appsLoading } = useQuery({
    queryKey: ['user-published-apps-analytics', userId],
    queryFn: async (): Promise<App[]> => {
      if (!userId) return [];
      
      const { data: apps, error: appsError } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          description,
          category,
          image_url,
          icon_url,
          like_count,
          view_count,
          bookmark_count,
          review_count,
          stars,
          forks,
          created_at,
          updated_at,
          user_id,
          github_url,
          demo_url,
          technologies,
          screenshots,
          media_urls
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (appsError) throw appsError;
      if (!apps) return [];

      // Get the user's profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .eq('id', userId)
        .single();

      if (profileError) console.error('Error fetching profile:', profileError);

      return apps.map(app => ({
        ...app,
        screenshots: app.screenshots || [],
        media_urls: (app.media_urls as Record<string, any>) || {},
        owner: {
          name: profile?.full_name || profile?.username || 'Anonymous',
          avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
        }
      }));
    },
    enabled: !!userId
  });

  const nextBadge = MILESTONE_BADGES.find(badge => {
    if (!userStats) return null;
    const userValue = userStats[badge.requirement.type];
    return userValue < badge.requirement.threshold;
  });

  if (isLoading || appsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading your achievements and analytics...</p>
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

        {/* Published Apps Analytics */}
        <PublishedAppsAnalytics publishedApps={publishedApps} />

        {/* General Analytics Dashboard */}
        <AnalyticsDashboard userStats={userStats} />

        {/* Earned Badges Section */}
        <EarnedBadgesGrid earnedBadges={earnedBadges} userStats={userStats} />
      </div>
    </div>
  );
};

export default BadgesTab;
