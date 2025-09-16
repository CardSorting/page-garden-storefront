
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { reviews } from '../db/schema';

export type Review = typeof reviews.$inferSelect & {
  reviewer?: {
    name: string;
    avatar: string;
  };
};

export const useReviews = (appId: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get all reviews for this app
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['reviews', appId],
    queryFn: async () => {
      const response = await fetch(`/api/apps/${appId}/reviews`);
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      return await response.json();
    }
  });

  // Find the user's review from the main reviews list
  const userReview = user ? reviews.find(review => review.userId === user.id) : null;

  // Create or update review mutation
  const createReviewMutation = useMutation({
    mutationFn: async (reviewData: { rating: number; title: string; content: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const reviewDataWithIds = {
        userId: user.id,
        ...reviewData
      };

      const response = await fetch(`/api/apps/${appId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewDataWithIds),
      });

      if (!response.ok) {
        throw new Error('Failed to create review');
      }

      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', appId] });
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

      const response = await fetch(`/api/reviews/${userReview.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id }),
      });

      if (!response.ok) {
        throw new Error('Failed to delete review');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews', appId] });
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
