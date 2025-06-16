
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface Review {
  id: string;
  user_id: string;
  app_id: string;
  rating: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  reviewer?: {
    name: string;
    avatar: string;
  };
}

export const useReviews = (appId: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get all reviews for this app
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['reviews', appId],
    queryFn: async () => {
      const { data: reviewsData, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('app_id', appId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Get reviewer profiles
      const userIds = [...new Set(reviewsData.map(review => review.user_id))];
      const { data: profilesData } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', userIds);

      // Combine the data
      return reviewsData.map(review => {
        const profile = profilesData?.find(p => p.id === review.user_id);
        return {
          ...review,
          reviewer: {
            name: profile?.full_name || profile?.username || 'Anonymous',
            avatar: profile?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
          }
        };
      });
    }
  });

  // Get user's review for this app
  const { data: userReview } = useQuery({
    queryKey: ['user-review', appId, user?.id],
    queryFn: async () => {
      if (!user) return null;
      
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('app_id', appId)
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data;
    },
    enabled: !!user
  });

  // Create or update review mutation
  const createReviewMutation = useMutation({
    mutationFn: async (reviewData: { rating: number; title: string; content: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { data, error } = await supabase
        .from('reviews')
        .upsert({
          user_id: user.id,
          app_id: appId,
          ...reviewData
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', appId] });
      queryClient.invalidateQueries({ queryKey: ['user-review', appId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      toast({
        title: "Review submitted",
        description: "Your review has been added successfully.",
      });
    },
    onError: (error) => {
      console.error('Error submitting review:', error);
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete review mutation
  const deleteReviewMutation = useMutation({
    mutationFn: async () => {
      if (!user || !userReview) throw new Error('No review to delete');

      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', userReview.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', appId] });
      queryClient.invalidateQueries({ queryKey: ['user-review', appId, user?.id] });
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      toast({
        title: "Review deleted",
        description: "Your review has been removed.",
      });
    },
    onError: (error) => {
      console.error('Error deleting review:', error);
      toast({
        title: "Error",
        description: "Failed to delete review. Please try again.",
        variant: "destructive"
      });
    }
  });

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  return {
    reviews,
    userReview,
    isLoading,
    averageRating,
    totalReviews: reviews.length,
    createReview: createReviewMutation.mutate,
    deleteReview: deleteReviewMutation.mutate,
    isSubmitting: createReviewMutation.isPending || deleteReviewMutation.isPending
  };
};
