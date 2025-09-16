
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useFlagBlock } from '@/contexts/FlagBlockContext';
import { toast } from '@/hooks/use-toast';

export interface Comment {
  id: string;
  user_id: string;
  app_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  upvote_count: number;
  downvote_count: number;
  commenter?: {
    name: string;
    avatar: string;
  };
}

export const useComments = (appId: string) => {
  const { user } = useAuth();
  const { isUserBlocked } = useFlagBlock();
  const queryClient = useQueryClient();

  // Get all comments for this app
  const { data: comments = [], isLoading } = useQuery({
    queryKey: ['comments', appId],
    queryFn: async () => {
      const { data: commentsData, error } = await supabase
        .from('app_comments')
        .select('*')
        .eq('app_id', appId)
        .eq('is_deleted', false)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Get commenter profiles
      const userIds = [...new Set(commentsData.map(comment => comment.user_id))];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', userIds);

      // Filter out comments from blocked users and combine the data
      const filteredComments = commentsData.filter(comment => {
        return !isUserBlocked(comment.user_id);
      });

      return filteredComments.map(comment => {
        const profile = profilesData?.find(p => p.id === comment.user_id);
        return {
          ...comment,
          upvote_count: comment.upvote_count || 0,
          downvote_count: comment.downvote_count || 0,
          commenter: {
            name: profile?.full_name || profile?.username || 'Anonymous',
            avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
          }
        };
      });
    }
  });

  // Create comment mutation
  const createCommentMutation = useMutation({
    mutationFn: async (commentData: { content: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { data, error } = await supabase
        .from('app_comments')
        .insert({
          user_id: user.id,
          app_id: appId,
          content: commentData.content
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', appId] });
      toast({
        title: "Comment posted",
        description: "Your comment has been added successfully.",
      });
    },
    onError: (error) => {
      console.error('Error posting comment:', error);
      toast({
        title: "Error",
        description: "Failed to post comment. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete comment mutation
  const deleteCommentMutation = useMutation({
    mutationFn: async (commentId: string) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('app_comments')
        .delete()
        .eq('id', commentId)
        .eq('user_id', user.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', appId] });
      toast({
        title: "Comment deleted",
        description: "Your comment has been removed.",
      });
    },
    onError: (error) => {
      console.error('Error deleting comment:', error);
      toast({
        title: "Error",
        description: "Failed to delete comment. Please try again.",
        variant: "destructive"
      });
    }
  });

  return {
    comments,
    isLoading,
    totalComments: comments.length,
    createComment: createCommentMutation.mutate,
    deleteComment: deleteCommentMutation.mutate,
    isSubmitting: createCommentMutation.isPending || deleteCommentMutation.isPending
  };
};
