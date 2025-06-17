import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';
import { Heart, Bookmark, ArrowLeft, User, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { generateSlug } from '@/utils/slugUtils';

interface AppWithProfile {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string | null;
  like_count: number | null;
  view_count: number | null;
  created_at: string;
  user_id: string;
  profiles: {
    full_name: string | null;
    username: string | null;
    avatar_url: string | null;
  } | null;
}

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'likes' | 'bookmarks'>('likes');

  // Get user's liked apps
  const { data: likedApps = [], isLoading: likesLoading } = useQuery({
    queryKey: ['user-liked-apps', user?.id],
    queryFn: async (): Promise<AppWithProfile[]> => {
      if (!user) return [];
      
      // First get the app interactions
      const { data: interactions, error: interactionsError } = await supabase
        .from('app_interactions')
        .select('app_id')
        .eq('user_id', user.id)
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
          user_id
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
        profiles: profiles?.find(profile => profile.id === app.user_id) || null
      }));
    },
    enabled: !!user
  });

  // Get user's bookmarked apps
  const { data: bookmarkedApps = [], isLoading: bookmarksLoading } = useQuery({
    queryKey: ['user-bookmarked-apps', user?.id],
    queryFn: async (): Promise<AppWithProfile[]> => {
      if (!user) return [];
      
      // First get the app interactions
      const { data: interactions, error: interactionsError } = await supabase
        .from('app_interactions')
        .select('app_id')
        .eq('user_id', user.id)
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
          user_id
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
        profiles: profiles?.find(profile => profile.id === app.user_id) || null
      }));
    },
    enabled: !!user
  });

  if (!user) {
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

  const currentApps = activeTab === 'likes' ? likedApps : bookmarkedApps;
  const isLoading = activeTab === 'likes' ? likesLoading : bookmarksLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100/50 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Button asChild variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 transition-all duration-200">
            <Link to="/">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          
          <h1 className="font-semibold text-gray-900">My Profile</h1>
          
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6 lg:py-12">
        {/* Profile Header */}
        <div className="flex items-center space-x-6 mb-8">
          <Avatar className="w-24 h-24 lg:w-32 lg:h-32 ring-4 ring-white shadow-xl">
            <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl lg:text-4xl font-bold">
              {user.email?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              {user.user_metadata?.full_name || user.email}
            </h2>
            <p className="text-gray-600 text-lg">{user.email}</p>
            <div className="flex items-center space-x-6 mt-4 text-sm text-gray-500">
              <span>{likedApps.length} likes</span>
              <span>{bookmarkedApps.length} bookmarks</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-2xl p-1 mb-8">
          <button
            onClick={() => setActiveTab('likes')}
            className={`flex-1 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'likes'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Liked Apps ({likedApps.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`flex-1 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'bookmarks'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Bookmarked Apps ({bookmarkedApps.length})</span>
          </button>
        </div>

        {/* Apps Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-2xl h-48"></div>
              </div>
            ))}
          </div>
        ) : currentApps.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              {activeTab === 'likes' ? (
                <Heart className="w-12 h-12 text-gray-400" />
              ) : (
                <Bookmark className="w-12 h-12 text-gray-400" />
              )}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {activeTab === 'likes' ? 'liked' : 'bookmarked'} apps yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start exploring and {activeTab === 'likes' ? 'like' : 'bookmark'} apps you find interesting!
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 rounded-xl">
              <Link to="/">
                Explore Apps
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentApps.map((app) => (
              <Card key={app.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
                <CardContent className="p-0">
                  <Link to={`/app/${generateSlug(app.name)}`} className="block">
                    {/* App Image */}
                    <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden relative">
                      {app.image_url ? (
                        <img 
                          src={app.image_url} 
                          alt={app.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
                          <ExternalLink className="w-12 h-12 text-white" />
                        </div>
                      )}
                    </div>
                    
                    {/* App Info */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                          {app.name}
                        </h3>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full flex-shrink-0 ml-2">
                          {app.category}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                        {app.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-3">
                          <span className="flex items-center space-x-1">
                            <Heart className="w-3 h-3" />
                            <span>{app.like_count || 0}</span>
                          </span>
                          <span>{app.view_count || 0} views</span>
                        </div>
                        <span>
                          by {app.profiles?.full_name || app.profiles?.username || 'Anonymous'}
                        </span>
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
