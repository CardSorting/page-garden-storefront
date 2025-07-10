import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface App {
  id: string;
  name: string;
  description: string;
  category: string;
  stars: number;
  forks: number;
  created_at: string;
  updated_at: string;
  github_url: string;
  demo_url: string | null;
  user_id: string;
  technologies: string[];
  image_url: string | null;
  icon_url: string | null;
  screenshots: string[];
  media_urls: Record<string, any>;
  view_count: number;
  like_count: number;
  bookmark_count: number;
  review_count: number;
  youtube_url?: string | null;
  is_featured?: boolean;
  is_hidden?: boolean;
  is_approved?: boolean;
  owner?: {
    name: string;
    avatar: string;
  };
}

export const useApps = (includeHidden: boolean = false) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: apps = [], isLoading, error } = useQuery({
    queryKey: ['apps', includeHidden],
    queryFn: async () => {
      // Build the query
      let query = supabase
        .from('apps')
        .select('*')
        .order('created_at', { ascending: false });

      // Filter out hidden apps unless explicitly requested (for admin views)
      if (!includeHidden) {
        query = query.eq('is_hidden', false).eq('is_approved', true);
      }

      const { data: appsData, error: appsError } = await query;

      if (appsError) {
        console.error('Error fetching apps:', appsError);
        throw appsError;
      }

      // Then get user profiles for the app owners
      const userIds = [...new Set(appsData.map(app => app.user_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .in('id', userIds);

      if (profilesError) {
        console.error('Error fetching profiles:', profilesError);
        // Don't throw error, just continue without profile data
      }

      console.log('Profiles data:', profilesData);

      // Combine the data
      return appsData.map(app => {
        const profile = profilesData?.find(p => p.id === app.user_id);
        console.log(`App ${app.name} - Profile:`, profile);
        
        return {
          ...app,
          screenshots: app.screenshots || [],
          media_urls: (app.media_urls as Record<string, any>) || {},
          owner: {
            name: profile?.full_name || profile?.username || 'Anonymous',
            avatar: profile?.avatar_url || null
          }
        };
      });
    }
  });

  const createAppMutation = useMutation({
    mutationFn: async (newApp: Omit<App, 'id' | 'created_at' | 'updated_at' | 'user_id' | 'owner' | 'view_count' | 'like_count' | 'bookmark_count' | 'review_count'>) => {
      if (!user) throw new Error('User must be authenticated');

      const { data, error } = await supabase
        .from('apps')
        .insert([{
          ...newApp,
          user_id: user.id,
          demo_url: newApp.demo_url || newApp.github_url,
          stars: Math.floor(Math.random() * 100),
          forks: Math.floor(Math.random() * 20),
          image_url: newApp.image_url || newApp.screenshots?.[0] || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop',
          screenshots: newApp.screenshots || [],
          media_urls: newApp.media_urls || {},
          view_count: 0,
          like_count: 0,
          bookmark_count: 0,
          review_count: 0
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating app:', error);
        throw error;
      }

      return data;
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
      await supabase
        .from('app_interactions')
        .upsert({
          user_id: user.id,
          app_id: appId,
          interaction_type: 'view'
        });
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  return {
    apps,
    isLoading,
    error,
    createApp: createAppMutation.mutate,
    isCreating: createAppMutation.isPending,
    trackView
  };
};
