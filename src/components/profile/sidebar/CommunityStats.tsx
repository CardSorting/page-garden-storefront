
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const CommunityStats = () => {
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

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Community Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {trendingApps.reduce((sum, app) => sum + (app.like_count || 0), 0)}
            </div>
            <div className="text-xs text-gray-600">Total Likes</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{trendingApps.length}</div>
            <div className="text-xs text-gray-600">Live Apps</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommunityStats;
