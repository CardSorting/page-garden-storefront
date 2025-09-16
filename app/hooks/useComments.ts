
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useFlagBlock } from '@/contexts/FlagBlockContext';
import { toast } from '@/hooks/use-toast';
import { DatabaseService } from '@/services/database';
import { appComments } from '../db/schema';

export type Comment = typeof appComments.$inferSelect & {
  commenter?: {
    name: string;
    avatar: string;
  };
};

export const useComments = (appId: string) => {
  const { user } = useAuth();
  const { isUserBlocked } = useFlagBlock();
  const queryClient = useQueryClient();

  // Get all comments for this app
  const { data: comments = [], isLoading } = useQuery({
    queryKey: ['comments', appId],
    queryFn: async () => {
      const commentsData = await DatabaseService.getCommentsByAppId(appId);
      
      // Filter out comments from blocked users
      const filteredComments = commentsData.filter(comment => {
        return !isUserBlocked(comment.userId);
      });

      return filteredComments;
    }
  });

  // Create comment mutation
  const createCommentMutation = useMutation({
    mutationFn: async (commentData: { content: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const commentDataWithIds = {
        userId: user.id,
        appId: appId,
        content: commentData.content
      };

      return await DatabaseService.createComment(commentDataWithIds);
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

      await DatabaseService.deleteComment(commentId, user.id);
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
