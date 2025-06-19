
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

export const useModerationData = () => {
  const { user } = useAuth();

  const { data: comments = [], isLoading: commentsLoading } = useQuery({
    queryKey: ['moderation-comments'],
    queryFn: async () => {
      const { data: commentsData, error } = await supabase
        .from('app_comments')
        .select(`
          id,
          content,
          created_at,
          flag_count,
          is_flagged,
          is_deleted,
          user_id,
          app_id,
          apps!inner(name),
          profiles!inner(username, full_name, avatar_url)
        `)
        .eq('is_deleted', false)
        .order('flag_count', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      return commentsData.map(comment => ({
        id: comment.id,
        content: comment.content,
        author_name: comment.profiles?.full_name || comment.profiles?.username || 'Anonymous',
        author_avatar: comment.profiles?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
        app_name: comment.apps?.name || 'Unknown App',
        flag_count: comment.flag_count || 0,
        status: comment.is_flagged ? 'flagged' : 'approved',
        created_at: comment.created_at,
        is_flagged: comment.is_flagged || false,
        is_deleted: comment.is_deleted || false
      })) as ModerationComment[];
    },
    enabled: !!user
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ['moderation-reviews'],
    queryFn: async () => {
      const { data: reviewsData, error } = await supabase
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
          app_id,
          apps!inner(name),
          profiles!inner(username, full_name, avatar_url)
        `)
        .eq('is_deleted', false)
        .order('flag_count', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      return reviewsData.map(review => ({
        id: review.id,
        title: review.title,
        content: review.content,
        rating: review.rating,
        author_name: review.profiles?.full_name || review.profiles?.username || 'Anonymous',
        author_avatar: review.profiles?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
        app_name: review.apps?.name || 'Unknown App',
        flag_count: review.flag_count || 0,
        status: review.status || 'pending',
        created_at: review.created_at,
        is_flagged: review.is_flagged || false,
        is_deleted: review.is_deleted || false
      })) as ModerationReview[];
    },
    enabled: !!user
  });

  return {
    comments,
    reviews,
    isLoading: commentsLoading || reviewsLoading
  };
};
