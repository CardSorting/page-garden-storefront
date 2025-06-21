
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { FlagBlockService } from '@/services/flagBlockService';

export type FlagReason = 'spam' | 'harassment' | 'inappropriate_content' | 'fake_profile' | 'other';

export interface UserFlag {
  id: string;
  flagged_user_id: string;
  flagger_id: string;
  reason: FlagReason;
  details?: string;
  status: 'pending' | 'reviewed' | 'dismissed';
  created_at: string;
  updated_at: string;
}

export const useUserFlags = (targetUserId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check if current user has flagged the target user
  const { data: hasUserFlagged, isLoading: isCheckingFlag } = useQuery({
    queryKey: ['user-flag-status', user?.id, targetUserId],
    queryFn: async () => {
      if (!user || !targetUserId || !FlagBlockService.canInteractWithUser(user.id, targetUserId)) {
        return false;
      }
      
      return await FlagBlockService.checkUserFlagged(user.id, targetUserId);
    },
    enabled: !!user && !!targetUserId && user.id !== targetUserId
  });

  // Flag user mutation
  const flagUserMutation = useMutation({
    mutationFn: async ({ reason, details }: { reason: FlagReason; details?: string }) => {
      if (!user || !targetUserId) throw new Error('Missing user data');
      
      await FlagBlockService.flagUser({
        flaggedUserId: targetUserId,
        flaggerId: user.id,
        reason,
        details
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-flag-status'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      toast({
        title: "User flagged",
        description: "Thank you for reporting this user. We'll review your report."
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to flag user",
        variant: "destructive"
      });
    }
  });

  // Remove flag mutation
  const removeFlagMutation = useMutation({
    mutationFn: async () => {
      if (!user || !targetUserId) throw new Error('Missing user data');
      
      await FlagBlockService.removeFlagFromUser(user.id, targetUserId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-flag-status'] });
      queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      toast({
        title: "Flag removed",
        description: "Your flag has been removed."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove flag",
        variant: "destructive"
      });
    }
  });

  const flagUser = (reason: FlagReason, details?: string) => {
    if (!FlagBlockService.validateFlagReason(reason)) {
      toast({
        title: "Error",
        description: "Invalid flag reason",
        variant: "destructive"
      });
      return;
    }
    flagUserMutation.mutate({ reason, details });
  };

  const removeFlag = () => {
    removeFlagMutation.mutate();
  };

  return {
    hasUserFlagged: !!hasUserFlagged,
    isLoading: isCheckingFlag || flagUserMutation.isPending || removeFlagMutation.isPending,
    flagUser,
    removeFlag,
    canFlag: !!user && !!targetUserId && FlagBlockService.canInteractWithUser(user.id, targetUserId)
  };
};
