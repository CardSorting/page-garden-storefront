
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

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

export const useAdminActionsLog = () => {
  const { user } = useAuth();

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
      
      if (adminIds.length === 0) {
        return actionsData.map(action => ({
          ...action,
          profiles: null
        })) as AdminAction[];
      }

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

  return {
    adminActions,
    isLoading
  };
};
