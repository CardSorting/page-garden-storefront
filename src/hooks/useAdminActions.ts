
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface AdminAction {
  id: string;
  admin_id: string;
  action_type: string;
  target_type: string | null;
  target_id: string | null;
  details: Record<string, any> | null;
  created_at: string;
  profiles?: {
    username: string | null;
    full_name: string | null;
    avatar_url: string | null;
  } | null;
}

export const useAdminActions = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Get admin actions log - Fixed query to properly join profiles
  const { data: adminActions = [], isLoading } = useQuery({
    queryKey: ['admin-actions'],
    queryFn: async () => {
      // First get admin actions
      const { data: actionsData, error: actionsError } = await supabase
        .from('admin_actions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (actionsError) throw actionsError;

      // Then get profiles for each admin
      const adminIds = [...new Set(actionsData.map(action => action.admin_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', adminIds);

      if (profilesError) throw profilesError;

      // Combine the data
      const combinedData = actionsData.map(action => ({
        ...action,
        profiles: profilesData.find(profile => profile.id === action.admin_id) || null
      }));

      return combinedData as AdminAction[];
    },
    enabled: !!user
  });

  // Feature app mutation
  const featureAppMutation = useMutation({
    mutationFn: async ({ appId, featured }: { appId: string; featured: boolean }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('apps')
        .update({
          is_featured: featured,
          featured_at: featured ? new Date().toISOString() : null,
          featured_by: featured ? user.id : null
        })
        .eq('id', appId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: featured ? 'feature_app' : 'unfeature_app',
          target_type: 'app',
          target_id: appId,
          details: { featured }
        });
    },
    onSuccess: (_, { featured }) => {
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: featured ? "App featured" : "App unfeatured",
        description: `App has been ${featured ? 'featured' : 'unfeatured'} successfully.`,
      });
    },
    onError: (error) => {
      console.error('Error updating app feature status:', error);
      toast({
        title: "Error",
        description: "Failed to update app status. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Hide app mutation
  const hideAppMutation = useMutation({
    mutationFn: async ({ appId, hidden }: { appId: string; hidden: boolean }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('apps')
        .update({
          is_hidden: hidden,
          hidden_at: hidden ? new Date().toISOString() : null,
          hidden_by: hidden ? user.id : null
        })
        .eq('id', appId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: hidden ? 'hide_app' : 'unhide_app',
          target_type: 'app',
          target_id: appId,
          details: { hidden }
        });
    },
    onSuccess: (_, { hidden }) => {
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: hidden ? "App hidden" : "App unhidden",
        description: `App has been ${hidden ? 'hidden' : 'unhidden'} successfully.`,
      });
    },
    onError: (error) => {
      console.error('Error updating app visibility:', error);
      toast({
        title: "Error",
        description: "Failed to update app visibility. Please try again.",
        variant: "destructive"
      });
    }
  });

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
    adminActions,
    isLoading,
    featureApp: featureAppMutation.mutate,
    hideApp: hideAppMutation.mutate,
    deleteComment: deleteCommentMutation.mutate,
    isUpdating: featureAppMutation.isPending || hideAppMutation.isPending || deleteCommentMutation.isPending
  };
};
