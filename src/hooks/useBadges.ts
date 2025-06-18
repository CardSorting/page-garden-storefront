
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { MILESTONE_BADGES, BadgeConfig } from '@/config/badges';

interface UserStats {
  apps_published: number;
  total_likes: number;
  total_views: number;
  followers: number;
  reviews_received: number;
}

export const useBadges = (userId?: string) => {
  // Get user statistics
  const { data: userStats, isLoading } = useQuery({
    queryKey: ['user-stats', userId],
    queryFn: async (): Promise<UserStats> => {
      if (!userId) return {
        apps_published: 0,
        total_likes: 0,
        total_views: 0,
        followers: 0,
        reviews_received: 0
      };

      // Get published apps count and total metrics
      const { data: apps } = await supabase
        .from('apps')
        .select('id, like_count, view_count')
        .eq('user_id', userId);

      // Get follower count from profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('follower_count')
        .eq('id', userId)
        .single();

      // Get reviews received count
      const { data: reviews } = await supabase
        .from('reviews')
        .select('id')
        .in('app_id', apps?.map(app => app.id) || []);

      const totalLikes = apps?.reduce((sum, app) => sum + (app.like_count || 0), 0) || 0;
      const totalViews = apps?.reduce((sum, app) => sum + (app.view_count || 0), 0) || 0;

      return {
        apps_published: apps?.length || 0,
        total_likes: totalLikes,
        total_views: totalViews,
        followers: profile?.follower_count || 0,
        reviews_received: reviews?.length || 0
      };
    },
    enabled: !!userId
  });

  // Calculate earned badges
  const earnedBadges = useMemo(() => {
    if (!userStats) return [];

    return MILESTONE_BADGES.filter(badge => {
      const userValue = userStats[badge.requirement.type];
      return userValue >= badge.requirement.threshold;
    });
  }, [userStats]);

  return {
    earnedBadges,
    userStats,
    isLoading
  };
};
