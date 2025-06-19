
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export const useCommentModeration = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Delete comment mutation
  const deleteCommentMutation = useMutation({
    mutationFn: async ({ commentId }: { commentId: string }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('app_comments')
        .update({
          is_deleted: true,
          deleted_at: new Date().toISOString(),
          deleted_by: user.id
        })
        .eq('id', commentId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: 'delete_comment',
          target_type: 'comment',
          target_id: commentId,
          details: {}
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: "Comment deleted",
        description: "Comment has been deleted successfully.",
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
    deleteComment: deleteCommentMutation.mutate,
    isUpdatingComment: deleteCommentMutation.isPending
  };
};
