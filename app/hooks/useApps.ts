import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { generateSlug } from '@/utils/slugUtils';
import { apps, profiles } from '../db/schema';

export type App = {
  id: string;
  name: string;
  description: string;
  category: string;
  githubUrl: string;
  demoUrl: string | null;
  iconUrl: string | null;
  imageUrl: string | null;
  screenshots: string[] | null;
  technologies: string[] | null;
  mediaUrls: any;
  userId: string;
  isFeatured: boolean | null;
  isHidden: boolean | null;
  isApproved: boolean | null;
  featuredAt: Date | null;
  featuredBy: string | null;
  hiddenAt: Date | null;
  hiddenBy: string | null;
  viewCount: number | null;
  likeCount: number | null;
  bookmarkCount: number | null;
  reviewCount: number | null;
  stars: number | null;
  forks: number | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  owner?: {
    id: string | null;
    username: string | null;
    fullName: string | null;
    bio: string | null;
    avatarUrl: string | null;
    githubUsername: string | null;
    githubAvatarUrl: string | null;
    githubConnectedAt: Date | null;
    website: string | null;
    location: string | null;
    followerCount: number | null;
    followingCount: number | null;
    flagCount: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
  };
};

export const useApps = (includeHidden: boolean = false) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: appsData = [], isLoading, error } = useQuery({
    queryKey: ['apps', includeHidden],
    queryFn: async () => {
      const response = await fetch(`/api/apps?includeHidden=${includeHidden}`);
      if (!response.ok) {
        throw new Error('Failed to fetch apps');
      }
      return await response.json();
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

      const response = await fetch('/api/apps', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appData),
      });

      if (!response.ok) {
        throw new Error('Failed to create app');
      }

      return await response.json();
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
      await fetch(`/api/apps/${appId}/view`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id }),
      });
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
