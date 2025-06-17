
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, Star, ExternalLink, ArrowRight } from 'lucide-react';

interface ProfileLayoutProps {
  children: React.ReactNode;
}

const ProfileLayout = ({ children }: ProfileLayoutProps) => {
  const { user } = useAuth();

  // Get trending apps
  const { data: trendingApps = [] } = useQuery({
    queryKey: ['trending-apps'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select(`
          id,
          name,
          category,
          like_count,
          view_count
        `)
        .order('like_count', { ascending: false })
        .limit(5);

      if (error) throw error;
      return data || [];
    }
  });

  // Get popular categories
  const { data: popularCategories = [] } = useQuery({
    queryKey: ['popular-categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select('category')
        .order('like_count', { ascending: false })
        .limit(50);

      if (error) throw error;
      
      // Count category frequency
      const categoryCount = (data || []).reduce((acc: Record<string, number>, app) => {
        acc[app.category] = (acc[app.category] || 0) + 1;
        return acc;
      }, {});

      return Object.entries(categoryCount)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 6)
        .map(([category, count]) => ({ category, count }));
    }
  });

  // Get featured developers
  const { data: featuredDevelopers = [] } = useQuery({
    queryKey: ['featured-developers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select(`
          user_id,
          profiles!inner(
            full_name,
            username,
            avatar_url
          )
        `)
        .limit(20);

      if (error) throw error;

      // Group by developer and count apps
      const developerApps = (data || []).reduce((acc: Record<string, any>, app) => {
        const userId = app.user_id;
        if (!acc[userId]) {
          acc[userId] = {
            userId,
            full_name: app.profiles?.full_name || null,
            username: app.profiles?.username || null,
            avatar_url: app.profiles?.avatar_url || null,
            appCount: 0
          };
        }
        acc[userId].appCount += 1;
        return acc;
      }, {});

      return Object.values(developerApps)
        .sort((a: any, b: any) => b.appCount - a.appCount)
        .slice(0, 4);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className="flex-1 max-w-2xl mx-auto bg-white border-x border-gray-200">
        {/* Header */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 p-4 z-10">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-xl">AppHub</span>
            </Link>
            {user && (
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email} />
                <AvatarFallback className="bg-blue-600 text-white text-xs">
                  {user.email?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
        
        {children}
      </div>

      {/* Discovery Sidebar */}
      <div className="w-80 p-6 space-y-6">
        {/* Trending Apps */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              <span>Trending Apps</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {trendingApps.map((app, index) => (
              <div key={app.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{app.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Star className="w-3 h-3" />
                      <span>{app.like_count || 0}</span>
                    </span>
                    <span>•</span>
                    <span>{app.view_count || 0} views</span>
                  </div>
                </div>
                <span className="text-xs font-medium text-gray-400">#{index + 1}</span>
              </div>
            ))}
            <Link to="/" className="flex items-center justify-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium p-2">
              <span>View all trending</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </CardContent>
        </Card>

        {/* Popular Categories */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Popular Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {popularCategories.map(({ category, count }) => (
                <Badge 
                  key={category} 
                  variant="secondary" 
                  className="hover:bg-blue-100 hover:text-blue-700 cursor-pointer"
                >
                  {category} ({count})
                </Badge>
              ))}
            </div>
            <Link to="/" className="flex items-center justify-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium p-2 mt-3">
              <span>Explore categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </CardContent>
        </Card>

        {/* Featured Developers */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <Users className="w-5 h-5 text-green-500" />
              <span>Featured Developers</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {featuredDevelopers.map((developer: any) => (
              <div key={developer.userId} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={developer.avatar_url} alt={developer.full_name} />
                  <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-600 text-white">
                    {developer.full_name?.[0]?.toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {developer.full_name || developer.username || 'Anonymous'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {developer.appCount} {developer.appCount === 1 ? 'app' : 'apps'}
                  </p>
                </div>
              </div>
            ))}
            <Link to="/" className="flex items-center justify-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium p-2">
              <span>Discover developers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Community Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{trendingApps.reduce((sum, app) => sum + (app.like_count || 0), 0)}</div>
                <div className="text-xs text-gray-600">Total Likes</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{trendingApps.length}</div>
                <div className="text-xs text-gray-600">Live Apps</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfileLayout;
