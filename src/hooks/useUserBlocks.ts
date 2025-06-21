
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { FlagBlockService } from '@/services/flagBlockService';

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
      if (!user || !targetUserId || !FlagBlockService.canInteractWithUser(user.id, targetUserId)) {
        return false;
      }
      
      return await FlagBlockService.checkUserBlocked(user.id, targetUserId);
    },
    enabled: !!user && !!targetUserId && user.id !== targetUserId
  });

  // Get list of blocked users
  const { data: blockedUsers = [], isLoading: isLoadingBlocked } = useQuery({
    queryKey: ['blocked-users', user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      return await FlagBlockService.getBlockedUsers(user.id);
    },
    enabled: !!user
  });

  // Block user mutation
  const blockUserMutation = useMutation({
    mutationFn: async () => {
      if (!user || !targetUserId) throw new Error('Missing user data');
      
      await FlagBlockService.blockUser({
        blockerId: user.id,
        blockedUserId: targetUserId
      });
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
      
      await FlagBlockService.unblockUser(user.id, targetId);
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
    canBlock: !!user && !!targetUserId && FlagBlockService.canInteractWithUser(user.id, targetUserId)
  };
};
