import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { generateSlug } from '@/utils/slugUtils';
import { DatabaseService } from '@/services/database';
import { apps, profiles } from '../db/schema';

export type App = typeof apps.$inferSelect & {
  owner?: typeof profiles.$inferSelect;
};

export const useApps = (includeHidden: boolean = false) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: appsData = [], isLoading, error } = useQuery({
    queryKey: ['apps', includeHidden],
    queryFn: async () => {
      return await DatabaseService.getApps(includeHidden);
    }
  });

  const createAppMutation = useMutation({
    mutationFn: async (newApp: Omit<typeof apps.$inferInsert, 'userId'>) => {
      if (!user) throw new Error('User must be authenticated');

      const appData = {
        ...newApp,
        userId: user.id,
        viewCount: 0,
        likeCount: 0,
        bookmarkCount: 0,
        reviewCount: 0
      };

      return await DatabaseService.createApp(appData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['apps'] });
      toast({
        title: "App Listed Successfully!",
        description: "Your app has been added to the store.",
      });
    },
    onError: (error) => {
      console.error('Failed to create app:', error);
      toast({
        title: "Failed to create app",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  });

  const trackView = async (appId: string) => {
    if (!user) return;
    
    try {
      await DatabaseService.trackAppView(appId, user.id);
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  return {
    apps: appsData,
    isLoading,
    error,
    createApp: createAppMutation.mutate,
    isCreating: createAppMutation.isPending,
    trackView
  };
};
