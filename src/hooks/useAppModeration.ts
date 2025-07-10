
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export const useAppModeration = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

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

  // Approve app mutation
  const approveAppMutation = useMutation({
    mutationFn: async ({ appId, approved }: { appId: string; approved: boolean }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('apps')
        .update({
          is_approved: approved,
          approved_at: approved ? new Date().toISOString() : null,
          approved_by: approved ? user.id : null
        })
        .eq('id', appId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: approved ? 'approve_app' : 'revoke_approval',
          target_type: 'app',
          target_id: appId,
          details: { approved }
        });
    },
    onSuccess: (_, { approved }) => {
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: approved ? "App approved" : "Approval revoked",
        description: `App has been ${approved ? 'approved' : 'had approval revoked'} successfully.`,
      });
    },
    onError: (error) => {
      console.error('Error updating app approval status:', error);
      toast({
        title: "Error",
        description: "Failed to update app approval status. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Update app details mutation
  const updateAppMutation = useMutation({
    mutationFn: async ({ appId, updates }: { appId: string; updates: Partial<any> }) => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('apps')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', appId);

      if (error) throw error;

      // Log admin action
      await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id,
          action_type: 'edit_app',
          target_type: 'app',
          target_id: appId,
          details: { updated_fields: Object.keys(updates) }
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      queryClient.invalidateQueries({ queryKey: ['admin-actions'] });
      toast({
        title: "App updated",
        description: "App details have been updated successfully.",
      });
    },
    onError: (error) => {
      console.error('Error updating app:', error);
      toast({
        title: "Error",
        description: "Failed to update app details. Please try again.",
        variant: "destructive"
      });
    }
  });

  return {
    featureApp: featureAppMutation.mutate,
    hideApp: hideAppMutation.mutate,
    approveApp: approveAppMutation.mutate,
    updateApp: updateAppMutation.mutate,
    isUpdatingApp: featureAppMutation.isPending || hideAppMutation.isPending || approveAppMutation.isPending || updateAppMutation.isPending
  };
};
