
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface ModerationComment {
  id: string;
  content: string;
  author_name: string;
  author_avatar: string;
  app_name: string;
  flag_count: number;
  status: string;
  created_at: string;
  is_flagged: boolean;
  is_deleted: boolean;
}

export interface ModerationReview {
  id: string;
  title: string;
  content: string;
  rating: number;
  author_name: string;
  author_avatar: string;
  app_name: string;
  flag_count: number;
  status: string;
  created_at: string;
  is_flagged: boolean;
  is_deleted: boolean;
}

export interface FlaggedApp {
  id: string;
  app_name: string;
  app_id: string;
  reason: string;
  details: string;
  flagged_by: string;
  flagger_name: string;
  created_at: string;
  status: string;
}

export const useModerationData = () => {
  const { user } = useAuth();

  const { data: comments = [], isLoading: commentsLoading } = useQuery({
    queryKey: ['moderation-comments'],
    queryFn: async () => {
      // First get comments
      const { data: commentsData, error: commentsError } = await supabase
        .from('app_comments')
        .select(`
          id,
          content,
          created_at,
          flag_count,
          is_flagged,
          is_deleted,
          user_id,
          app_id
        `)
        .eq('is_deleted', false)
        .order('flag_count', { ascending: false })
        .order('created_at', { ascending: false });

      if (commentsError) throw commentsError;

      // Get associated apps
      const appIds = [...new Set(commentsData.map(comment => comment.app_id))];
      const { data: appsData, error: appsError } = await supabase
        .from('apps')
        .select('id, name')
        .in('id', appIds);

      if (appsError) throw appsError;

      // Get associated profiles
      const userIds = [...new Set(commentsData.map(comment => comment.user_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      console.log('Profiles data:', profilesData);

      return commentsData.map(comment => {
        const app = appsData.find(a => a.id === comment.app_id);
        const profile = profilesData.find(p => p.id === comment.user_id);
        
        console.log(`Comment ${comment.id} - Profile:`, profile);

        return {
          id: comment.id,
          content: comment.content,
          author_name: profile?.full_name || profile?.username || 'Anonymous',
          author_avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
          app_name: app?.name || 'Unknown App',
          flag_count: comment.flag_count || 0,
          status: comment.is_flagged ? 'flagged' : 'approved',
          created_at: comment.created_at,
          is_flagged: comment.is_flagged || false,
          is_deleted: comment.is_deleted || false
        };
      }) as ModerationComment[];
    },
    enabled: !!user
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ['moderation-reviews'],
    queryFn: async () => {
      // First get reviews
      const { data: reviewsData, error: reviewsError } = await supabase
        .from('reviews')
        .select(`
          id,
          title,
          content,
          rating,
          status,
          created_at,
          flag_count,
          is_flagged,
          is_deleted,
          user_id,
          app_id
        `)
        .eq('is_deleted', false)
        .order('flag_count', { ascending: false })
        .order('created_at', { ascending: false });

      if (reviewsError) throw reviewsError;

      // Get associated apps
      const appIds = [...new Set(reviewsData.map(review => review.app_id))];
      const { data: appsData, error: appsError } = await supabase
        .from('apps')
        .select('id, name')
        .in('id', appIds);

      if (appsError) throw appsError;

      // Get associated profiles
      const userIds = [...new Set(reviewsData.map(review => review.user_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      return reviewsData.map(review => {
        const app = appsData.find(a => a.id === review.app_id);
        const profile = profilesData.find(p => p.id === review.user_id);

        return {
          id: review.id,
          title: review.title,
          content: review.content,
          rating: review.rating,
          author_name: profile?.full_name || profile?.username || 'Anonymous',
          author_avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
          app_name: app?.name || 'Unknown App',
          flag_count: review.flag_count || 0,
          status: review.status || 'pending',
          created_at: review.created_at,
          is_flagged: review.is_flagged || false,
          is_deleted: review.is_deleted || false
        };
      }) as ModerationReview[];
    },
    enabled: !!user
  });

  const { data: flaggedApps = [], isLoading: flaggedAppsLoading } = useQuery({
    queryKey: ['flagged-apps'],
    queryFn: async () => {
      // Get app flags from admin_actions table
      const { data: flagsData, error: flagsError } = await supabase
        .from('admin_actions')
        .select(`
          id,
          target_id,
          details,
          created_at,
          admin_id
        `)
        .eq('action_type', 'flag_app')
        .eq('target_type', 'app')
        .order('created_at', { ascending: false });

      if (flagsError) throw flagsError;

      console.log('App flags data:', flagsData);

      if (flagsData.length === 0) {
        return [];
      }

      // Get app details for flagged apps
      const appIds = [...new Set(flagsData.map(flag => flag.target_id).filter(Boolean))];
      const { data: appsData, error: appsError } = await supabase
        .from('apps')
        .select('id, name')
        .in('id', appIds);

      if (appsError) throw appsError;

      // Get flagger profiles
      const flaggerIds = [...new Set(flagsData.map(flag => flag.admin_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username, full_name')
        .in('id', flaggerIds);

      if (profilesError) throw profilesError;

      return flagsData.map(flag => {
        const app = appsData.find(a => a.id === flag.target_id);
        const flagger = profilesData.find(p => p.id === flag.admin_id);
        const details = flag.details as any;

        return {
          id: flag.id,
          app_name: details?.app_name || app?.name || 'Unknown App',
          app_id: flag.target_id || '',
          reason: details?.reason || 'Unknown',
          details: details?.details || '',
          flagged_by: flag.admin_id,
          flagger_name: flagger?.full_name || flagger?.username || 'Anonymous',
          created_at: flag.created_at,
          status: 'pending'
        };
      }) as FlaggedApp[];
    },
    enabled: !!user
  });

  return {
    comments,
    reviews,
    flaggedApps,
    isLoading: commentsLoading || reviewsLoading || flaggedAppsLoading
  };
};
