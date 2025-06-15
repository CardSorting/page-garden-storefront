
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
  owner?: {
    name: string;
    avatar: string;
  };
}

export const useApps = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: apps = [], isLoading, error } = useQuery({
    queryKey: ['apps'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select(`
          *,
          profiles!apps_user_id_fkey (
            username,
            full_name,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching apps:', error);
        throw error;
      }

      return data.map(app => ({
        ...app,
        owner: {
          name: app.profiles?.full_name || app.profiles?.username || 'Anonymous',
          avatar: app.profiles?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
        }
      }));
    }
  });

  const createAppMutation = useMutation({
    mutationFn: async (newApp: Omit<App, 'id' | 'created_at' | 'updated_at' | 'user_id' | 'owner'>) => {
      if (!user) throw new Error('User must be authenticated');

      const { data, error } = await supabase
        .from('apps')
        .insert([{
          ...newApp,
          user_id: user.id,
          demo_url: newApp.demo_url || newApp.github_url,
          stars: Math.floor(Math.random() * 100),
          forks: Math.floor(Math.random() * 20),
          image_url: newApp.image_url || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=200&fit=crop'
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

  return {
    apps,
    isLoading,
    error,
    createApp: createAppMutation.mutate,
    isCreating: createAppMutation.isPending
  };
};
