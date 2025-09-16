
import { supabase } from '@/integrations/supabase/client';
import { FlagReason } from '@/hooks/useUserFlags';

export interface FlagUserParams {
  flaggedUserId: string;
  flaggerId: string;
  reason: FlagReason;
  details?: string;
}

export interface BlockUserParams {
  blockerId: string;
  blockedUserId: string;
}

export class FlagBlockService {
  // Flag-related operations
  static async checkUserFlagged(flaggerId: string, flaggedUserId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('user_flags')
      .select('id')
      .eq('flagger_id', flaggerId)
      .eq('flagged_user_id', flaggedUserId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  }

  static async flagUser({ flaggedUserId, flaggerId, reason, details }: FlagUserParams): Promise<void> {
    const { error } = await supabase
      .from('user_flags')
      .insert({
        flagged_user_id: flaggedUserId,
        flagger_id: flaggerId,
        reason,
        details
      });

    if (error) throw error;
  }

  static async removeFlagFromUser(flaggerId: string, flaggedUserId: string): Promise<void> {
    const { error } = await supabase
      .from('user_flags')
      .delete()
      .eq('flagger_id', flaggerId)
      .eq('flagged_user_id', flaggedUserId);

    if (error) throw error;
  }

  // Block-related operations
  static async checkUserBlocked(blockerId: string, blockedUserId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('user_blocks')
      .select('id')
      .eq('blocker_id', blockerId)
      .eq('blocked_user_id', blockedUserId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  }

  static async blockUser({ blockerId, blockedUserId }: BlockUserParams): Promise<void> {
    const { error } = await supabase
      .from('user_blocks')
      .insert({
        blocker_id: blockerId,
        blocked_user_id: blockedUserId
      });

    if (error) throw error;
  }

  static async unblockUser(blockerId: string, blockedUserId: string): Promise<void> {
    const { error } = await supabase
      .from('user_blocks')
      .delete()
      .eq('blocker_id', blockerId)
      .eq('blocked_user_id', blockedUserId);

    if (error) throw error;
  }

  static async getBlockedUsers(blockerId: string) {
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
      .eq('blocker_id', blockerId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  // Combined utility functions
  static canInteractWithUser(currentUserId: string, targetUserId: string): boolean {
    return currentUserId !== targetUserId;
  }

  static validateFlagReason(reason: string): reason is FlagReason {
    const validReasons: FlagReason[] = ['spam', 'harassment', 'inappropriate_content', 'fake_profile', 'other'];
    return validReasons.includes(reason as FlagReason);
  }
}
