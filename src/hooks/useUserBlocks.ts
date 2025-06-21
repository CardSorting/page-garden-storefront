
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface UserBlock {
  id: string;
  blocker_id: string;
  blocked_user_id: string;
  created_at: string;
}

export const useUserBlocks = (targetUserId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check if current user has blocked the target user
  const { data: isUserBlocked, isLoading: isCheckingBlock } = useQuery({
    queryKey: ['user-block-status', user?.id, targetUserId],
    queryFn: async () => {
      if (!user || !targetUserId || user.id === targetUserId) return false;
      
      const { data, error } = await supabase
        .from('user_blocks')
        .select('id')
        .eq('blocker_id', user.id)
        .eq('blocked_user_id', targetUserId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return !!data;
    },
    enabled: !!user && !!targetUserId && user.id !== targetUserId
  });

  // Get list of blocked users
  const { data: blockedUsers = [], isLoading: isLoadingBlocked } = useQuery({
    queryKey: ['blocked-users', user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('user_blocks')
        .select(`
          id,
          blocked_user_id,
          created_at,
          profiles!user_blocks_blocked_user_id_fkey (
            id,
            full_name,
            username,
            avatar_url
          )
        `)
        .eq('blocker_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user
  });

  // Block user mutation
  const blockUserMutation = useMutation({
    mutationFn: async () => {
      if (!user || !targetUserId) throw new Error('Missing user data');
      
      const { error } = await supabase
        .from('user_blocks')
        .insert({
          blocker_id: user.id,
          blocked_user_id: targetUserId
        });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-block-status'] });
      queryClient.invalidateQueries({ queryKey: ['blocked-users'] });
      toast({
        title: "User blocked",
        description: "You have successfully blocked this user."
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error", 
        description: error.message || "Failed to block user",
        variant: "destructive"
      });
    }
  });

  // Unblock user mutation
  const unblockUserMutation = useMutation({
    mutationFn: async (userIdToUnblock?: string) => {
      if (!user) throw new Error('User not authenticated');
      const targetId = userIdToUnblock || targetUserId;
      if (!targetId) throw new Error('Missing target user ID');
      
      const { error } = await supabase
        .from('user_blocks')
        .delete()
        .eq('blocker_id', user.id)
        .eq('blocked_user_id', targetId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-block-status'] });
      queryClient.invalidateQueries({ queryKey: ['blocked-users'] });
      toast({
        title: "User unblocked",
        description: "You have successfully unblocked this user."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to unblock user",
        variant: "destructive"
      });
    }
  });

  const blockUser = () => {
    blockUserMutation.mutate();
  };

  const unblockUser = (userIdToUnblock?: string) => {
    unblockUserMutation.mutate(userIdToUnblock);
  };

  return {
    isUserBlocked: !!isUserBlocked,
    blockedUsers,
    isLoading: isCheckingBlock || blockUserMutation.isPending || unblockUserMutation.isPending,
    isLoadingBlocked,
    blockUser,
    unblockUser,
    canBlock: !!user && !!targetUserId && user.id !== targetUserId
  };
};
