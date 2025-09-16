import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useBadges } from '@/hooks/useBadges';
import { MILESTONE_BADGES } from '@/config/badges';
import { App } from '@/hooks/useApps';
import BadgesHero from './badges/BadgesHero';
import NextGoalCard from './badges/NextGoalCard';
import EarnedBadgesGrid from './badges/EarnedBadgesGrid';
import PublishedAppsAnalytics from './analytics/PublishedAppsAnalytics';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
          media_urls,
          is_featured,
          is_hidden,
          is_approved,
          featured_at,
          featured_by,
          hidden_at,
          hidden_by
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
        id: app.id,
        name: app.name,
        description: app.description,
        category: app.category,
        githubUrl: app.github_url,
        demoUrl: app.demo_url,
        iconUrl: app.icon_url,
        imageUrl: app.image_url,
        screenshots: app.screenshots || [],
        technologies: app.technologies || [],
        mediaUrls: (app.media_urls as Record<string, any>) || {},
        userId: app.user_id,
        isFeatured: app.is_featured,
        isHidden: app.is_hidden,
        isApproved: app.is_approved,
        featuredAt: app.featured_at ? new Date(app.featured_at) : null,
        featuredBy: app.featured_by,
        hiddenAt: app.hidden_at ? new Date(app.hidden_at) : null,
        hiddenBy: app.hidden_by,
        viewCount: app.view_count,
        likeCount: app.like_count,
        bookmarkCount: app.bookmark_count,
        reviewCount: app.review_count,
        stars: app.stars,
        forks: app.forks,
        createdAt: app.created_at ? new Date(app.created_at) : null,
        updatedAt: app.updated_at ? new Date(app.updated_at) : null,
        owner: {
          id: profile?.id || '',
          username: profile?.username || '',
          fullName: profile?.full_name || profile?.username || 'Anonymous',
          bio: '',
          avatarUrl: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
          githubUsername: '',
          githubAvatarUrl: '',
          githubConnectedAt: null,
          website: '',
          location: '',
          followerCount: 0,
          followingCount: 0,
          flagCount: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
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

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Next Goal Section - Prominent placement */}
        {nextBadge && (
          <div className="mb-8">
            <NextGoalCard nextBadge={nextBadge} userStats={userStats} />
          </div>
        )}

        {/* Organized Content Tabs */}
        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-2 bg-white/60 backdrop-blur-sm">
            <TabsTrigger value="achievements" className="data-[state=active]:bg-white">
              Achievements & Badges
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white">
              App Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="achievements" className="space-y-6">
            <EarnedBadgesGrid earnedBadges={earnedBadges} userStats={userStats} />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <PublishedAppsAnalytics publishedApps={publishedApps} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default BadgesTab;
