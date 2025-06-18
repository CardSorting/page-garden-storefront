
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Link, useParams } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProfileLayout from '@/components/profile/ProfileLayout';
import ProfileHeader from '@/components/profile/ProfileHeader';
import ProfileTabs from '@/components/profile/ProfileTabs';
import AppsList from '@/components/profile/AppsList';
import { useBadges } from '@/hooks/useBadges';
import { App } from '@/hooks/useApps';

const Profile = () => {
  const { user } = useAuth();
  const { userId } = useParams<{ userId: string }>();
  
  // First, determine if we're looking at a username or UUID
  const isUUID = userId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
  
  // Get the actual user ID from username if needed
  const { data: profileLookup } = useQuery({
    queryKey: ['profile-lookup', userId],
    queryFn: async () => {
      if (!userId) return null;
      if (isUUID) return { id: userId }; // Already a UUID
      
      // Look up by username
      const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', userId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!userId
  });

  const targetUserId = profileLookup?.id || user?.id;
  const isOwnProfile = !userId || targetUserId === user?.id;

  // Get badges count
  const { earnedBadges } = useBadges(targetUserId);

  // Get user's published apps
  const { data: publishedApps = [], isLoading: publishedLoading } = useQuery({
    queryKey: ['user-published-apps', targetUserId],
    queryFn: async (): Promise<App[]> => {
      if (!targetUserId) return [];
      
      // Get apps published by the user
      const { data: apps, error: appsError } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          description,
          category,
          image_url,
          like_count,
          view_count,
          created_at,
          updated_at,
          user_id,
          stars,
          forks,
          github_url,
          demo_url,
          technologies,
          icon_url,
          screenshots,
          media_urls,
          bookmark_count,
          review_count
        `)
        .eq('user_id', targetUserId)
        .order('created_at', { ascending: false });

      if (appsError) throw appsError;
      if (!apps) return [];

      // Get the user's profile
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .eq('id', targetUserId)
        .single();

      if (profilesError) console.error('Error fetching profile:', profilesError);

      // Combine apps with profile data
      return apps.map(app => ({
        ...app,
        screenshots: app.screenshots || [],
        media_urls: (app.media_urls as Record<string, any>) || {},
        owner: {
          name: profiles?.full_name || profiles?.username || 'Anonymous',
          avatar: profiles?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
        }
      }));
    },
    enabled: !!targetUserId
  });

  // Only get liked/bookmarked apps for own profile
  const { data: likedApps = [], isLoading: likesLoading } = useQuery({
    queryKey: ['user-liked-apps', targetUserId],
    queryFn: async (): Promise<App[]> => {
      if (!targetUserId || !isOwnProfile) return [];
      
      // First get the app interactions
      const { data: interactions, error: interactionsError } = await supabase
        .from('app_interactions')
        .select('app_id')
        .eq('user_id', targetUserId)
        .eq('interaction_type', 'like');

      if (interactionsError) throw interactionsError;
      if (!interactions || interactions.length === 0) return [];

      const appIds = interactions.map(item => item.app_id);

      // Then get the apps with their profiles
      const { data: apps, error: appsError } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          description,
          category,
          image_url,
          like_count,
          view_count,
          created_at,
          updated_at,
          user_id,
          stars,
          forks,
          github_url,
          demo_url,
          technologies,
          icon_url,
          screenshots,
          media_urls,
          bookmark_count,
          review_count
        `)
        .in('id', appIds);

      if (appsError) throw appsError;
      if (!apps) return [];

      // Get unique user IDs from apps
      const userIds = [...new Set(apps.map(app => app.user_id))];

      // Get profiles for those users
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      // Combine apps with their profiles
      return apps.map(app => ({
        ...app,
        screenshots: app.screenshots || [],
        media_urls: (app.media_urls as Record<string, any>) || {},
        owner: {
          name: profiles?.find(profile => profile.id === app.user_id)?.full_name || 
                profiles?.find(profile => profile.id === app.user_id)?.username || 'Anonymous',
          avatar: profiles?.find(profile => profile.id === app.user_id)?.avatar_url || 
                  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
        }
      }));
    },
    enabled: !!targetUserId && isOwnProfile
  });

  const { data: bookmarkedApps = [], isLoading: bookmarksLoading } = useQuery({
    queryKey: ['user-bookmarked-apps', targetUserId],
    queryFn: async (): Promise<App[]> => {
      if (!targetUserId || !isOwnProfile) return [];
      
      // First get the app interactions
      const { data: interactions, error: interactionsError } = await supabase
        .from('app_interactions')
        .select('app_id')
        .eq('user_id', targetUserId)
        .eq('interaction_type', 'bookmark');

      if (interactionsError) throw interactionsError;
      if (!interactions || interactions.length === 0) return [];

      const appIds = interactions.map(item => item.app_id);

      // Then get the apps with their profiles
      const { data: apps, error: appsError } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          description,
          category,
          image_url,
          like_count,
          view_count,
          created_at,
          updated_at,
          user_id,
          stars,
          forks,
          github_url,
          demo_url,
          technologies,
          icon_url,
          screenshots,
          media_urls,
          bookmark_count,
          review_count
        `)
        .in('id', appIds);

      if (appsError) throw appsError;
      if (!apps) return [];

      // Get unique user IDs from apps
      const userIds = [...new Set(apps.map(app => app.user_id))];

      // Get profiles for those users
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      // Combine apps with their profiles
      return apps.map(app => ({
        ...app,
        screenshots: app.screenshots || [],
        media_urls: (app.media_urls as Record<string, any>) || {},
        owner: {
          name: profiles?.find(profile => profile.id === app.user_id)?.full_name || 
                profiles?.find(profile => profile.id === app.user_id)?.username || 'Anonymous',
          avatar: profiles?.find(profile => profile.id === app.user_id)?.avatar_url || 
                  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
        }
      }));
    },
    enabled: !!targetUserId && isOwnProfile
  });

  if (!targetUserId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <User className="w-16 h-16 text-gray-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">User Not Found</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">The user profile you're looking for doesn't exist.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-black text-white hover:bg-gray-800 shadow-lg">
            <Link to="/">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!user && isOwnProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <User className="w-16 h-16 text-gray-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">Please sign in to view your profile.</p>
          <Button asChild size="lg" className="px-8 py-3 rounded-full bg-black text-white hover:bg-gray-800 shadow-lg">
            <Link to="/auth">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Sign In
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <ProfileLayout>
      <ProfileHeader 
        likedCount={likedApps.length} 
        bookmarkedCount={bookmarkedApps.length}
        userId={targetUserId}
      />
      <ProfileTabs 
        likedCount={likedApps.length} 
        bookmarkedCount={bookmarkedApps.length}
        publishedCount={publishedApps.length}
        badgeCount={earnedBadges.length}
      />
      <AppsList 
        likedApps={likedApps}
        bookmarkedApps={bookmarkedApps}
        publishedApps={publishedApps}
        isLoading={likesLoading || bookmarksLoading || publishedLoading}
        userId={targetUserId}
      />
    </ProfileLayout>
  );
};

export default Profile;
