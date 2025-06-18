
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface CommentVote {
  id: string;
  user_id: string;
  comment_id: string;
  vote_type: 'upvote' | 'downvote';
  created_at: string;
  updated_at: string;
}

export const useCommentVotes = (commentId: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get current user's vote for this comment
  const { data: userVote } = useQuery({
    queryKey: ['comment-vote', commentId, user?.id],
    queryFn: async () => {
      if (!user) return null;
      
      const { data, error } = await supabase
        .from('comment_votes')
        .select('*')
        .eq('comment_id', commentId)
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!user
  });

  // Vote mutation
  const voteMutation = useMutation({
    mutationFn: async ({ voteType }: { voteType: 'upvote' | 'downvote' }) => {
      if (!user) throw new Error('User must be authenticated');

      if (userVote) {
        // Update existing vote or delete if same type
        if (userVote.vote_type === voteType) {
          // Remove vote if clicking same button
          const { error } = await supabase
            .from('comment_votes')
            .delete()
            .eq('id', userVote.id);
          
          if (error) throw error;
          return null;
        } else {
          // Update vote type
          const { data, error } = await supabase
            .from('comment_votes')
            .update({ vote_type: voteType })
            .eq('id', userVote.id)
            .select()
            .single();
          
          if (error) throw error;
          return data;
        }
      } else {
        // Create new vote
        const { data, error } = await supabase
          .from('comment_votes')
          .insert({
            user_id: user.id,
            comment_id: commentId,
            vote_type: voteType
          })
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['comment-vote', commentId] });
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
    onError: (error) => {
      console.error('Error voting on comment:', error);
      toast({
        title: "Error",
        description: "Failed to vote on comment. Please try again.",
        variant: "destructive"
      });
    }
  });

  const vote = (voteType: 'upvote' | 'downvote') => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to vote on comments.",
        variant: "destructive"
      });
      return;
    }
    voteMutation.mutate({ voteType });
  };

  return {
    userVote,
    vote,
    isVoting: voteMutation.isPending
  };
};
