
import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Users, ArrowRight } from 'lucide-react';

const FeaturedDevelopers = () => {
  const { data: featuredDevelopers = [] } = useQuery({
    queryKey: ['featured-developers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('apps')
        .select(`
          user_id
        `)
        .limit(20);

      if (error) throw error;

      // Group by developer and count apps
      const developerApps = (data || []).reduce((acc: Record<string, any>, app) => {
        const userId = app.user_id;
        if (!acc[userId]) {
          acc[userId] = {
            userId,
            appCount: 0
          };
        }
        acc[userId].appCount += 1;
        return acc;
      }, {});

      // Get unique user IDs
      const userIds = Object.keys(developerApps);
      
      if (userIds.length === 0) return [];

      // Fetch profiles separately
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      // Combine the data
      return Object.values(developerApps)
        .map((dev: any) => {
          const profile = profiles?.find(p => p.id === dev.userId);
          return {
            ...dev,
            full_name: profile?.full_name || null,
            username: profile?.username || null,
            avatar_url: profile?.avatar_url || null
          };
        })
        .sort((a: any, b: any) => b.appCount - a.appCount)
        .slice(0, 4);
    }
  });

  return (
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
  );
};

export default FeaturedDevelopers;
