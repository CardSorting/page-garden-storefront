
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export const useAppInteractions = (appId: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get user's interactions for this app
  const { data: userInteractions = [] } = useQuery({
    queryKey: ['app-interactions', appId, user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('app_interactions')
        .select('interaction_type')
        .eq('app_id', appId)
        .eq('user_id', user.id);

      if (error) throw error;
      return data.map(item => item.interaction_type);
    },
    enabled: !!user
  });

  const isLiked = userInteractions.includes('like');
  const isBookmarked = userInteractions.includes('bookmark');

  // Toggle like mutation
  const toggleLikeMutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User must be authenticated');

      if (isLiked) {
        // Remove like
        const { error } = await supabase
          .from('app_interactions')
          .delete()
          .eq('app_id', appId)
          .eq('user_id', user.id)
          .eq('interaction_type', 'like');
        
        if (error) throw error;
      } else {
        // Add like
        const { error } = await supabase
          .from('app_interactions')
          .upsert({
            app_id: appId,
            user_id: user.id,
            interaction_type: 'like'
          });
        
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['app-interactions', appId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      toast({
        title: isLiked ? "Removed from likes" : "Added to likes",
        description: isLiked ? "App removed from your liked apps" : "App added to your liked apps",
      });
    },
    onError: (error) => {
      console.error('Error toggling like:', error);
      toast({
        title: "Error",
        description: "Failed to update like status. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Toggle bookmark mutation
  const toggleBookmarkMutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User must be authenticated');

      if (isBookmarked) {
        // Remove bookmark
        const { error } = await supabase
          .from('app_interactions')
          .delete()
          .eq('app_id', appId)
          .eq('user_id', user.id)
          .eq('interaction_type', 'bookmark');
        
        if (error) throw error;
      } else {
        // Add bookmark
        const { error } = await supabase
          .from('app_interactions')
          .upsert({
            app_id: appId,
            user_id: user.id,
            interaction_type: 'bookmark'
          });
        
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['app-interactions', appId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      toast({
        title: isBookmarked ? "Removed from bookmarks" : "Added to bookmarks",
        description: isBookmarked ? "App removed from your bookmarks" : "App added to your bookmarks",
      });
    },
    onError: (error) => {
      console.error('Error toggling bookmark:', error);
      toast({
        title: "Error",
        description: "Failed to update bookmark status. Please try again.",
        variant: "destructive"
      });
    }
  });

  return {
    isLiked,
    isBookmarked,
    toggleLike: toggleLikeMutation.mutate,
    toggleBookmark: toggleBookmarkMutation.mutate,
    isToggling: toggleLikeMutation.isPending || toggleBookmarkMutation.isPending
  };
};
