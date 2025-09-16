
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export const useReviewModeration = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Approve review mutation
  const approveReviewMutation = useMutation({
    mutationFn: async ({ reviewId }: { reviewId: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('reviews')
        .update({ status: 'approved' })
        .eq('id', reviewId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: 'approve_review',
          target_type: 'review',
          target_id: reviewId,
          details: {}
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['moderation-reviews'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: "Review approved",
        description: "Review has been approved successfully.",
      });
    },
    onError: (error) => {
      console.error('Error approving review:', error);
      toast({
        title: "Error",
        description: "Failed to approve review. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Reject review mutation
  const rejectReviewMutation = useMutation({
    mutationFn: async ({ reviewId }: { reviewId: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('reviews')
        .update({ status: 'rejected' })
        .eq('id', reviewId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: 'reject_review',
          target_type: 'review',
          target_id: reviewId,
          details: {}
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['moderation-reviews'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: "Review rejected",
        description: "Review has been rejected successfully.",
      });
    },
    onError: (error) => {
      console.error('Error rejecting review:', error);
      toast({
        title: "Error",
        description: "Failed to reject review. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete review mutation
  const deleteReviewMutation = useMutation({
    mutationFn: async ({ reviewId }: { reviewId: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('reviews')
        .update({
          is_deleted: true,
          deleted_at: new Date().toISOString(),
          deleted_by: user.id
        })
        .eq('id', reviewId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: 'delete_review',
          target_type: 'review',
          target_id: reviewId,
          details: {}
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['moderation-reviews'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: "Review deleted",
        description: "Review has been deleted successfully.",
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

  return {
    approveReview: approveReviewMutation.mutate,
    rejectReview: rejectReviewMutation.mutate,
    deleteReview: deleteReviewMutation.mutate,
    isUpdatingReview: approveReviewMutation.isPending || rejectReviewMutation.isPending || deleteReviewMutation.isPending
  };
};
